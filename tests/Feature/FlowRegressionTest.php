<?php

use App\Models\JenisForm;
use App\Models\JenisSurat;
use App\Models\PengajuanSurat;
use App\Models\User;
use Spatie\Permission\Models\Role;

function createAdminForFlowRegression(): User
{
    $admin = User::factory()->create();
    $admin->assignRole(Role::findOrCreate('admin', 'web'));

    return $admin;
}

function createJenisSuratForFlowRegression(): JenisSurat
{
    return JenisSurat::create([
        'name' => 'Surat Keterangan',
        'form_id' => JenisForm::create(['name' => 'Surat Keterangan'])->id,
    ]);
}

function completeApplicantDataForFlowRegression(): array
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

test('administrator can update a user by uuid while keeping existing unique values', function () {
    $admin = createAdminForFlowRegression();
    $user = User::factory()->create();
    Role::findOrCreate('warga', 'web');

    $this->actingAs($admin)
        ->put("/users/{$user->uuid}", [
            'name' => 'Nama hasil perubahan',
            'email' => $user->email,
            'password' => '',
            'role' => 'warga',
            'nik' => $user->nik,
            'nokk' => $user->nokk,
            'alamat' => $user->alamat,
            'jenis_kelamin' => $user->jenis_kelamin,
            'tempat_lahir' => $user->tempat_lahir,
            'tanggal_lahir' => $user->tanggal_lahir,
            'agama' => $user->agama,
            'pekerjaan' => $user->pekerjaan,
        ])
        ->assertSessionHasNoErrors()
        ->assertRedirect(route('users.index'));

    expect($user->fresh()->name)->toBe('Nama hasil perubahan');
    expect($user->fresh()->roles->pluck('name')->all())->toBe(['warga']);
});

test('administrator dashboard contains current application metrics and activity', function () {
    $admin = createAdminForFlowRegression();
    $resident = User::factory()->create();
    $jenisSurat = createJenisSuratForFlowRegression();

    foreach (['submitted', 'processing', 'approved', 'rejected', 'draft'] as $status) {
        PengajuanSurat::create([
            'user_id' => $resident->id,
            'jenis_surat_id' => $jenisSurat->id,
            'data_pemohon' => ['nama' => $resident->name],
            'status' => $status,
        ]);
    }

    $this->actingAs($admin)
        ->get(route('dashboard'))
        ->assertOk()
        ->assertInertia(fn ($page) => $page
            ->component('Dashboard')
            ->where('total_pengajuan', 4)
            ->where('menunggu_diproses', 1)
            ->where('sedang_diproses', 1)
            ->where('perlu_revisi', 0)
            ->where('disetujui', 1)
            ->where('ditolak', 1)
            ->where('selesai', 2)
            ->has('recent_activity', 4)
            ->where('recent_activity.0.user_name', $resident->name)
            ->where('recent_activity', fn ($items) => collect($items)->doesntContain('status', 'draft'))
            ->missing('auth.user.nik')
            ->missing('auth.user.nokk')
            ->missing('auth.user.alamat')
        );
});

test('retrieving an application preserves its persisted state and relationships', function () {
    $resident = User::factory()->create();
    $jenisSurat = createJenisSuratForFlowRegression();
    $pengajuan = PengajuanSurat::create([
        'user_id' => $resident->id,
        'jenis_surat_id' => $jenisSurat->id,
        'data_pemohon' => completeApplicantDataForFlowRegression(),
        'status' => 'submitted',
    ]);

    $retrieved = PengajuanSurat::query()
        ->with('jenisSurat')
        ->findOrFail($pengajuan->id);

    expect($retrieved->id)->toBe($pengajuan->id)
        ->and($retrieved->status)->toBe('submitted')
        ->and($retrieved->jenisSurat?->id)->toBe($jenisSurat->id);
});

test('resident cannot open the administrator dashboard', function () {
    $resident = User::factory()->create();

    $this->actingAs($resident)
        ->get(route('dashboard'))
        ->assertForbidden();
});

test('administrator queue contains only submitted and processing applications', function () {
    $admin = createAdminForFlowRegression();
    $resident = User::factory()->create();
    $jenisSurat = createJenisSuratForFlowRegression();
    $submitted = PengajuanSurat::create([
        'user_id' => $resident->id,
        'jenis_surat_id' => $jenisSurat->id,
        'data_pemohon' => [],
        'status' => 'submitted',
    ]);
    PengajuanSurat::create([
        'user_id' => $resident->id,
        'jenis_surat_id' => $jenisSurat->id,
        'data_pemohon' => [],
        'status' => 'draft',
    ]);
    PengajuanSurat::create([
        'user_id' => $resident->id,
        'jenis_surat_id' => $jenisSurat->id,
        'data_pemohon' => [],
        'status' => 'approved',
    ]);

    $this->actingAs($admin)
        ->get(route('admin.pengajuan.index'))
        ->assertOk()
        ->assertInertia(fn ($page) => $page
            ->component('Pengajuan/AdminIndex')
            ->has('pengajuans.data', 1)
            ->where('pengajuans.data.0.id', $submitted->id)
        );
});

test('registered residents are redirected to their application history', function () {
    $email = 'warga-baru@example.test';
    $nik = '1471010101900010';

    $this->post(route('register'), [
        'name' => 'Warga Baru',
        'nik' => $nik,
        'nokk' => '1471010101900010',
        'email' => $email,
        'password' => 'password',
        'password_confirmation' => 'password',
    ])
        ->assertRedirect(route('pengajuan.riwayat'));

    $this->assertAuthenticated();
    $resident = User::query()->where('email', $email)->sole();

    expect($resident->nik)->toBe($nik);
    expect($resident->nokk)->toBe('1471010101900010');
    expect($resident->alamat)->toBeNull();
    expect($resident->jenis_kelamin)->toBeNull();
    expect($resident->tempat_lahir)->toBeNull();
    expect($resident->tanggal_lahir)->toBeNull();
    expect($resident->agama)->toBeNull();
    expect($resident->pekerjaan)->toBeNull();
});

test('registration preserves the requested application page', function () {
    $jenisSurat = createJenisSuratForFlowRegression();

    $this->get(route('pengajuan.create', $jenisSurat))
        ->assertRedirect(route('login'));

    $this->post(route('register'), [
        'name' => 'Warga Baru',
        'nik' => '1471010101900011',
        'nokk' => '1471010101900011',
        'email' => 'warga-baru@example.test',
        'password' => 'password',
        'password_confirmation' => 'password',
    ])->assertRedirect(route('pengajuan.create', $jenisSurat));

    $this->assertAuthenticated();
});

test('residents can register with unique nik and without email', function () {
    foreach ([['first', '1471010101900012'], ['second', '1471010101900013']] as [$name, $nik]) {
        $this->post(route('register'), [
            'name' => $name,
            'nik' => $nik,
            'nokk' => '1471010101900012',
            'email' => '',
            'password' => 'password',
            'password_confirmation' => 'password',
        ])->assertRedirect(route('pengajuan.riwayat'));

        auth()->logout();
    }

    $this->assertDatabaseCount('users', 2);
    expect(User::query()->whereNull('email')->count())->toBe(2);
    expect(User::query()->whereNotNull('nokk')->count())->toBe(2);
});

test('administrator can update users whose account biodata is not yet provided', function () {
    $admin = createAdminForFlowRegression();
    $user = User::factory()->create([
        'nik' => null,
        'nokk' => null,
        'alamat' => null,
        'jenis_kelamin' => null,
        'tempat_lahir' => null,
        'tanggal_lahir' => null,
        'agama' => null,
        'pekerjaan' => null,
    ]);
    Role::findOrCreate('warga', 'web');

    $this->actingAs($admin)
        ->put("/users/{$user->uuid}", [
            'name' => $user->name,
            'email' => $user->email,
            'password' => '',
            'role' => 'warga',
            'nik' => '',
            'nokk' => '',
            'alamat' => '',
            'jenis_kelamin' => '',
            'tempat_lahir' => '',
            'tanggal_lahir' => '',
            'agama' => '',
            'pekerjaan' => '',
        ])
        ->assertSessionHasNoErrors()
        ->assertRedirect(route('users.index'));

    $this->assertDatabaseHas('users', [
        'id' => $user->id,
        'nik' => null,
        'nokk' => null,
        'alamat' => null,
        'jenis_kelamin' => null,
        'tempat_lahir' => null,
        'tanggal_lahir' => null,
        'agama' => null,
        'pekerjaan' => null,
    ]);
});

test('application form does not prefill unverified account biodata', function () {
    $resident = User::factory()->create();
    $jenisSurat = createJenisSuratForFlowRegression();

    $this->actingAs($resident)
        ->get(route('pengajuan.create', $jenisSurat))
        ->assertOk()
        ->assertInertia(fn ($page) => $page
            ->component('Pengajuan/Create')
            ->missing('biodataPemohon')
        );
});

test('nullable biodata migration refuses rollback when a user has incomplete biodata', function () {
    User::factory()->create([
        'nik' => '1234567890123456',
        'nokk' => '6543210987654321',
        'alamat' => null,
        'jenis_kelamin' => 'L',
        'tempat_lahir' => 'Kota',
        'tanggal_lahir' => '1990-01-01',
        'agama' => 'Islam',
        'pekerjaan' => 'Warga',
    ]);

    $migration = require database_path('migrations/2026_12_06_055255_allow_resident_identity_to_be_collected_on_submission.php');

    expect(fn () => $migration->down())
        ->toThrow(RuntimeException::class, 'Cannot roll back nullable resident biodata while users have incomplete biodata.');
});

test('resident login redirects to application history', function () {
    $resident = User::factory()->create([
        'email' => 'resident@example.test',
        'nik' => '1471010101900031',
        'password' => bcrypt('password'),
    ]);

    $this->post(route('login'), [
        'identifier' => $resident->nik,
        'password' => 'password',
    ])
        ->assertRedirect(route('pengajuan.riwayat'));

    $this->assertAuthenticatedAs($resident);
});

test('resident login preserves the requested application page', function () {
    $resident = User::factory()->create([
        'email' => 'resident@example.test',
        'nik' => '1471010101900032',
        'password' => bcrypt('password'),
    ]);
    $jenisSurat = createJenisSuratForFlowRegression();

    $this->get(route('pengajuan.create', $jenisSurat))
        ->assertRedirect(route('login'));

    $this->post(route('login'), [
        'identifier' => $resident->nik,
        'password' => 'password',
    ])->assertRedirect(route('pengajuan.create', $jenisSurat));

    $this->assertAuthenticatedAs($resident);
});

test('administrator cannot delete a user with an application archive', function () {
    $admin = createAdminForFlowRegression();
    $resident = User::factory()->create();
    $pengajuan = PengajuanSurat::create([
        'user_id' => $resident->id,
        'jenis_surat_id' => createJenisSuratForFlowRegression()->id,
        'data_pemohon' => [],
        'status' => 'approved',
    ]);

    $this->actingAs($admin)
        ->delete(route('users.destroy', $resident->uuid))
        ->assertSessionHasErrors('user')
        ->assertRedirect();

    $this->assertAuthenticatedAs($admin);
    $this->assertDatabaseHas('users', ['id' => $resident->id]);
    $this->assertDatabaseHas('pengajuan_surats', ['id' => $pengajuan->id]);
});

test('logout link endpoint ends the authenticated session', function () {
    $resident = User::factory()->create();

    $this->actingAs($resident)
        ->post(route('logout'))
        ->assertRedirect('/');

    $this->assertGuest();
});
