<?php

use App\Mail\PengajuanStatusMail;
use App\Models\BerkasPengajuan;
use App\Models\JenisForm;
use App\Models\JenisSurat;
use App\Models\Notification;
use App\Models\PengajuanSurat;
use App\Models\Persyaratan;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Queue\SerializesModels;
use Illuminate\Support\Facades\Mail;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Facades\URL;
use Spatie\Permission\Models\Role;

uses(RefreshDatabase::class);

function makeAdminAccount(): User
{
    $admin = User::factory()->create();
    $admin->assignRole(Role::findOrCreate('admin', 'web'));

    return $admin;
}

function makeResidentAccount(array $attributes = []): User
{
    $resident = User::factory()->create($attributes);
    $resident->assignRole(Role::findOrCreate('warga', 'web'));

    return $resident;
}

function makeLetterType(string $name = 'Surat Keterangan Domisili'): JenisSurat
{
    $form = JenisForm::create(['name' => $name]);
    $letterType = JenisSurat::create([
        'name' => $name,
        'form_id' => $form->id,
    ]);
    $requirement = Persyaratan::create(['name' => "KTP {$name}"]);
    $letterType->persyaratans()->attach($requirement);

    return $letterType->load('persyaratans');
}

function sampleCompleteApplicantPayload(): array
{
    return [
        'nama' => 'Budi Santoso',
        'nik' => '1234567890123456',
        'nokk' => '6543210987654321',
        'alamat' => 'Jl. Melati No. 10',
        'jenis_kelamin' => 'L',
        'tempat_lahir' => 'Pekanbaru',
        'tanggal_lahir' => '1992-05-15',
        'agama' => 'Islam',
        'pekerjaan' => 'Wiraswasta',
        'tujuan_surat' => 'Keperluan administrasi bank',
    ];
}

function attachRequiredFiles(PengajuanSurat $application): void
{
    Storage::fake('private');
    $application->loadMissing('jenisSurat.persyaratans');

    foreach ($application->jenisSurat->persyaratans as $requirement) {
        $path = "pengajuan/{$application->uuid}/req-{$requirement->id}.pdf";
        Storage::disk('private')->put($path, 'sample pdf content');
        BerkasPengajuan::create([
            'pengajuan_surat_id' => $application->id,
            'persyaratan_id' => $requirement->id,
            'path' => $path,
            'nama_asli' => "req-{$requirement->id}.pdf",
            'mime_type' => 'application/pdf',
            'ukuran' => 18,
        ]);
    }
}

test('user receives in-app notifications and can mark own notification as read', function () {
    $owner = makeResidentAccount();
    $otherUser = makeResidentAccount();
    $letterType = makeLetterType();
    $application = PengajuanSurat::create([
        'user_id' => $owner->id,
        'jenis_surat_id' => $letterType->id,
        'data_pemohon' => sampleCompleteApplicantPayload(),
        'status' => 'submitted',
    ]);

    $notification = Notification::create([
        'user_id' => $owner->id,
        'type' => 'pengajuan_submitted',
        'title' => 'Pengajuan Dikirim',
        'message' => 'Pengajuan Anda telah dikirim.',
        'notifiable_type' => PengajuanSurat::class,
        'notifiable_id' => $application->id,
        'data' => ['pengajuan_id' => $application->id],
    ]);

    expect($owner->unread_notifications_count)->toBe(1)
        ->and($owner->notifications()->count())->toBe(1);

    $this->actingAs($otherUser)
        ->post(route('notifications.mark-read', $notification))
        ->assertForbidden();

    $this->actingAs($owner)
        ->post(route('notifications.mark-read', $notification))
        ->assertRedirect();

    expect($notification->fresh()->read_at)->not->toBeNull()
        ->and($owner->fresh()->unread_notifications_count)->toBe(0);
});

test('submitting different letter types starting with Surat generates unique letter numbers without collision', function () {
    $admin = makeAdminAccount();
    $resident = makeResidentAccount();
    $domicileType = makeLetterType('Surat Keterangan Domisili');
    $businessType = makeLetterType('Surat Keterangan Usaha');

    $firstDraft = PengajuanSurat::create([
        'user_id' => $resident->id,
        'jenis_surat_id' => $domicileType->id,
        'data_pemohon' => sampleCompleteApplicantPayload(),
        'status' => 'draft',
    ]);
    attachRequiredFiles($firstDraft);

    $secondDraft = PengajuanSurat::create([
        'user_id' => $resident->id,
        'jenis_surat_id' => $businessType->id,
        'data_pemohon' => sampleCompleteApplicantPayload(),
        'status' => 'draft',
    ]);
    attachRequiredFiles($secondDraft);

    $this->actingAs($resident)
        ->post(route('pengajuan.submit', $firstDraft), [
            'data_pemohon' => sampleCompleteApplicantPayload(),
        ])
        ->assertRedirect(route('pengajuan.riwayat'));

    $this->actingAs($resident)
        ->post(route('pengajuan.submit', $secondDraft), [
            'data_pemohon' => sampleCompleteApplicantPayload(),
        ])
        ->assertRedirect(route('pengajuan.riwayat'));

    $firstNumber = $firstDraft->fresh()->nomor_surat;
    $secondNumber = $secondDraft->fresh()->nomor_surat;

    expect($firstNumber)->not->toBeNull()
        ->and($secondNumber)->not->toBeNull()
        ->and($firstNumber)->not->toBe($secondNumber);

    expect($admin->fresh()->unread_notifications_count)->toBe(2);
});

test('status email mailable renders immutable snapshot and respects default queue connection', function () {
    Mail::fake();

    expect(file_exists(app_path('Listeners/SendStatusNotification.php')))->toBeFalse()
        ->and(class_uses_recursive(PengajuanStatusMail::class))->not->toContain(SerializesModels::class);

    $resident = makeResidentAccount();
    $letterType = makeLetterType('Surat Keterangan Domisili');
    $application = PengajuanSurat::create([
        'user_id' => $resident->id,
        'jenis_surat_id' => $letterType->id,
        'data_pemohon' => sampleCompleteApplicantPayload(),
        'status' => 'approved',
        'nomor_surat' => 'SKD-1/2026/001',
    ]);

    config(['queue.default' => 'sync']);
    $syncMail = new PengajuanStatusMail(
        recipientName: $resident->name,
        applicationId: $application->id,
        jenisSuratName: $letterType->name,
        nomorSurat: $application->nomor_surat,
        adminNote: 'Sudah lengkap.',
        oldStatus: 'processing',
        newStatus: 'approved',
    );

    expect($syncMail->connection)->toBeNull()
        ->and($syncMail->queue)->toBeNull();

    config(['queue.default' => 'database']);
    $databaseMail = new PengajuanStatusMail(
        recipientName: $resident->name,
        applicationId: $application->id,
        jenisSuratName: $letterType->name,
        nomorSurat: $application->nomor_surat,
        adminNote: 'Sudah lengkap.',
        oldStatus: 'processing',
        newStatus: 'approved',
    );

    Mail::to($resident->email)->queue($databaseMail);

    // Mutating the record after constructing the mailable must not change rendered snapshot data.
    $application->update(['nomor_surat' => 'SKD-1/2026/999', 'status' => 'rejected']);

    expect($resident->fresh()->unread_notifications_count)->toBe(0);

    Mail::assertQueued(PengajuanStatusMail::class, function (PengajuanStatusMail $mailable) use ($resident): bool {
        $rendered = $mailable->render();

        return $mailable->hasTo($resident->email)
            && $mailable->connection === 'database'
            && $mailable->queue === 'notifications'
            && str_contains($rendered, 'Surat Keterangan Domisili')
            && str_contains($rendered, 'SKD-1/2026/001')
            && ! str_contains($rendered, 'SKD-1/2026/999');
    });
});

test('registered resident automatically receives warga role', function () {
    $this->post(route('register'), [
        'name' => 'Warga Terdaftar',
        'nik' => '1471010101900099',
        'nokk' => '1471010101900099',
        'email' => 'warga.terdaftar@example.test',
        'password' => 'password123',
        'password_confirmation' => 'password123',
    ])->assertRedirect(route('pengajuan.riwayat'));

    $user = User::where('email', 'warga.terdaftar@example.test')->firstOrFail();

    expect($user->hasRole('warga'))->toBeTrue()
        ->and($user->nik)->toBe('1471010101900099')
        ->and($user->nokk)->toBe('1471010101900099');
});

test('resident without email can update profile name and confirm password', function () {
    $resident = makeResidentAccount([
        'email' => null,
        'nik' => '1471010101900088',
    ]);

    $this->actingAs($resident)
        ->patch(route('profile.update'), [
            'name' => 'Nama Warga Diperbarui',
            'email' => '',
        ])
        ->assertSessionHasNoErrors()
        ->assertRedirect(route('profile.edit'));

    expect($resident->fresh()->name)->toBe('Nama Warga Diperbarui')
        ->and($resident->fresh()->email)->toBeNull();

    $this->actingAs($resident)
        ->post(route('password.confirm'), [
            'password' => 'password',
        ])
        ->assertSessionHasNoErrors()
        ->assertRedirect();
});

test('legacy resident without nik cannot clear email on profile update', function () {
    $legacyResident = makeResidentAccount([
        'email' => 'legacy-warga@example.test',
        'nik' => null,
    ]);

    $this->actingAs($legacyResident)
        ->from(route('profile.edit'))
        ->patch(route('profile.update'), [
            'name' => 'Warga Lama',
            'email' => '',
        ])
        ->assertSessionHasErrors('email');

    expect($legacyResident->fresh()->email)->toBe('legacy-warga@example.test');
});

test('confirm password validates non string input and email verification guards null email users', function () {
    $resident = makeResidentAccount([
        'email' => null,
        'email_verified_at' => null,
        'nik' => '1471010101900078',
    ]);

    $this->actingAs($resident)
        ->from(route('password.confirm'))
        ->post(route('password.confirm'), [
            'password' => ['not-a-string'],
        ])
        ->assertSessionHasErrors('password');

    $this->actingAs($resident)
        ->post(route('verification.send'))
        ->assertRedirect();

    $signedUrl = URL::signedRoute('verification.verify', [
        'id' => $resident->id,
        'hash' => sha1(''),
    ]);

    $this->actingAs($resident)
        ->get($signedUrl)
        ->assertForbidden();

    expect($resident->fresh()->email_verified_at)->toBeNull();
});

test('admin user crud enforces nik or email requirement for residents', function () {
    $admin = makeAdminAccount();
    Role::findOrCreate('warga', 'web');

    $this->actingAs($admin)
        ->post(route('users.store'), [
            'name' => 'Warga Tanpa Email',
            'email' => '',
            'password' => 'Password!123',
            'role' => 'warga',
            'nik' => '1471010101900061',
            'nokk' => '1471010101900062',
            'alamat' => 'Jl. Melati',
            'jenis_kelamin' => 'L',
            'tempat_lahir' => 'Pekanbaru',
            'tanggal_lahir' => '1990-01-01',
            'agama' => 'Islam',
            'pekerjaan' => 'Wiraswasta',
        ])
        ->assertSessionHasNoErrors()
        ->assertRedirect(route('users.index'));

    $createdResident = User::where('nik', '1471010101900061')->firstOrFail();
    expect($createdResident->email)->toBeNull();

    $this->actingAs($admin)
        ->put(route('users.update', $createdResident->uuid), [
            'name' => 'Warga Kosong Identitas',
            'email' => '',
            'nik' => '',
            'role' => 'warga',
        ])
        ->assertSessionHasErrors('nik');

    $this->actingAs($admin)
        ->put(route('users.update', $createdResident->uuid), [
            'name' => 'Warga Tetap Punya NIK',
            'email' => '',
            'role' => 'warga',
        ])
        ->assertSessionHasNoErrors()
        ->assertRedirect(route('users.index'));

    expect($createdResident->fresh()->nik)->toBe('1471010101900061')
        ->and($createdResident->fresh()->name)->toBe('Warga Tetap Punya NIK');
});

test('nullable email migration refuses rollback while users have null email', function () {
    makeResidentAccount([
        'email' => null,
        'nik' => '1471010101900077',
    ]);

    $migration = require database_path('migrations/2026_12_26_020000_make_users_email_nullable_for_nik_login.php');

    expect(fn () => $migration->down())
        ->toThrow(RuntimeException::class, 'Cannot roll back nullable user email while users have no email address.');
});

test('user edit page loads roles and creating user requires password while admin cannot self-delete', function () {
    $admin = makeAdminAccount();
    $resident = makeResidentAccount();

    $this->actingAs($admin)
        ->get(route('users.edit', $resident->uuid))
        ->assertOk()
        ->assertInertia(fn ($page) => $page
            ->component('Users/Edit')
            ->has('user.roles', 1)
            ->where('user.roles.0.name', 'warga')
        );

    $this->actingAs($admin)
        ->post(route('users.store'), [
            'name' => 'Tanpa Password',
            'email' => 'nopass@example.test',
            'password' => '',
            'role' => 'warga',
            'nik' => '1234567890123457',
            'nokk' => '6543210987654322',
            'alamat' => 'Jl. Kenanga',
            'jenis_kelamin' => 'L',
            'tempat_lahir' => 'Pekanbaru',
            'tanggal_lahir' => '1990-01-01',
            'agama' => 'Islam',
            'pekerjaan' => 'Pegawai',
        ])
        ->assertSessionHasErrors('password');

    $this->actingAs($admin)
        ->delete(route('users.destroy', $admin->uuid))
        ->assertForbidden();

    $this->assertDatabaseHas('users', ['id' => $admin->id]);
});

test('protected core roles and referenced master data cannot be deleted with 500 error', function () {
    $admin = makeAdminAccount();
    $resident = makeResidentAccount();
    $adminRole = Role::findByName('admin', 'web');
    $letterType = makeLetterType('Surat Keterangan Domisili');
    $requirement = $letterType->persyaratans->firstOrFail();

    $application = PengajuanSurat::create([
        'user_id' => $resident->id,
        'jenis_surat_id' => $letterType->id,
        'data_pemohon' => sampleCompleteApplicantPayload(),
        'status' => 'submitted',
    ]);
    attachRequiredFiles($application);

    $this->actingAs($admin)
        ->delete(route('roles.destroy', $adminRole))
        ->assertRedirect()
        ->assertSessionHasErrors('role');

    $this->actingAs($admin)
        ->delete(route('jenis-surats.destroy', $letterType))
        ->assertRedirect()
        ->assertSessionHasErrors('jenis_surat');

    $this->actingAs($admin)
        ->delete(route('jenis-forms.destroy', $letterType->form_id))
        ->assertRedirect()
        ->assertSessionHasErrors('jenis_form');

    $this->actingAs($admin)
        ->delete(route('persyaratan.destroy', $requirement))
        ->assertRedirect()
        ->assertSessionHasErrors('persyaratan');

    $this->assertDatabaseHas('roles', ['id' => $adminRole->id]);
    $this->assertDatabaseHas('jenis_surats', ['id' => $letterType->id]);
    $this->assertDatabaseHas('jenis_forms', ['id' => $letterType->form_id]);
    $this->assertDatabaseHas('persyaratans', ['id' => $requirement->id]);
});

test('profile update ignores password field and requires dedicated password endpoint', function () {
    $resident = makeResidentAccount();
    $originalHash = $resident->password;

    $this->actingAs($resident)
        ->patch(route('profile.update'), [
            'name' => 'Nama Baru',
            'email' => $resident->email,
            'password' => 'hacked-password',
            'password_confirmation' => 'hacked-password',
        ])
        ->assertRedirect(route('profile.edit'));

    expect($resident->fresh()->password)->toBe($originalHash);
});

test('admin queue supports optional status filter and search while defaulting to active queue', function () {
    $admin = makeAdminAccount();
    $resident = makeResidentAccount(['name' => 'Siti Aminah']);
    $letterType = makeLetterType('Surat Keterangan Domisili');

    $submitted = PengajuanSurat::create([
        'user_id' => $resident->id,
        'jenis_surat_id' => $letterType->id,
        'data_pemohon' => sampleCompleteApplicantPayload(),
        'status' => 'submitted',
        'nomor_surat' => 'SKD-1/2026/001',
    ]);
    $approved = PengajuanSurat::create([
        'user_id' => $resident->id,
        'jenis_surat_id' => $letterType->id,
        'data_pemohon' => sampleCompleteApplicantPayload(),
        'status' => 'approved',
        'nomor_surat' => 'SKD-1/2026/002',
    ]);

    $this->actingAs($admin)
        ->get(route('admin.pengajuan.index', ['status' => 'approved', 'q' => 'SKD-1/2026/002']))
        ->assertOk()
        ->assertInertia(fn ($page) => $page
            ->component('Pengajuan/AdminIndex')
            ->has('pengajuans.data', 1)
            ->where('pengajuans.data.0.id', $approved->id)
            ->where('filters.status', 'approved')
            ->where('filters.q', 'SKD-1/2026/002')
        );

    $this->actingAs($admin)
        ->get(route('admin.pengajuan.index'))
        ->assertOk()
        ->assertInertia(fn ($page) => $page
            ->has('pengajuans.data', 1)
            ->where('pengajuans.data.0.id', $submitted->id)
        );
});

test('production supervisor and docker worker consume the notifications queue', function () {
    $supervisor = file_get_contents(base_path('supervisord.conf'));
    $dockerCompose = file_get_contents(base_path('docker-compose.yml'));

    expect($supervisor)->toContain('--queue=notifications,default')
        ->and($dockerCompose)->toContain('--queue=notifications,default');
});

test('core roles cannot be renamed and last admin cannot demote or self-delete via profile', function () {
    $admin = makeAdminAccount();
    $adminRole = Role::findByName('admin', 'web');
    $wargaRole = Role::findOrCreate('warga', 'web');

    $this->actingAs($admin)
        ->put(route('roles.update', $adminRole), ['name' => 'superadmin'])
        ->assertSessionHasErrors('name');

    expect($adminRole->fresh()->name)->toBe('admin');

    $this->actingAs($admin)
        ->put(route('users.update', $admin->uuid), [
            'name' => $admin->name,
            'email' => $admin->email,
            'password' => '',
            'role' => $wargaRole->name,
            'nik' => $admin->nik,
            'nokk' => $admin->nokk,
            'alamat' => $admin->alamat,
            'jenis_kelamin' => $admin->jenis_kelamin,
            'tempat_lahir' => $admin->tempat_lahir,
            'tanggal_lahir' => $admin->tanggal_lahir,
            'agama' => $admin->agama,
            'pekerjaan' => $admin->pekerjaan,
        ])
        ->assertSessionHasErrors('role');

    expect($admin->fresh()->hasRole('admin'))->toBeTrue();

    $this->actingAs($admin)
        ->delete(route('profile.destroy'), ['password' => 'password'])
        ->assertRedirect(route('profile.edit'))
        ->assertSessionHasErrors('account');

    $this->assertDatabaseHas('users', ['id' => $admin->id]);
});

test('sanctum api user endpoint omits resident identity PII fields', function () {
    $resident = makeResidentAccount([
        'nik' => '1234567890123456',
        'nokk' => '6543210987654321',
        'alamat' => 'Jl. Rahasia No. 99',
    ]);

    $this->actingAs($resident, 'sanctum')
        ->getJson('/api/user')
        ->assertOk()
        ->assertJsonStructure(['id', 'uuid', 'name', 'email', 'email_verified_at', 'has_nik', 'roles'])
        ->assertJsonPath('has_nik', true)
        ->assertJsonMissingPath('nik')
        ->assertJsonMissingPath('nokk')
        ->assertJsonMissingPath('alamat');
});

test('bootstrap credential override file is absent and CI deploy workflow enforces strict SSH and stdin login', function () {
    expect(file_exists(config_path('services/bootstrap_accounts.php')))->toBeFalse();

    $ciWorkflow = file_get_contents(base_path('.github/workflows/ci.yml'));

    expect($ciWorkflow)
        ->not->toContain('StrictHostKeyChecking=false')
        ->not->toContain("-p '\${REGISTRY_TOKEN}'")
        ->toContain('StrictHostKeyChecking=yes')
        ->toContain('SSH_KNOWN_HOSTS')
        ->toContain('--password-stdin')
        ->toContain('type=sha,format=long,prefix=')
        ->toContain('environment: staging')
        ->toContain('environment: production')
        ->toContain('concurrency:')
        ->toContain("trap 'docker logout \${REGISTRY} >/dev/null 2>&1 || true' EXIT")
        ->toContain('cd /opt/apps/sipekantobekgodang')
        ->toContain('APP_IMAGE=${APP_IMAGE} IMAGE_TAG=${IMAGE_TAG} docker compose -f docker-compose.prod.yml pull app worker scheduler')
        ->toContain('APP_IMAGE=${APP_IMAGE} IMAGE_TAG=${IMAGE_TAG} docker compose -f docker-compose.prod.yml up -d app worker scheduler');
});
