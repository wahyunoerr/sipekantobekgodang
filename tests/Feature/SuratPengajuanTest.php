<?php

use App\Events\PengajuanStatusChanged;
use App\Models\BerkasPengajuan;
use App\Models\JenisForm;
use App\Models\JenisSurat;
use App\Models\PengajuanLog;
use App\Models\PengajuanSurat;
use App\Models\Persyaratan;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\Event;
use Illuminate\Support\Facades\Route;
use Illuminate\Support\Facades\Storage;
use Spatie\Permission\Models\Role;

uses(RefreshDatabase::class);

function createRegisteredUserForSubmission(array $attributes = []): User
{
    return User::factory()->create(array_merge([
        'nik' => fake()->unique()->numerify('################'),
        'nokk' => fake()->unique()->numerify('################'),
        'alamat' => 'Jl. Test No. 1',
        'jenis_kelamin' => 'L',
        'tempat_lahir' => 'Test City',
        'tanggal_lahir' => '1990-01-01',
        'agama' => 'Islam',
        'pekerjaan' => 'Warga',
    ], $attributes));
}

function createAdminForSubmission(): User
{
    $admin = createRegisteredUserForSubmission();
    $role = Role::create(['name' => 'admin', 'guard_name' => 'web']);
    $admin->assignRole($role);

    return $admin;
}

function createJenisSuratWithRequirements(
    string $name = 'Surat Keterangan Domisili',
    string $formName = 'Surat Keterangan',
    string $requirementName = 'Fotokopi KTP',
): JenisSurat {
    $form = JenisForm::create(['name' => $formName]);
    $jenisSurat = JenisSurat::create([
        'name' => $name,
        'form_id' => $form->id,
    ]);

    $persyaratan = Persyaratan::create(['name' => $requirementName]);
    $jenisSurat->persyaratans()->attach($persyaratan);

    return $jenisSurat->load('persyaratans');
}

function createFileForSubmission(PengajuanSurat $pengajuan, Persyaratan $persyaratan): BerkasPengajuan
{
    $path = "pengajuan/{$pengajuan->uuid}/fotokopi-ktp.pdf";
    Storage::disk('private')->put($path, 'file contents');

    return BerkasPengajuan::create([
        'pengajuan_surat_id' => $pengajuan->id,
        'persyaratan_id' => $persyaratan->id,
        'path' => $path,
        'nama_asli' => 'fotokopi-ktp.pdf',
        'mime_type' => 'application/pdf',
        'ukuran' => 14,
    ]);
}

function validApplicantDataForDuplicateSubmission(): array
{
    return [
        'nama' => 'Nama warga',
        'nik' => '1234567890123456',
        'nokk' => '6543210987654321',
        'alamat' => 'Alamat warga',
        'jenis_kelamin' => 'L',
        'tempat_lahir' => 'Kota',
        'tanggal_lahir' => '1990-01-01',
        'agama' => 'Islam',
        'pekerjaan' => 'Warga',
        'tujuan_surat' => 'Administrasi kependudukan',
    ];
}

function fakeSubmissionDisks(): void
{
    Storage::fake('public');
    Storage::fake('private');
}

test('guest cannot open submission page', function () {
    $jenisSurat = createJenisSuratWithRequirements();

    $this->get(route('pengajuan.create', $jenisSurat))
        ->assertRedirect(route('login'));
});

test('registered user can save a submission draft', function () {
    $user = createRegisteredUserForSubmission();
    $jenisSurat = createJenisSuratWithRequirements();

    $this->actingAs($user)
        ->post(route('pengajuan.store'), [
            'jenis_surat_id' => $jenisSurat->id,
            'step' => 'biodata',
            'data_pemohon' => [
                'tujuan_surat' => 'Administrasi kependudukan',
            ],
        ])
        ->assertSessionHasNoErrors()
        ->assertRedirect();

    $this->assertDatabaseHas('pengajuan_surats', [
        'user_id' => $user->id,
        'jenis_surat_id' => $jenisSurat->id,
        'status' => 'draft',
    ]);

    $this->assertDatabaseCount('pengajuan_logs', 1);
});

test('submission audit stores changed field names without applicant identity values', function () {
    $user = createRegisteredUserForSubmission();
    $jenisSurat = createJenisSuratWithRequirements();
    $identitySentinels = [
        '9912345678901234',
        '9812345678901234',
        'ADDRESS-LOG-SENTINEL-9012',
        'BIRTHPLACE-LOG-SENTINEL-3456',
        '1991-04-03',
    ];

    $this->actingAs($user)
        ->post(route('pengajuan.store'), [
            'jenis_surat_id' => $jenisSurat->id,
            'data_pemohon' => [
                'nik' => $identitySentinels[0],
                'nokk' => $identitySentinels[1],
                'alamat' => $identitySentinels[2],
                'tempat_lahir' => $identitySentinels[3],
                'tanggal_lahir' => $identitySentinels[4],
            ],
        ])
        ->assertSessionHasNoErrors();

    $log = PengajuanLog::query()->sole();
    $loggedData = json_encode($log->new_data);

    expect($log->new_data['changed_fields'])->toContain('nik', 'nokk', 'alamat', 'tempat_lahir', 'tanggal_lahir');
    foreach ($identitySentinels as $sentinel) {
        expect($loggedData)->not->toContain($sentinel);
    }
});

test('resident update audit stores changed fields without applicant identity values', function () {
    $owner = createRegisteredUserForSubmission();
    $jenisSurat = createJenisSuratWithRequirements();
    $pengajuan = PengajuanSurat::create([
        'user_id' => $owner->id,
        'jenis_surat_id' => $jenisSurat->id,
        'data_pemohon' => [],
        'status' => 'draft',
    ]);
    $nik = '9911122233334444';
    $address = 'RESIDENT-ADDRESS-PII-SENTINEL';

    $this->actingAs($owner)
        ->post(route('pengajuan.update', $pengajuan), [
            'data_pemohon' => [
                'nik' => $nik,
                'alamat' => $address,
            ],
        ])
        ->assertSessionHasNoErrors();

    $log = PengajuanLog::query()->sole();
    $loggedData = json_encode([$log->old_data, $log->new_data]);

    expect($log->new_data['changed_fields'])->toContain('nik', 'alamat')
        ->and($loggedData)->not->toContain($nik)
        ->not->toContain($address);
});

test('admin correction audit stores changed fields without applicant identity values', function () {
    $admin = createAdminForSubmission();
    $jenisSurat = createJenisSuratWithRequirements();
    $pengajuan = PengajuanSurat::create([
        'user_id' => createRegisteredUserForSubmission()->id,
        'jenis_surat_id' => $jenisSurat->id,
        'data_pemohon' => ['nama' => 'Nama awal'],
        'status' => 'submitted',
    ]);
    $nik = '9911122233334444';
    $address = 'ADMIN-CORRECTION-PII-SENTINEL';

    $this->actingAs($admin)
        ->patch(route('admin.pengajuan.data', $pengajuan), [
            'data_pemohon' => [
                'nik' => $nik,
                'alamat' => $address,
            ],
        ])
        ->assertSessionHasNoErrors();

    $log = PengajuanLog::query()->sole();
    $loggedData = json_encode([$log->old_data, $log->new_data]);

    expect($log->new_data['changed_fields'])->toContain('nik', 'alamat')
        ->and($loggedData)->not->toContain($nik)
        ->not->toContain($address);
});

test('submission detail does not expose sensitive values from legacy audit rows', function () {
    $owner = createRegisteredUserForSubmission();
    $jenisSurat = createJenisSuratWithRequirements();
    $pengajuan = PengajuanSurat::create([
        'user_id' => $owner->id,
        'jenis_surat_id' => $jenisSurat->id,
        'data_pemohon' => [],
        'status' => 'draft',
    ]);
    $legacySentinel = 'LEGACY-NIK-PII-SENTINEL-012345';
    $legacyAgent = 'LEGACY-USER-AGENT-SENTINEL';
    $legacyLog = PengajuanLog::create([
        'pengajuan_surat_id' => $pengajuan->id,
        'user_id' => $owner->id,
        'action' => 'created',
        'new_data' => ['data_pemohon' => ['nik' => $legacySentinel]],
        'ip_address' => '203.0.113.42',
        'user_agent' => $legacyAgent,
    ]);

    $this->actingAs($owner)
        ->get(route('pengajuan.show', $pengajuan))
        ->assertOk()
        ->assertInertia(fn ($page) => $page
            ->missing('pengajuan.logs.0.new_data.data_pemohon.nik')
            ->where('pengajuan.logs.0.new_data.changed_fields', ['nik'])
            ->missing('pengajuan.logs.0.ip_address')
            ->missing('pengajuan.logs.0.user_agent')
            ->missing('pengajuan.logs.0.user.email')
        );

    expect($legacyLog->fresh()->new_data['data_pemohon']['nik'])->toBe($legacySentinel);
    expect($legacyLog->fresh()->user_agent)->toBe($legacyAgent);
});

test('deployment web server and application services use separate listener ports', function () {
    $caddyfile = file_get_contents(base_path('Caddyfile'));
    $supervisor = file_get_contents(base_path('supervisord.conf'));
    $environment = file_get_contents(base_path('.env.example'));

    preg_match_all('/^:(\d+)\s*\{/m', $caddyfile, $caddyPorts);
    preg_match_all('/artisan octane:start[^\n]*--port=(\d+)/', $supervisor, $octanePorts);

    $listenerPorts = [
        ...$caddyPorts[1],
        ...$octanePorts[1],
    ];

    expect($caddyPorts[1])->not->toBeEmpty()
        ->and($octanePorts[1])->not->toBeEmpty()
        ->and(count($listenerPorts))->toBe(count(array_unique($listenerPorts)))
        ->and($supervisor)->not->toContain('reverb:start')
        ->and($environment)->not->toContain('VITE_REVERB_PORT')
        ->and(file_exists(config_path('reverb.php')))->toBeFalse();
});

test('submission draft requires a valid letter type', function () {
    $user = createRegisteredUserForSubmission();

    $this->actingAs($user)
        ->from('/')
        ->post(route('pengajuan.store'), [
            'data_pemohon' => [],
        ])
        ->assertSessionHasErrors('jenis_surat_id');

    $this->assertDatabaseCount('pengajuan_surats', 0);
});

test('submission draft rejects applicant data keys outside the supported contract', function () {
    $user = createRegisteredUserForSubmission();
    $jenisSurat = createJenisSuratWithRequirements();

    $this->actingAs($user)
        ->from('/')
        ->post(route('pengajuan.store'), [
            'jenis_surat_id' => $jenisSurat->id,
            'data_pemohon' => [
                'nama' => 'Nama warga',
                'status' => 'approved',
            ],
        ])
        ->assertSessionHasErrors('data_pemohon');

    $this->assertDatabaseCount('pengajuan_surats', 0);
});

test('submission files are stored on private storage and never on the public disk', function () {
    fakeSubmissionDisks();
    $user = createRegisteredUserForSubmission();
    $jenisSurat = createJenisSuratWithRequirements();
    $persyaratan = $jenisSurat->persyaratans->first();

    $this->actingAs($user)
        ->post(route('pengajuan.store'), [
            'jenis_surat_id' => $jenisSurat->id,
            'data_pemohon' => [],
            'berkas' => [
                $persyaratan->id => UploadedFile::fake()->create('fotokopi-ktp.pdf', 20, 'application/pdf'),
            ],
        ])
        ->assertRedirect();

    $berkas = BerkasPengajuan::query()->sole();

    Storage::disk('private')->assertExists($berkas->path);
    Storage::disk('public')->assertMissing($berkas->path);
});

test('submission rejects files for requirements belonging to another letter type', function () {
    fakeSubmissionDisks();
    $user = createRegisteredUserForSubmission();
    $jenisSurat = createJenisSuratWithRequirements();
    $unrelatedRequirement = Persyaratan::create(['name' => 'Dokumen jenis lain']);

    $this->actingAs($user)
        ->from('/')
        ->post(route('pengajuan.store'), [
            'jenis_surat_id' => $jenisSurat->id,
            'data_pemohon' => [],
            'berkas' => [
                $unrelatedRequirement->id => UploadedFile::fake()->create('dokumen.pdf', 20, 'application/pdf'),
            ],
        ])
        ->assertSessionHasErrors("berkas.{$unrelatedRequirement->id}");

    $this->assertDatabaseCount('pengajuan_surats', 0);
    $this->assertDatabaseCount('berkas_pengajuans', 0);
    expect(Storage::disk('private')->allFiles('pengajuan'))->toBe([]);
});

test('submission cannot be submitted without required documents', function () {
    $user = createRegisteredUserForSubmission();
    $jenisSurat = createJenisSuratWithRequirements();

    $pengajuan = PengajuanSurat::create([
        'user_id' => $user->id,
        'jenis_surat_id' => $jenisSurat->id,
        'data_pemohon' => ['tujuan_surat' => 'Administrasi kependudukan'],
        'status' => 'draft',
    ]);

    $this->actingAs($user)
        ->post(route('pengajuan.submit', $pengajuan), [
            'data_pemohon' => [
                'nama' => 'Nama warga',
                'nik' => '1234567890123456',
                'nokk' => '6543210987654321',
                'alamat' => 'Alamat warga',
                'jenis_kelamin' => 'L',
                'tempat_lahir' => 'Kota',
                'tanggal_lahir' => '1990-01-01',
                'agama' => 'Islam',
                'pekerjaan' => 'Warga',
                'tujuan_surat' => 'Administrasi kependudukan',
            ],
        ])
        ->assertSessionHasErrors('berkas');

    $this->assertDatabaseHas('pengajuan_surats', [
        'id' => $pengajuan->id,
        'status' => 'draft',
    ]);
});

test('submission cannot be sent with incomplete applicant data', function () {
    fakeSubmissionDisks();
    $user = createRegisteredUserForSubmission();
    $jenisSurat = createJenisSuratWithRequirements();
    $persyaratan = $jenisSurat->persyaratans->first();
    $pengajuan = PengajuanSurat::create([
        'user_id' => $user->id,
        'jenis_surat_id' => $jenisSurat->id,
        'data_pemohon' => [],
        'status' => 'draft',
    ]);
    createFileForSubmission($pengajuan, $persyaratan);

    $this->actingAs($user)
        ->from(route('pengajuan.show', $pengajuan))
        ->post(route('pengajuan.submit', $pengajuan), [
            'data_pemohon' => [],
        ])
        ->assertSessionHasErrors([
            'data_pemohon.nama',
            'data_pemohon.nik',
            'data_pemohon.nokk',
            'data_pemohon.alamat',
            'data_pemohon.jenis_kelamin',
            'data_pemohon.tempat_lahir',
            'data_pemohon.tanggal_lahir',
            'data_pemohon.agama',
            'data_pemohon.pekerjaan',
            'data_pemohon.tujuan_surat',
        ]);

    expect($pengajuan->fresh()->status)->toBe('draft');
    expect($pengajuan->fresh()->submitted_at)->toBeNull();
});

test('resident can save a complete draft and send it to the admin queue', function () {
    fakeSubmissionDisks();
    $user = createRegisteredUserForSubmission();
    $jenisSurat = createJenisSuratWithRequirements();
    $persyaratan = $jenisSurat->persyaratans->first();
    $dataPemohon = [
        'nama' => 'Nama warga',
        'nik' => '1234567890123456',
        'nokk' => '6543210987654321',
        'alamat' => 'Alamat warga',
        'jenis_kelamin' => 'L',
        'tempat_lahir' => 'Kota',
        'tanggal_lahir' => '1990-01-01',
        'agama' => 'Islam',
        'pekerjaan' => 'Warga',
        'tujuan_surat' => 'Administrasi kependudukan',
    ];

    $this->actingAs($user)
        ->post(route('pengajuan.store'), [
            'jenis_surat_id' => $jenisSurat->id,
            'data_pemohon' => $dataPemohon,
            'berkas' => [
                $persyaratan->id => UploadedFile::fake()->create('fotokopi-ktp.pdf', 20, 'application/pdf'),
            ],
        ])
        ->assertRedirect();

    $pengajuan = PengajuanSurat::query()->sole();

    $this->post(route('pengajuan.submit', $pengajuan), [
        'data_pemohon' => $dataPemohon,
    ])
        ->assertRedirect(route('pengajuan.riwayat'))
        ->assertSessionHasNoErrors();

    expect($pengajuan->fresh()->status)->toBe('submitted');
    expect($pengajuan->fresh()->submitted_at)->not->toBeNull();
    $this->assertDatabaseHas('berkas_pengajuans', [
        'pengajuan_surat_id' => $pengajuan->id,
        'persyaratan_id' => $persyaratan->id,
    ]);
});

test('resident cannot submit the same letter type while an earlier request is active', function () {
    fakeSubmissionDisks();
    $jenisSurat = createJenisSuratWithRequirements();
    $persyaratan = $jenisSurat->persyaratans->first();

    foreach (['submitted', 'processing'] as $activeStatus) {
        $user = createRegisteredUserForSubmission();
        $activePengajuan = PengajuanSurat::create([
            'user_id' => $user->id,
            'jenis_surat_id' => $jenisSurat->id,
            'data_pemohon' => ['nama' => $user->name],
            'status' => $activeStatus,
        ]);
        $draft = PengajuanSurat::create([
            'user_id' => $user->id,
            'jenis_surat_id' => $jenisSurat->id,
            'data_pemohon' => validApplicantDataForDuplicateSubmission(),
            'status' => 'draft',
        ]);
        createFileForSubmission($draft, $persyaratan);

        $this->actingAs($user)
            ->post(route('pengajuan.submit', $draft), [
                'data_pemohon' => validApplicantDataForDuplicateSubmission(),
            ])
            ->assertRedirect(route('pengajuan.show', $activePengajuan))
            ->assertSessionHas('info', 'Pengajuan jenis surat ini masih berjalan. Anda diarahkan ke pengajuan tersebut.');

        expect($activePengajuan->fresh()->status)->toBe($activeStatus);
        expect($draft->fresh()->status)->toBe('draft');

        $this->get(route('pengajuan.show', $activePengajuan))
            ->assertInertia(fn ($page) => $page
                ->where('pengajuan.id', $activePengajuan->id)
                ->where('flash.info', 'Pengajuan jenis surat ini masih berjalan. Anda diarahkan ke pengajuan tersebut.')
            );
    }
});

test('resident can submit again after previous applications are final or still drafts', function () {
    fakeSubmissionDisks();
    $user = createRegisteredUserForSubmission();
    $jenisSurat = createJenisSuratWithRequirements();
    $persyaratan = $jenisSurat->persyaratans->first();

    foreach (['approved', 'rejected', 'draft'] as $previousStatus) {
        PengajuanSurat::create([
            'user_id' => $user->id,
            'jenis_surat_id' => $jenisSurat->id,
            'data_pemohon' => ['nama' => $user->name],
            'status' => $previousStatus,
        ]);
    }

    $draft = PengajuanSurat::create([
        'user_id' => $user->id,
        'jenis_surat_id' => $jenisSurat->id,
        'data_pemohon' => validApplicantDataForDuplicateSubmission(),
        'status' => 'draft',
    ]);
    createFileForSubmission($draft, $persyaratan);

    $this->actingAs($user)
        ->post(route('pengajuan.submit', $draft), [
            'data_pemohon' => validApplicantDataForDuplicateSubmission(),
        ])
        ->assertRedirect(route('pengajuan.riwayat'))
        ->assertSessionHasNoErrors();

    expect($draft->fresh()->status)->toBe('submitted');
});

test('resident can submit a different letter type while another type is active', function () {
    fakeSubmissionDisks();
    $user = createRegisteredUserForSubmission();
    $activeJenisSurat = createJenisSuratWithRequirements();
    $newJenisSurat = createJenisSuratWithRequirements(
        name: 'Surat Keterangan Usaha',
        formName: 'Surat Keterangan Usaha',
        requirementName: 'Fotokopi KK',
    );
    $activePengajuan = PengajuanSurat::create([
        'user_id' => $user->id,
        'jenis_surat_id' => $activeJenisSurat->id,
        'data_pemohon' => ['nama' => $user->name],
        'status' => 'submitted',
    ]);
    $draft = PengajuanSurat::create([
        'user_id' => $user->id,
        'jenis_surat_id' => $newJenisSurat->id,
        'data_pemohon' => validApplicantDataForDuplicateSubmission(),
        'status' => 'draft',
    ]);
    createFileForSubmission($draft, $newJenisSurat->persyaratans->first());

    $this->actingAs($user)
        ->post(route('pengajuan.submit', $draft), [
            'data_pemohon' => validApplicantDataForDuplicateSubmission(),
        ])
        ->assertRedirect(route('pengajuan.riwayat'))
        ->assertSessionHasNoErrors();

    expect($activePengajuan->fresh()->status)->toBe('submitted');
    expect($draft->fresh()->status)->toBe('submitted');
});

test('another resident can submit the same letter type while a resident has an active request', function () {
    fakeSubmissionDisks();
    $activeResident = createRegisteredUserForSubmission();
    $newResident = createRegisteredUserForSubmission();
    $jenisSurat = createJenisSuratWithRequirements();
    $activePengajuan = PengajuanSurat::create([
        'user_id' => $activeResident->id,
        'jenis_surat_id' => $jenisSurat->id,
        'data_pemohon' => ['nama' => $activeResident->name],
        'status' => 'submitted',
    ]);
    $draft = PengajuanSurat::create([
        'user_id' => $newResident->id,
        'jenis_surat_id' => $jenisSurat->id,
        'data_pemohon' => validApplicantDataForDuplicateSubmission(),
        'status' => 'draft',
    ]);
    createFileForSubmission($draft, $jenisSurat->persyaratans->first());

    $this->actingAs($newResident)
        ->post(route('pengajuan.submit', $draft), [
            'data_pemohon' => validApplicantDataForDuplicateSubmission(),
        ])
        ->assertRedirect(route('pengajuan.riwayat'))
        ->assertSessionHasNoErrors();

    expect($activePengajuan->fresh()->status)->toBe('submitted');
    expect($draft->fresh()->status)->toBe('submitted');
});

test('user cannot open another user submission', function () {
    $owner = createRegisteredUserForSubmission();
    $otherUser = createRegisteredUserForSubmission();
    $jenisSurat = createJenisSuratWithRequirements();

    $pengajuan = PengajuanSurat::create([
        'user_id' => $owner->id,
        'jenis_surat_id' => $jenisSurat->id,
        'data_pemohon' => [],
        'status' => 'draft',
    ]);

    $this->actingAs($otherUser)
        ->get(route('pengajuan.show', $pengajuan))
        ->assertForbidden();
});

test('admin can review and correct the data in a submitted application', function () {
    $admin = createAdminForSubmission();
    $jenisSurat = createJenisSuratWithRequirements();
    $pengajuan = PengajuanSurat::create([
        'user_id' => createRegisteredUserForSubmission()->id,
        'jenis_surat_id' => $jenisSurat->id,
        'data_pemohon' => [
            'nama' => 'Nama awal',
            'nik' => '1234567890123456',
            'tujuan_surat' => 'Tujuan awal',
        ],
        'status' => 'submitted',
    ]);

    $this->actingAs($admin)
        ->get(route('pengajuan.show', $pengajuan))
        ->assertOk()
        ->assertInertia(fn ($page) => $page
            ->component('Pengajuan/Detail')
            ->where('canEditRequestData', true)
            ->where('pengajuan.data_pemohon.nama', 'Nama awal')
        );

    $this->actingAs($admin)
        ->patch(route('admin.pengajuan.data', $pengajuan), [
            'data_pemohon' => [
                'nama' => 'Nama koreksi admin',
                'tujuan_surat' => 'Tujuan awal',
            ],
        ])
        ->assertSessionHasNoErrors()
        ->assertRedirect();

    expect($pengajuan->fresh()->data_pemohon)
        ->toMatchArray([
            'nama' => 'Nama koreksi admin',
            'nik' => '1234567890123456',
            'tujuan_surat' => 'Tujuan awal',
        ]);
});

test('admin can correct an applicant submission after it has been sent', function () {
    $admin = createAdminForSubmission();
    $jenisSurat = createJenisSuratWithRequirements();
    $pengajuan = PengajuanSurat::create([
        'user_id' => createRegisteredUserForSubmission()->id,
        'jenis_surat_id' => $jenisSurat->id,
        'data_pemohon' => [
            'nama' => 'Nama awal',
            'nik' => '1234567890123456',
            'nokk' => '6543210987654321',
            'tujuan_surat' => 'Tujuan awal',
        ],
        'status' => 'submitted',
    ]);

    $this->actingAs($admin)
        ->patch(route('admin.pengajuan.data', $pengajuan), [
            'data_pemohon' => [
                'nama' => 'Nama hasil koreksi',
                'tujuan_surat' => 'Tujuan awal',
            ],
        ])
        ->assertSessionHasNoErrors()
        ->assertRedirect();

    expect($pengajuan->fresh()->data_pemohon)->toMatchArray([
        'nama' => 'Nama hasil koreksi',
        'nik' => '1234567890123456',
        'nokk' => '6543210987654321',
        'tujuan_surat' => 'Tujuan awal',
    ]);
});

test('non-admin cannot correct a submission draft', function () {
    $user = createRegisteredUserForSubmission();
    $jenisSurat = createJenisSuratWithRequirements();
    $pengajuan = PengajuanSurat::create([
        'user_id' => $user->id,
        'jenis_surat_id' => $jenisSurat->id,
        'data_pemohon' => ['nama' => 'Nama awal'],
        'status' => 'draft',
    ]);

    $this->actingAs($user)
        ->patch(route('admin.pengajuan.data', $pengajuan), [
            'data_pemohon' => ['nama' => 'Nama diubah'],
        ])
        ->assertForbidden();

    expect($pengajuan->fresh()->data_pemohon['nama'])->toBe('Nama awal');
});

test('admin cannot correct a submission after it has been approved', function () {
    $admin = createAdminForSubmission();
    $jenisSurat = createJenisSuratWithRequirements();
    $pengajuan = PengajuanSurat::create([
        'user_id' => createRegisteredUserForSubmission()->id,
        'jenis_surat_id' => $jenisSurat->id,
        'data_pemohon' => ['nama' => 'Nama awal'],
        'status' => 'approved',
    ]);

    $this->actingAs($admin)
        ->patch(route('admin.pengajuan.data', $pengajuan), [
            'data_pemohon' => ['nama' => 'Nama diubah'],
        ])
        ->assertUnprocessable();

    expect($pengajuan->fresh()->data_pemohon['nama'])->toBe('Nama awal');
});

test('admin cannot add keys outside the editable applicant data', function () {
    $admin = createAdminForSubmission();
    $jenisSurat = createJenisSuratWithRequirements();
    $pengajuan = PengajuanSurat::create([
        'user_id' => createRegisteredUserForSubmission()->id,
        'jenis_surat_id' => $jenisSurat->id,
        'data_pemohon' => ['nama' => 'Nama awal'],
        'status' => 'draft',
    ]);

    $this->actingAs($admin)
        ->patch(route('admin.pengajuan.data', $pengajuan), [
            'data_pemohon' => [
                'nama' => 'Nama diubah',
                'status' => 'approved',
            ],
        ])
        ->assertSessionHasErrors('data_pemohon');

    expect($pengajuan->fresh()->data_pemohon['nama'])->toBe('Nama awal');
    expect($pengajuan->fresh()->status)->toBe('draft');
});

test('admin status changes follow the submission workflow', function () {
    config(['queue.default' => 'database']);
    fakeSubmissionDisks();
    $admin = createAdminForSubmission();
    $jenisSurat = createJenisSuratWithRequirements();
    $draft = PengajuanSurat::create([
        'user_id' => createRegisteredUserForSubmission()->id,
        'jenis_surat_id' => $jenisSurat->id,
        'data_pemohon' => [],
        'status' => 'draft',
    ]);

    $this->actingAs($admin)
        ->patch(route('admin.pengajuan.status', $draft), ['status' => 'approved'])
        ->assertSessionHasErrors('status');

    expect($draft->fresh()->status)->toBe('draft');

    $submitted = PengajuanSurat::create([
        'user_id' => createRegisteredUserForSubmission()->id,
        'jenis_surat_id' => $jenisSurat->id,
        'data_pemohon' => validApplicantDataForDuplicateSubmission(),
        'status' => 'submitted',
    ]);
    createFileForSubmission($submitted, $jenisSurat->persyaratans->first());

    $this->patch(route('admin.pengajuan.status', $submitted), ['status' => 'processing'])
        ->assertSessionHasNoErrors();
    expect($submitted->fresh()->status)->toBe('processing');
    $this->assertDatabaseCount('jobs', 1);
    $this->assertDatabaseHas('jobs', ['queue' => 'notifications']);

    $this->patch(route('admin.pengajuan.status', $submitted), ['status' => 'approved'])
        ->assertSessionHasNoErrors();
    expect($submitted->fresh()->status)->toBe('approved');
    $this->assertDatabaseCount('jobs', 2);

    $this->patch(route('admin.pengajuan.status', $submitted), [
        'status' => 'rejected',
        'catatan_admin' => 'Pengajuan sudah disetujui.',
    ])
        ->assertSessionHasErrors('status');
    expect($submitted->fresh()->status)->toBe('approved');
});

test('admin cannot approve an application with incomplete applicant data', function () {
    $admin = createAdminForSubmission();
    $jenisSurat = createJenisSuratWithRequirements();
    $pengajuan = PengajuanSurat::create([
        'user_id' => createRegisteredUserForSubmission()->id,
        'jenis_surat_id' => $jenisSurat->id,
        'data_pemohon' => [],
        'status' => 'processing',
    ]);

    $this->actingAs($admin)
        ->patch(route('admin.pengajuan.status', $pengajuan), ['status' => 'approved'])
        ->assertSessionHasErrors('data_pemohon.nama');

    expect($pengajuan->fresh()->status)->toBe('processing');
});

test('admin cannot approve an application with invalid applicant identity data', function () {
    $admin = createAdminForSubmission();
    $jenisSurat = createJenisSuratWithRequirements();
    $dataPemohon = validApplicantDataForDuplicateSubmission();
    $dataPemohon['nik'] = '123';
    $pengajuan = PengajuanSurat::create([
        'user_id' => createRegisteredUserForSubmission()->id,
        'jenis_surat_id' => $jenisSurat->id,
        'data_pemohon' => $dataPemohon,
        'status' => 'processing',
    ]);

    Event::fake([PengajuanStatusChanged::class]);

    $this->actingAs($admin)
        ->patch(route('admin.pengajuan.status', $pengajuan), ['status' => 'approved'])
        ->assertSessionHasErrors('data_pemohon.nik');

    expect($pengajuan->fresh()->status)->toBe('processing');
    Event::assertNotDispatched(PengajuanStatusChanged::class);
});

test('admin cannot approve applicant data that changes after request validation', function () {
    fakeSubmissionDisks();
    $admin = createAdminForSubmission();
    $jenisSurat = createJenisSuratWithRequirements();
    $dataPemohon = validApplicantDataForDuplicateSubmission();
    $pengajuan = PengajuanSurat::create([
        'user_id' => createRegisteredUserForSubmission()->id,
        'jenis_surat_id' => $jenisSurat->id,
        'data_pemohon' => $dataPemohon,
        'status' => 'processing',
    ]);
    createFileForSubmission($pengajuan, $jenisSurat->persyaratans->first());
    $changedData = $dataPemohon;
    $changedData['nik'] = '123';

    Route::bind('pengajuan', function ($value) use ($pengajuan, $changedData) {
        $boundPengajuan = PengajuanSurat::query()->findOrFail($value);
        $pengajuan->update(['data_pemohon' => $changedData]);

        return $boundPengajuan;
    });
    Event::fake([PengajuanStatusChanged::class]);

    $this->actingAs($admin)
        ->patch(route('admin.pengajuan.status', $pengajuan), ['status' => 'approved'])
        ->assertSessionHasErrors('data_pemohon.nik');

    expect($pengajuan->fresh()->status)->toBe('processing');
    Event::assertNotDispatched(PengajuanStatusChanged::class);
});

test('admin cannot apply a status transition using stale application state', function () {
    $admin = createAdminForSubmission();
    $jenisSurat = createJenisSuratWithRequirements();
    $pengajuan = PengajuanSurat::create([
        'user_id' => createRegisteredUserForSubmission()->id,
        'jenis_surat_id' => $jenisSurat->id,
        'data_pemohon' => validApplicantDataForDuplicateSubmission(),
        'status' => 'submitted',
    ]);

    Route::bind('pengajuan', function ($value) use ($pengajuan) {
        $boundPengajuan = PengajuanSurat::query()->findOrFail($value);
        $pengajuan->update(['status' => 'processing']);

        return $boundPengajuan;
    });
    Event::fake([PengajuanStatusChanged::class]);

    $this->actingAs($admin)
        ->patch(route('admin.pengajuan.status', $pengajuan), ['status' => 'processing'])
        ->assertSessionHasErrors('status');

    expect($pengajuan->fresh()->status)->toBe('processing');
    Event::assertNotDispatched(PengajuanStatusChanged::class);
});

test('admin must provide a reason when rejecting an application', function () {
    $admin = createAdminForSubmission();
    $jenisSurat = createJenisSuratWithRequirements();
    $pengajuan = PengajuanSurat::create([
        'user_id' => createRegisteredUserForSubmission()->id,
        'jenis_surat_id' => $jenisSurat->id,
        'data_pemohon' => validApplicantDataForDuplicateSubmission(),
        'status' => 'processing',
    ]);

    $this->actingAs($admin)
        ->patch(route('admin.pengajuan.status', $pengajuan), ['status' => 'rejected'])
        ->assertSessionHasErrors('catatan_admin');

    expect($pengajuan->fresh()->status)->toBe('processing');
});

test('admin rejection saves the required reason', function () {
    $admin = createAdminForSubmission();
    $jenisSurat = createJenisSuratWithRequirements();
    $pengajuan = PengajuanSurat::create([
        'user_id' => createRegisteredUserForSubmission()->id,
        'jenis_surat_id' => $jenisSurat->id,
        'data_pemohon' => validApplicantDataForDuplicateSubmission(),
        'status' => 'processing',
    ]);

    $this->actingAs($admin)
        ->patch(route('admin.pengajuan.status', $pengajuan), [
            'status' => 'rejected',
            'catatan_admin' => 'Mohon lengkapi dokumen pendukung.',
        ])
        ->assertSessionHasNoErrors();

    expect($pengajuan->fresh()->status)->toBe('rejected');
    expect($pengajuan->fresh()->catatan_admin)->toBe('Mohon lengkapi dokumen pendukung.');
});

test('admin status audit preserves the previous rejection note', function () {
    $admin = createAdminForSubmission();
    $jenisSurat = createJenisSuratWithRequirements();
    $pengajuan = PengajuanSurat::create([
        'user_id' => createRegisteredUserForSubmission()->id,
        'jenis_surat_id' => $jenisSurat->id,
        'data_pemohon' => validApplicantDataForDuplicateSubmission(),
        'status' => 'processing',
        'catatan_admin' => 'Catatan sebelumnya',
    ]);

    Event::fake([PengajuanStatusChanged::class]);

    $this->actingAs($admin)
        ->patch(route('admin.pengajuan.status', $pengajuan), [
            'status' => 'rejected',
            'catatan_admin' => 'Alasan penolakan baru',
        ])
        ->assertSessionHasNoErrors();

    $log = PengajuanLog::query()
        ->where('pengajuan_surat_id', $pengajuan->id)
        ->sole();

    expect($log->old_data['catatan_admin_present'])->toBeTrue()
        ->and($log->new_data['catatan_admin_present'])->toBeTrue()
        ->and(json_encode([$log->old_data, $log->new_data]))
        ->not->toContain('Catatan sebelumnya')
        ->not->toContain('Alasan penolakan baru');
    Event::assertNotDispatched(PengajuanStatusChanged::class);
});

test('owner can download their submission file without exposing its storage path', function () {
    fakeSubmissionDisks();
    $owner = createRegisteredUserForSubmission();
    $jenisSurat = createJenisSuratWithRequirements();
    $pengajuan = PengajuanSurat::create([
        'user_id' => $owner->id,
        'jenis_surat_id' => $jenisSurat->id,
        'data_pemohon' => [],
        'status' => 'draft',
    ]);
    $berkas = createFileForSubmission($pengajuan, $jenisSurat->persyaratans->first());

    $this->actingAs($owner)
        ->get(route('pengajuan.berkas', [$pengajuan, $berkas]))
        ->assertDownload('fotokopi-ktp.pdf');

    expect($berkas->toArray())->not->toHaveKey('path');
});

test('admin can download an applicant submission file', function () {
    fakeSubmissionDisks();
    $admin = createAdminForSubmission();
    $jenisSurat = createJenisSuratWithRequirements();
    $pengajuan = PengajuanSurat::create([
        'user_id' => createRegisteredUserForSubmission()->id,
        'jenis_surat_id' => $jenisSurat->id,
        'data_pemohon' => [],
        'status' => 'submitted',
    ]);
    $berkas = createFileForSubmission($pengajuan, $jenisSurat->persyaratans->first());

    $this->actingAs($admin)
        ->get(route('pengajuan.berkas', [$pengajuan, $berkas]))
        ->assertDownload('fotokopi-ktp.pdf');
});

test('another applicant cannot download a submission file', function () {
    fakeSubmissionDisks();
    $owner = createRegisteredUserForSubmission();
    $otherUser = createRegisteredUserForSubmission();
    $jenisSurat = createJenisSuratWithRequirements();
    $pengajuan = PengajuanSurat::create([
        'user_id' => $owner->id,
        'jenis_surat_id' => $jenisSurat->id,
        'data_pemohon' => [],
        'status' => 'draft',
    ]);
    $berkas = createFileForSubmission($pengajuan, $jenisSurat->persyaratans->first());

    $this->actingAs($otherUser)
        ->get(route('pengajuan.berkas', [$pengajuan, $berkas]))
        ->assertForbidden();
});

test('a submission cannot download another submission file', function () {
    fakeSubmissionDisks();
    $owner = createRegisteredUserForSubmission();
    $jenisSurat = createJenisSuratWithRequirements();
    $pengajuan = PengajuanSurat::create([
        'user_id' => $owner->id,
        'jenis_surat_id' => $jenisSurat->id,
        'data_pemohon' => [],
        'status' => 'draft',
    ]);
    $berkas = createFileForSubmission($pengajuan, $jenisSurat->persyaratans->first());
    $otherPengajuan = PengajuanSurat::create([
        'user_id' => $owner->id,
        'jenis_surat_id' => $jenisSurat->id,
        'data_pemohon' => [],
        'status' => 'draft',
    ]);

    $this->actingAs($owner)
        ->get(route('pengajuan.berkas', [$otherPengajuan, $berkas]))
        ->assertNotFound();
});

test('replacing a submission file removes the old private copy and stores the replacement privately', function () {
    fakeSubmissionDisks();
    $owner = createRegisteredUserForSubmission();
    $jenisSurat = createJenisSuratWithRequirements();
    $persyaratan = $jenisSurat->persyaratans->first();
    $pengajuan = PengajuanSurat::create([
        'user_id' => $owner->id,
        'jenis_surat_id' => $jenisSurat->id,
        'data_pemohon' => [],
        'status' => 'draft',
    ]);
    $oldBerkas = createFileForSubmission($pengajuan, $persyaratan);

    $this->actingAs($owner)
        ->post(route('pengajuan.update', $pengajuan), [
            'berkas' => [
                $persyaratan->id => UploadedFile::fake()->create('ktp-terbaru.pdf', 20, 'application/pdf'),
            ],
        ])
        ->assertRedirect();

    $newBerkas = $pengajuan->fresh()->berkas()->sole();

    Storage::disk('private')->assertMissing($oldBerkas->path);
    Storage::disk('private')->assertExists($newBerkas->path);
    Storage::disk('public')->assertMissing($newBerkas->path);
});

test('failed file replacement preserves the existing private file and database record', function () {
    fakeSubmissionDisks();
    $owner = createRegisteredUserForSubmission();
    $jenisSurat = createJenisSuratWithRequirements();
    $persyaratan = $jenisSurat->persyaratans->first();
    $pengajuan = PengajuanSurat::create([
        'user_id' => $owner->id,
        'jenis_surat_id' => $jenisSurat->id,
        'data_pemohon' => [],
        'status' => 'draft',
    ]);
    $oldBerkas = createFileForSubmission($pengajuan, $persyaratan);

    Event::listen('eloquent.updating: '.BerkasPengajuan::class, function (BerkasPengajuan $berkas): void {
        if ($berkas->nama_asli === 'ktp-terbaru.pdf') {
            throw new RuntimeException('Simulated metadata write failure.');
        }
    });

    $this->actingAs($owner)
        ->post(route('pengajuan.update', $pengajuan), [
            'berkas' => [
                $persyaratan->id => UploadedFile::fake()->create('ktp-terbaru.pdf', 20, 'application/pdf'),
            ],
        ])
        ->assertServerError();

    expect($pengajuan->fresh()->berkas()->sole()->path)->toBe($oldBerkas->path);
    Storage::disk('private')->assertExists($oldBerkas->path);
    expect(Storage::disk('private')->allFiles("pengajuan/{$pengajuan->uuid}"))->toHaveCount(1);
});

test('legacy submission files are copied to private storage before their public copies are removed', function () {
    fakeSubmissionDisks();
    $path = 'pengajuan/legacy/fotokopi-ktp.pdf';
    Storage::disk('public')->put($path, 'legacy file contents');

    $this->artisan('pengajuan:migrate-public-files')
        ->assertSuccessful();

    Storage::disk('private')->assertExists($path);
    Storage::disk('public')->assertMissing($path);
    expect(Storage::disk('private')->get($path))->toBe('legacy file contents');
});

test('legacy migration preserves conflicting files instead of deleting the public original', function () {
    fakeSubmissionDisks();
    $path = 'pengajuan/legacy/fotokopi-ktp.pdf';
    Storage::disk('public')->put($path, 'public original');
    Storage::disk('private')->put($path, 'different private file');

    $this->artisan('pengajuan:migrate-public-files')
        ->assertFailed();

    expect(Storage::disk('public')->get($path))->toBe('public original');
    expect(Storage::disk('private')->get($path))->toBe('different private file');
});
