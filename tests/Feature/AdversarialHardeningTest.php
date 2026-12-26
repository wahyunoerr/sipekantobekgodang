<?php

use App\Mail\PengajuanStatusMail;
use App\Models\JenisForm;
use App\Models\JenisSurat;
use App\Models\Notification as AppNotification;
use App\Models\PengajuanLog;
use App\Models\PengajuanSurat;
use App\Models\Persyaratan;
use App\Models\User;
use Illuminate\Auth\Notifications\ResetPassword as ResetPasswordNotification;
use Illuminate\Contracts\Debug\ExceptionHandler;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Http\Exceptions\PostTooLargeException;
use Illuminate\Http\Request;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Facades\Mail;
use Illuminate\Support\Facades\Notification;
use Illuminate\Support\Facades\Storage;
use Spatie\Permission\Models\Role;

uses(RefreshDatabase::class);

function makeAdversarialAdmin(array $attributes = []): User
{
    $admin = User::factory()->create($attributes);
    $admin->assignRole(Role::findOrCreate('admin', 'web'));

    return $admin;
}

function makeAdversarialResident(array $attributes = []): User
{
    $resident = User::factory()->create(array_merge([
        'nik' => fake()->unique()->numerify('################'),
        'nokk' => fake()->unique()->numerify('################'),
        'alamat' => 'Jl. Harapan Raya No. 7',
        'jenis_kelamin' => 'L',
        'tempat_lahir' => 'Pekanbaru',
        'tanggal_lahir' => '1993-02-14',
        'agama' => 'Islam',
        'pekerjaan' => 'Wiraswasta',
    ], $attributes));
    $resident->assignRole(Role::findOrCreate('warga', 'web'));

    return $resident;
}

function makeAdversarialLetterType(
    string $name = 'Surat Keterangan Domisili',
    string $formName = 'Form Domisili',
    string $requirementName = 'Fotokopi KTP',
): JenisSurat {
    $form = JenisForm::create(['name' => $formName]);
    $letterType = JenisSurat::create([
        'name' => $name,
        'form_id' => $form->id,
    ]);
    $requirement = Persyaratan::create(['name' => $requirementName]);
    $letterType->persyaratans()->attach($requirement);

    return $letterType->load('persyaratans');
}

function validAdversarialApplicantData(array $overrides = []): array
{
    return array_merge([
        'nama' => 'Rina Marlina',
        'nik' => '1471010101930001',
        'nokk' => '1471010101930002',
        'alamat' => 'Jl. Sudirman No. 21',
        'jenis_kelamin' => 'P',
        'tempat_lahir' => 'Pekanbaru',
        'tanggal_lahir' => '1993-02-14',
        'agama' => 'Islam',
        'pekerjaan' => 'Pegawai Swasta',
        'tujuan_surat' => 'Keperluan administrasi pekerjaan',
    ], $overrides);
}

function fakeAdversarialPdf(string $filename = 'berkas.pdf'): UploadedFile
{
    $pdfContent = "%PDF-1.4\n1 0 obj<<>>endobj\ntrailer<<>>\n%%EOF\n";

    return UploadedFile::fake()->createWithContent($filename, $pdfContent);
}

function attachAdversarialFile(PengajuanSurat $application, Persyaratan $requirement, string $filename = 'ktp.pdf'): void
{
    $path = "pengajuan/{$application->uuid}/{$filename}";
    Storage::disk('private')->put($path, "%PDF-1.4\n1 0 obj<<>>endobj\ntrailer<<>>\n%%EOF\n");

    $application->berkas()->create([
        'persyaratan_id' => $requirement->id,
        'path' => $path,
        'nama_asli' => $filename,
        'mime_type' => 'application/pdf',
        'ukuran' => 45,
    ]);
}

function parseCsvRows(string $content): array
{
    $withoutBom = str_starts_with($content, "\xEF\xBB\xBF") ? substr($content, 3) : $content;
    $handle = fopen('php://temp', 'r+');
    fwrite($handle, $withoutBom);
    rewind($handle);

    $rows = [];
    while (($row = fgetcsv($handle, 0, ',', '"', '')) !== false) {
        $rows[] = $row;
    }

    fclose($handle);

    return $rows;
}

test('PostTooLargeException returns 413 view for Inertia and web requests and 413 JSON for API requests', function () {
    $handler = app(ExceptionHandler::class);
    $exception = new PostTooLargeException('Payload too large.');

    $inertiaRequest = Request::create('/pengajuan', 'POST', [], [], [], [
        'HTTP_X_INERTIA' => 'true',
        'HTTP_ACCEPT' => 'text/html, application/xhtml+xml',
    ]);
    $inertiaResponse = $handler->render($inertiaRequest, $exception);

    expect($inertiaResponse->getStatusCode())->toBe(413)
        ->and($inertiaResponse->isRedirection())->toBeFalse()
        ->and($inertiaResponse->getContent())->toContain('413');

    $jsonRequest = Request::create('/pengajuan', 'POST', [], [], [], [
        'HTTP_ACCEPT' => 'application/json',
    ]);
    $jsonResponse = $handler->render($jsonRequest, $exception);

    expect($jsonResponse->getStatusCode())->toBe(413)
        ->and($jsonResponse->headers->get('Content-Type'))->toContain('application/json')
        ->and($jsonResponse->getData(true))->toBe([
            'message' => 'Ukuran berkas yang diunggah terlalu besar.',
        ]);

    $htmlRequest = Request::create('/pengajuan', 'POST', [], [], [], [
        'HTTP_ACCEPT' => 'text/html',
    ]);
    $htmlResponse = $handler->render($htmlRequest, $exception);

    expect($htmlResponse->getStatusCode())->toBe(413)
        ->and($htmlResponse->getContent())->toContain('413');
});

test('resubmitting a revision clears stale admin note and records catatan_admin_present flags accurately', function () {
    Storage::fake('private');
    Mail::fake();
    $admin = makeAdversarialAdmin();
    $owner = makeAdversarialResident();
    $letterType = makeAdversarialLetterType();
    $requirement = $letterType->persyaratans->first();

    $application = PengajuanSurat::create([
        'user_id' => $owner->id,
        'jenis_surat_id' => $letterType->id,
        'data_pemohon' => validAdversarialApplicantData(),
        'status' => PengajuanSurat::STATUS_SUBMITTED,
        'nomor_surat' => 'SKD-1/2026/015',
    ]);
    attachAdversarialFile($application, $requirement);

    $this->actingAs($admin)
        ->patch(route('admin.pengajuan.status', $application), [
            'status' => PengajuanSurat::STATUS_REVISION,
            'catatan_admin' => 'Foto KTP buram',
        ])
        ->assertSessionHasNoErrors();

    $revisionLog = PengajuanLog::query()
        ->where('pengajuan_surat_id', $application->id)
        ->where('action', 'status_changed')
        ->latest('id')
        ->firstOrFail();

    expect($application->fresh()->catatan_admin)->toBe('Foto KTP buram')
        ->and($revisionLog->old_data['catatan_admin_present'])->toBeFalse()
        ->and($revisionLog->new_data['catatan_admin_present'])->toBeTrue();

    $this->actingAs($owner)
        ->post(route('pengajuan.submit', $application), [
            'data_pemohon' => validAdversarialApplicantData(),
        ])
        ->assertRedirect(route('pengajuan.riwayat'))
        ->assertSessionHasNoErrors();

    $submitLog = PengajuanLog::query()
        ->where('pengajuan_surat_id', $application->id)
        ->where('action', 'submitted')
        ->latest('id')
        ->firstOrFail();

    expect($application->fresh()->status)->toBe(PengajuanSurat::STATUS_SUBMITTED)
        ->and($application->fresh()->catatan_admin)->toBeNull()
        ->and($submitLog->old_data['catatan_admin_present'])->toBeTrue()
        ->and($submitLog->new_data['catatan_admin_present'])->toBeFalse();

    $this->actingAs($owner)
        ->get(route('pengajuan.show', $application))
        ->assertOk()
        ->assertInertia(fn ($page) => $page
            ->where('pengajuan.catatan_admin', null)
            ->where('pengajuan.logs', fn ($logs): bool => collect($logs)
                ->contains(fn ($log): bool => ($log['action'] ?? null) === 'submitted'
                    && ($log['old_data']['catatan_admin_present'] ?? null) === true
                    && ($log['new_data']['catatan_admin_present'] ?? null) === false))
        );

    // Seed a stale note on a submitted record and verify moving to processing without catatan_admin clears it.
    $application->update(['catatan_admin' => 'Catatan lama sebelum diproses']);

    $this->actingAs($admin)
        ->patch(route('admin.pengajuan.status', $application), [
            'status' => PengajuanSurat::STATUS_PROCESSING,
        ])
        ->assertSessionHasNoErrors();

    $processingLog = PengajuanLog::query()
        ->where('pengajuan_surat_id', $application->id)
        ->where('action', 'status_changed')
        ->latest('id')
        ->firstOrFail();

    expect($application->fresh()->status)->toBe(PengajuanSurat::STATUS_PROCESSING)
        ->and($application->fresh()->catatan_admin)->toBeNull()
        ->and($processingLog->old_data['catatan_admin_present'])->toBeTrue()
        ->and($processingLog->new_data['catatan_admin_present'])->toBeFalse();
});

test('admin can exit revision status to processing or rejected with required note', function () {
    Mail::fake();
    $admin = makeAdversarialAdmin();
    $owner = makeAdversarialResident();
    $letterType = makeAdversarialLetterType();

    $toProcessing = PengajuanSurat::create([
        'user_id' => $owner->id,
        'jenis_surat_id' => $letterType->id,
        'data_pemohon' => validAdversarialApplicantData(),
        'status' => PengajuanSurat::STATUS_REVISION,
        'catatan_admin' => 'Perbaiki scan KK.',
        'nomor_surat' => 'SKD-1/2026/021',
    ]);

    $this->actingAs($admin)
        ->patch(route('admin.pengajuan.status', $toProcessing), [
            'status' => PengajuanSurat::STATUS_PROCESSING,
        ])
        ->assertSessionHasNoErrors();

    $processingLog = PengajuanLog::query()
        ->where('pengajuan_surat_id', $toProcessing->id)
        ->where('action', 'status_changed')
        ->latest('id')
        ->firstOrFail();

    expect($toProcessing->fresh()->status)->toBe(PengajuanSurat::STATUS_PROCESSING)
        ->and($toProcessing->fresh()->catatan_admin)->toBeNull()
        ->and($processingLog->old_data['catatan_admin_present'])->toBeTrue()
        ->and($processingLog->new_data['catatan_admin_present'])->toBeFalse();

    $toRejected = PengajuanSurat::create([
        'user_id' => $owner->id,
        'jenis_surat_id' => $letterType->id,
        'data_pemohon' => validAdversarialApplicantData(),
        'status' => PengajuanSurat::STATUS_REVISION,
        'catatan_admin' => 'Lengkapi berkas asli.',
        'nomor_surat' => 'SKD-1/2026/022',
    ]);

    $this->actingAs($admin)
        ->patch(route('admin.pengajuan.status', $toRejected), [
            'status' => PengajuanSurat::STATUS_REJECTED,
            'catatan_admin' => '',
        ])
        ->assertSessionHasErrors('catatan_admin');

    expect($toRejected->fresh()->status)->toBe(PengajuanSurat::STATUS_REVISION);

    $this->actingAs($admin)
        ->patch(route('admin.pengajuan.status', $toRejected), [
            'status' => PengajuanSurat::STATUS_REJECTED,
            'catatan_admin' => 'Dokumen revisi tidak memenuhi syarat.',
        ])
        ->assertSessionHasNoErrors();

    expect($toRejected->fresh()->status)->toBe(PengajuanSurat::STATUS_REJECTED)
        ->and($toRejected->fresh()->catatan_admin)->toBe('Dokumen revisi tidak memenuhi syarat.');
});

test('admin data correction rejects nulling required fields while allowing null keterangan', function () {
    $admin = makeAdversarialAdmin();
    $owner = makeAdversarialResident();
    $letterType = makeAdversarialLetterType();

    $application = PengajuanSurat::create([
        'user_id' => $owner->id,
        'jenis_surat_id' => $letterType->id,
        'data_pemohon' => validAdversarialApplicantData([
            'keterangan' => 'Catatan awal yang boleh dihapus.',
        ]),
        'status' => PengajuanSurat::STATUS_SUBMITTED,
    ]);

    $this->actingAs($admin)
        ->patchJson(route('admin.pengajuan.data', $application), [
            'data_pemohon' => [
                'nama' => null,
                'nik' => null,
            ],
        ])
        ->assertUnprocessable()
        ->assertJsonValidationErrors(['data_pemohon.nama', 'data_pemohon.nik']);

    $unchanged = $application->fresh()->data_pemohon;
    expect($unchanged['nama'])->toBe('Rina Marlina')
        ->and($unchanged['nik'])->toBe('1471010101930001');

    $this->actingAs($admin)
        ->patchJson(route('admin.pengajuan.data', $application), [
            'data_pemohon' => [
                'keterangan' => null,
            ],
        ])
        ->assertRedirect();

    $updated = $application->fresh()->data_pemohon;
    expect($updated['keterangan'])->toBeNull()
        ->and($updated['nama'])->toBe('Rina Marlina')
        ->and($updated['nik'])->toBe('1471010101930001');
});

test('search endpoints escape LIKE wildcards and match only literal characters', function (string $wildcard) {
    $admin = makeAdversarialAdmin(['name' => 'Admin Pencarian', 'email' => 'search-admin@example.test', 'nik' => '1471010000000001']);
    $owner = makeAdversarialResident(['name' => 'Warga Biasa', 'email' => 'biasa@example.test', 'nik' => '1471010000000002']);
    $letterType = makeAdversarialLetterType('Surat Biasa', 'Form Biasa', 'KTP Biasa');

    $tokens = [
        '%' => 'persen%unik',
        '_' => 'bawah_unik',
        '\\' => 'garis\\unik',
        '!' => 'seru!unik',
    ];

    $matchingUser = null;
    $matchingApplication = null;

    foreach ($tokens as $character => $label) {
        $resident = makeAdversarialResident([
            'name' => "Warga {$label}",
            'email' => str_replace(['%', '_', '\\', '!'], ['p', 'u', 'b', 's'], $label).'@example.test',
        ]);
        $application = PengajuanSurat::create([
            'user_id' => $owner->id,
            'jenis_surat_id' => $letterType->id,
            'data_pemohon' => validAdversarialApplicantData(),
            'status' => PengajuanSurat::STATUS_SUBMITTED,
            'nomor_surat' => "NO-{$label}",
        ]);

        if ($character === $wildcard) {
            $matchingUser = $resident;
            $matchingApplication = $application;
        }
    }

    PengajuanSurat::create([
        'user_id' => $owner->id,
        'jenis_surat_id' => $letterType->id,
        'data_pemohon' => validAdversarialApplicantData(),
        'status' => PengajuanSurat::STATUS_SUBMITTED,
        'nomor_surat' => 'SKD-NORMAL/2026/001',
    ]);

    $this->actingAs($owner)
        ->get(route('pengajuan.riwayat', ['q' => $wildcard]))
        ->assertOk()
        ->assertInertia(fn ($page) => $page
            ->has('pengajuans.data', 1)
            ->where('pengajuans.data.0.id', $matchingApplication->id)
        );

    $this->actingAs($admin)
        ->get(route('admin.pengajuan.index', ['q' => $wildcard]))
        ->assertOk()
        ->assertInertia(fn ($page) => $page
            ->has('pengajuans.data', 1)
            ->where('pengajuans.data.0.id', $matchingApplication->id)
        );

    $this->actingAs($admin)
        ->get(route('users.index', ['q' => $wildcard]))
        ->assertOk()
        ->assertInertia(fn ($page) => $page
            ->has('users.data', 1)
            ->where('users.data.0.id', $matchingUser->id)
        );
})->with([
    'percent' => '%',
    'underscore' => '_',
    'backslash' => '\\',
    'bang' => '!',
]);

test('status email respects non-database queue connections and mail failure does not rollback status change', function () {
    config(['queue.default' => 'sync']);
    $syncMail = new PengajuanStatusMail('Warga', 1, 'Surat Domisili', 'SKD-1/2026/001', null, 'submitted', 'processing');
    expect($syncMail->connection)->toBeNull()
        ->and($syncMail->queue)->toBeNull();

    config(['queue.default' => 'redis']);
    $redisMail = new PengajuanStatusMail('Warga', 1, 'Surat Domisili', 'SKD-1/2026/001', null, 'submitted', 'processing');
    expect($redisMail->connection)->toBeNull()
        ->and($redisMail->queue)->toBe('notifications');

    config(['queue.default' => 'database']);
    $databaseMail = new PengajuanStatusMail('Warga', 1, 'Surat Domisili', 'SKD-1/2026/001', null, 'submitted', 'processing');
    expect($databaseMail->connection)->toBe('database')
        ->and($databaseMail->queue)->toBe('notifications');

    $admin = makeAdversarialAdmin();
    $owner = makeAdversarialResident();
    $letterType = makeAdversarialLetterType();
    $application = PengajuanSurat::create([
        'user_id' => $owner->id,
        'jenis_surat_id' => $letterType->id,
        'data_pemohon' => validAdversarialApplicantData(),
        'status' => PengajuanSurat::STATUS_SUBMITTED,
        'nomor_surat' => 'SKD-1/2026/030',
    ]);

    Log::spy();
    Mail::shouldReceive('to')
        ->once()
        ->with($owner->email)
        ->andThrow(new RuntimeException('SMTP unreachable'));

    $this->actingAs($admin)
        ->patch(route('admin.pengajuan.status', $application), [
            'status' => PengajuanSurat::STATUS_PROCESSING,
        ])
        ->assertRedirect()
        ->assertSessionHas('success');

    expect($application->fresh()->status)->toBe(PengajuanSurat::STATUS_PROCESSING);
    Log::shouldHaveReceived('warning')->once();
});

test('password reset request and confirmation normalize uppercase email with surrounding whitespace', function () {
    Notification::fake();
    $user = makeAdversarialAdmin([
        'email' => 'admin@example.test',
        'password' => Hash::make('old-password-123'),
    ]);

    $this->post(route('password.email'), [
        'email' => '  ADMIN@EXAMPLE.TEST  ',
    ])
        ->assertRedirect()
        ->assertSessionHas('status');

    $capturedToken = null;
    Notification::assertSentTo($user, ResetPasswordNotification::class, function (ResetPasswordNotification $notification) use (&$capturedToken): bool {
        $capturedToken = $notification->token;

        return true;
    });

    expect($capturedToken)->not->toBeNull();

    $this->post(route('password.store'), [
        'token' => $capturedToken,
        'email' => '  ADMIN@EXAMPLE.TEST  ',
        'password' => 'new-password-456',
        'password_confirmation' => 'new-password-456',
    ])
        ->assertRedirect(route('login'))
        ->assertSessionHasNoErrors();

    expect(Hash::check('new-password-456', $user->fresh()->password))->toBeTrue();
});

test('updating a draft rejects files for a requirement detached from its letter type', function () {
    Storage::fake('private');
    $owner = makeAdversarialResident();
    $letterType = makeAdversarialLetterType();
    $requirement = $letterType->persyaratans->first();

    $draft = PengajuanSurat::create([
        'user_id' => $owner->id,
        'jenis_surat_id' => $letterType->id,
        'data_pemohon' => ['nama' => $owner->name],
        'status' => PengajuanSurat::STATUS_DRAFT,
    ]);

    $letterType->persyaratans()->detach($requirement->id);

    $this->actingAs($owner)
        ->postJson(route('pengajuan.update', $draft), [
            'berkas' => [
                $requirement->id => fakeAdversarialPdf('detached.pdf'),
            ],
        ])
        ->assertUnprocessable()
        ->assertJsonValidationErrors("berkas.{$requirement->id}");

    expect($draft->fresh()->berkas)->toHaveCount(0)
        ->and(Storage::disk('private')->allFiles("pengajuan/{$draft->uuid}"))->toBe([]);
});

test('updating applicant data with identical values does not create empty audit logs or notifications', function () {
    $admin = makeAdversarialAdmin();
    $owner = makeAdversarialResident();
    $letterType = makeAdversarialLetterType();
    $applicantData = validAdversarialApplicantData();

    $draft = PengajuanSurat::create([
        'user_id' => $owner->id,
        'jenis_surat_id' => $letterType->id,
        'data_pemohon' => $applicantData,
        'status' => PengajuanSurat::STATUS_DRAFT,
    ]);

    $this->actingAs($owner)
        ->post(route('pengajuan.update', $draft), [
            'data_pemohon' => $applicantData,
        ])
        ->assertRedirect();

    expect(PengajuanLog::query()->where('pengajuan_surat_id', $draft->id)->where('action', 'updated')->count())->toBe(0);

    $submitted = PengajuanSurat::create([
        'user_id' => $owner->id,
        'jenis_surat_id' => $letterType->id,
        'data_pemohon' => $applicantData,
        'status' => PengajuanSurat::STATUS_SUBMITTED,
    ]);

    $this->actingAs($admin)
        ->patch(route('admin.pengajuan.data', $submitted), [
            'data_pemohon' => $applicantData,
        ])
        ->assertRedirect();

    expect(PengajuanLog::query()->where('pengajuan_surat_id', $submitted->id)->where('action', 'data_corrected')->count())->toBe(0)
        ->and(AppNotification::query()->where('user_id', $owner->id)->where('type', 'pengajuan_data_corrected')->count())->toBe(0);
});

test('role uniqueness is scoped to web guard and core role protection is case-insensitive', function () {
    $admin = makeAdversarialAdmin();
    Role::create(['name' => 'editor', 'guard_name' => 'sanctum']);

    $this->actingAs($admin)
        ->post(route('roles.store'), ['name' => 'editor'])
        ->assertRedirect(route('roles.index'))
        ->assertSessionHasNoErrors();

    $this->actingAs($admin)
        ->postJson(route('roles.store'), ['name' => 'editor'])
        ->assertUnprocessable()
        ->assertJsonValidationErrors('name');

    $upperAdminRole = Role::create(['name' => 'ADMIN', 'guard_name' => 'web']);
    $mixedWargaRole = Role::create(['name' => 'Warga', 'guard_name' => 'web']);

    foreach ([$upperAdminRole, $mixedWargaRole] as $protectedRole) {
        $this->actingAs($admin)
            ->get(route('roles.edit', $protectedRole))
            ->assertRedirect(route('roles.index'))
            ->assertSessionHas('error');

        $this->actingAs($admin)
            ->put(route('roles.update', $protectedRole), ['name' => 'renamed-role'])
            ->assertSessionHasErrors('name');

        $this->actingAs($admin)
            ->delete(route('roles.destroy', $protectedRole))
            ->assertSessionHasErrors('role');

        $this->assertDatabaseHas('roles', ['id' => $protectedRole->id]);
    }
});

test('creating a warga user with email but without nik is rejected with 422', function () {
    $admin = makeAdversarialAdmin();
    Role::findOrCreate('warga', 'web');

    $this->actingAs($admin)
        ->postJson(route('users.store'), [
            'name' => 'Warga Tanpa NIK',
            'email' => 'tanpanik@example.test',
            'password' => 'Password!123',
            'role' => 'warga',
            'nik' => '',
            'nokk' => '1471010101930099',
            'alamat' => 'Jl. Melur No. 3',
            'jenis_kelamin' => 'L',
            'tempat_lahir' => 'Pekanbaru',
            'tanggal_lahir' => '1993-05-05',
            'agama' => 'Islam',
            'pekerjaan' => 'Buruh',
        ])
        ->assertUnprocessable()
        ->assertJsonValidationErrors('nik');

    $this->assertDatabaseMissing('users', ['email' => 'tanpanik@example.test']);
});

test('admin csv export enforces authorization, security headers, draft exclusion, SqlLike filtering, and formula neutralization', function () {
    $admin = makeAdversarialAdmin();
    $resident = makeAdversarialResident([
        'name' => "=cmd|'/C calc'!A0",
        'email' => 'formula@example.test',
    ]);
    $otherResident = makeAdversarialResident([
        'name' => 'Warga Normal',
        'email' => 'normal@example.test',
    ]);
    $letterType = makeAdversarialLetterType();

    $this->get(route('admin.pengajuan.export'))
        ->assertRedirect(route('login'));

    $this->actingAs($resident)
        ->get(route('admin.pengajuan.export'))
        ->assertForbidden();

    PengajuanSurat::create([
        'user_id' => $resident->id,
        'jenis_surat_id' => $letterType->id,
        'data_pemohon' => validAdversarialApplicantData(),
        'status' => PengajuanSurat::STATUS_DRAFT,
        'nomor_surat' => 'DRAFT-SECRET/001',
    ]);

    PengajuanSurat::create([
        'user_id' => $resident->id,
        'jenis_surat_id' => $letterType->id,
        'data_pemohon' => validAdversarialApplicantData(),
        'status' => PengajuanSurat::STATUS_SUBMITTED,
        'nomor_surat' => '+1+1',
        'catatan_admin' => '-1+1',
        'hasil_surat_nama' => '@SUM(A1).pdf',
    ]);

    PengajuanSurat::create([
        'user_id' => $otherResident->id,
        'jenis_surat_id' => $letterType->id,
        'data_pemohon' => validAdversarialApplicantData(),
        'status' => PengajuanSurat::STATUS_APPROVED,
        'nomor_surat' => 'SKD-LITERAL-%/2026/001',
    ]);

    $allResponse = $this->actingAs($admin)
        ->get(route('admin.pengajuan.export', ['status' => 'all']));

    $allResponse->assertOk()
        ->assertHeader('X-Content-Type-Options', 'nosniff');
    expect($allResponse->headers->get('Content-Type'))->toContain('text/csv')
        ->and($allResponse->headers->get('Cache-Control'))->toContain('no-store');

    $content = $allResponse->streamedContent();
    expect(str_starts_with($content, "\xEF\xBB\xBF"))->toBeTrue()
        ->and($content)->not->toContain('DRAFT-SECRET/001');

    $rows = parseCsvRows($content);
    expect($rows)->toHaveCount(3);

    $formulaRow = collect($rows)->first(fn (array $row): bool => $row[0] === "'+1+1");
    expect($formulaRow)->not->toBeNull()
        ->and($formulaRow[3])->toBe("'=cmd|'/C calc'!A0")
        ->and($formulaRow[7])->toBe("'-1+1")
        ->and($formulaRow[8])->toBe("'@SUM(A1).pdf");

    $filteredResponse = $this->actingAs($admin)
        ->get(route('admin.pengajuan.export', ['status' => 'approved', 'q' => '%']));

    $filteredResponse->assertOk();
    $filteredRows = parseCsvRows($filteredResponse->streamedContent());
    expect($filteredRows)->toHaveCount(2)
        ->and($filteredRows[1][0])->toBe('SKD-LITERAL-%/2026/001');
});

test('production supervisor, Dockerfile, and compose config harden SSR, uploads, logging, and trusted proxies', function () {
    $supervisor = file_get_contents(base_path('supervisord.conf'));
    $dockerfile = file_get_contents(base_path('Dockerfile'));
    $composeProd = file_get_contents(base_path('docker-compose.prod.yml'));

    expect($supervisor)->not->toContain('reverb:start')
        ->and($dockerfile)->toContain('COPY --from=frontend /var/www/sipekantobekgodang/bootstrap/ssr ./bootstrap/ssr')
        ->and($dockerfile)->toContain('uploads.ini')
        ->and($dockerfile)->toContain('upload_max_filesize=6M')
        ->and($dockerfile)->toContain('post_max_size=32M')
        ->and($composeProd)->toContain('LOG_CHANNEL: stderr')
        ->and($composeProd)->toContain('TRUSTED_PROXIES:');
});
