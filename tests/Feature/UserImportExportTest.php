<?php

use App\Models\User;
use App\Services\WargaExcelService;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\Hash;
use OpenSpout\Common\Entity\Row;
use OpenSpout\Reader\XLSX\Reader;
use OpenSpout\Writer\XLSX\Writer;
use Spatie\Permission\Models\Role;

function makeAdminForUserExcel(): User
{
    $admin = User::factory()->create([
        'email' => 'admin-excel@example.test',
        'nik' => '1471010101800001',
    ]);
    $admin->assignRole(Role::findOrCreate('admin', 'web'));

    return $admin;
}

/**
 * @param  array<int, array<int, mixed>>  $rows
 */
function buildTempXlsx(array $rows): UploadedFile
{
    $tempBase = tempnam(sys_get_temp_dir(), 'test_warga_');
    $path = $tempBase.'.xlsx';
    @unlink($tempBase);

    $writer = new Writer;
    $writer->openToFile($path);

    foreach ($rows as $row) {
        $writer->addRow(Row::fromValues($row));
    }

    $writer->close();

    return new UploadedFile(
        $path,
        'data-warga.xlsx',
        'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
        null,
        true,
    );
}

/**
 * @return array<int, array<int, mixed>>
 */
function readAllXlsxRows(string $filePath): array
{
    $reader = new Reader;
    $reader->open($filePath);
    $rows = [];

    try {
        foreach ($reader->getSheetIterator() as $sheet) {
            foreach ($sheet->getRowIterator() as $row) {
                $rows[] = $row->toArray();
            }

            break;
        }
    } finally {
        $reader->close();
    }

    return $rows;
}

test('non-admin users cannot access resident excel export template or import routes', function () {
    $resident = User::factory()->create(['nik' => '1471010101900077']);
    $resident->assignRole(Role::findOrCreate('warga', 'web'));

    $this->get(route('users.export'))->assertRedirect(route('login'));
    $this->get(route('users.import.template'))->assertRedirect(route('login'));
    $this->post(route('users.import'))->assertRedirect(route('login'));

    $this->actingAs($resident)->get(route('users.export'))->assertForbidden();
    $this->actingAs($resident)->get(route('users.import.template'))->assertForbidden();
    $this->actingAs($resident)->post(route('users.import'))->assertForbidden();
});

test('admin can download valid xlsx import template with security headers', function () {
    $admin = makeAdminForUserExcel();

    $response = $this->actingAs($admin)->get(route('users.import.template'));

    $response->assertOk();
    $response->assertHeader('Content-Type', 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet');
    $response->assertHeader('X-Content-Type-Options', 'nosniff');
    expect($response->headers->get('Cache-Control'))->toContain('no-store');

    $rows = readAllXlsxRows($response->getFile()->getPathname());
    expect($rows)->toHaveCount(2)
        ->and($rows[0])->toBe(WargaExcelService::HEADERS);
});

test('admin can export only residents to xlsx with formula neutralization and search filter', function () {
    $admin = makeAdminForUserExcel();
    $wargaRole = Role::findOrCreate('warga', 'web');

    $matchingResident = User::factory()->create([
        'name' => '=SUM(1,2) Budi',
        'nik' => '1471010101900101',
        'nokk' => '1471010101900102',
        'email' => null,
        'jenis_kelamin' => 'L',
        'alamat' => 'Jl. Sudirman',
    ]);
    $matchingResident->assignRole($wargaRole);

    $otherResident = User::factory()->create([
        'name' => 'Siti Aminah',
        'nik' => '1471010101900103',
    ]);
    $otherResident->assignRole($wargaRole);

    $response = $this->actingAs($admin)->get(route('users.export', ['q' => 'Budi']));

    $response->assertOk();
    $response->assertHeader('Content-Type', 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet');
    $response->assertHeader('X-Content-Type-Options', 'nosniff');

    $rows = readAllXlsxRows($response->getFile()->getPathname());
    expect($rows)->toHaveCount(2)
        ->and($rows[0])->toBe(WargaExcelService::HEADERS)
        ->and($rows[1][0])->toBe('1471010101900101')
        ->and($rows[1][1])->toBe("'=SUM(1,2) Budi")
        ->and($rows[1][2])->toBe('1471010101900102');
});

test('admin can import residents from xlsx with default password equal to nik and skip duplicates', function () {
    $admin = makeAdminForUserExcel();
    $originalAdminHash = $admin->password;
    $wargaRole = Role::findOrCreate('warga', 'web');

    $existingResident = User::factory()->create([
        'name' => 'Warga Lama',
        'nik' => '1471010101900201',
        'password' => Hash::make('custom-existing-pass'),
    ]);
    $existingResident->assignRole($wargaRole);
    $existingResidentHash = $existingResident->password;

    $file = buildTempXlsx([
        [...WargaExcelService::HEADERS, 'role'],
        // Valid resident without email + attempted admin role escalation (must be ignored)
        ['1471010101900202', 'Andi Saputra', '1471010101900209', 'L', 'Pekanbaru', new DateTimeImmutable('1995-05-10'), 'Islam', 'Karyawan', 'Jl. Melati', '', 'admin'],
        // Duplicate NIK already belonging to resident (must skip, keep password & name)
        ['1471010101900201', 'Nama Timpaan', '', 'L', '', '', '', '', '', ''],
        // Duplicate NIK belonging to admin (must skip, keep admin role & password)
        [$admin->nik, 'Hack Admin', '', 'L', '', '', '', '', '', ''],
        // Duplicate NIK inside same Excel file (must skip)
        ['1471010101900202', 'Andi Duplikat', '', 'L', '', '', '', '', '', ''],
        // Invalid NIK row (must fail)
        ['12345', 'NIK Pendek', '', 'L', '', '', '', '', '', ''],
        // Valid resident with email
        ['1471010101900203', 'Rina Sari', '', 'p', 'Dumai', '1992-08-17', 'Islam', 'Guru', 'Jl. Riau', 'RINA@EXAMPLE.TEST', ''],
    ]);

    $response = $this->actingAs($admin)->post(route('users.import'), [
        'file' => $file,
    ]);

    $response->assertRedirect(route('users.index'));
    $response->assertSessionHas('import_summary', function (array $summary): bool {
        return $summary['created'] === 2
            && $summary['skipped'] === 3
            && $summary['failed'] === 1
            && count($summary['errors']) === 4;
    });

    $andi = User::where('nik', '1471010101900202')->firstOrFail();
    expect($andi->hasRole('warga'))->toBeTrue()
        ->and($andi->hasRole('admin'))->toBeFalse()
        ->and($andi->email)->toBeNull()
        ->and($andi->tanggal_lahir)->toBe('1995-05-10')
        ->and(Hash::check('1471010101900202', $andi->password))->toBeTrue();

    $rina = User::where('nik', '1471010101900203')->firstOrFail();
    expect($rina->hasRole('warga'))->toBeTrue()
        ->and($rina->email)->toBe('rina@example.test')
        ->and($rina->jenis_kelamin)->toBe('P')
        ->and(Hash::check('1471010101900203', $rina->password))->toBeTrue();

    // Existing resident and admin must remain completely untouched
    expect($existingResident->fresh()->name)->toBe('Warga Lama')
        ->and($existingResident->fresh()->password)->toBe($existingResidentHash)
        ->and($admin->fresh()->hasRole('admin'))->toBeTrue()
        ->and($admin->fresh()->password)->toBe($originalAdminHash);

    // Imported resident can immediately sign in via auto-detected NIK with password = NIK
    auth()->logout();
    $this->post('/login', [
        'identifier' => '1471010101900202',
        'password' => '1471010101900202',
    ])->assertRedirect(route('pengajuan.riwayat'));
    $this->assertAuthenticatedAs($andi);
});

test('import rejects non-xlsx files and spreadsheets missing required headers', function () {
    $admin = makeAdminForUserExcel();

    $csvFile = UploadedFile::fake()->create('warga.csv', 10, 'text/csv');
    $this->actingAs($admin)
        ->from(route('users.index'))
        ->post(route('users.import'), ['file' => $csvFile])
        ->assertSessionHasErrors('file');

    $badHeaderXlsx = buildTempXlsx([
        ['nama_lengkap', 'alamat'],
        ['Budi', 'Jl. A'],
    ]);

    $this->actingAs($admin)
        ->from(route('users.index'))
        ->post(route('users.import'), ['file' => $badHeaderXlsx])
        ->assertSessionHasErrors('file');
});
