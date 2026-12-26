<?php

use App\Events\PengajuanStatusChanged;
use App\Http\Middleware\TrustProxies;
use App\Mail\PengajuanStatusMail;
use App\Models\BerkasPengajuan;
use App\Models\JenisForm;
use App\Models\JenisSurat;
use App\Models\Notification;
use App\Models\PengajuanLog;
use App\Models\PengajuanSurat;
use App\Models\Persyaratan;
use App\Models\User;
use Illuminate\Contracts\Broadcasting\Factory as BroadcastingFactory;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\Event;
use Illuminate\Support\Facades\Mail;
use Illuminate\Support\Facades\Storage;
use Spatie\Permission\Models\Role;

uses(RefreshDatabase::class);

function makeWorkflowAdmin(array $attributes = []): User
{
    $admin = User::factory()->create($attributes);
    $admin->assignRole(Role::findOrCreate('admin', 'web'));

    return $admin;
}

function makeWorkflowResident(array $attributes = []): User
{
    $resident = User::factory()->create(array_merge([
        'nik' => fake()->unique()->numerify('################'),
        'nokk' => fake()->unique()->numerify('################'),
        'alamat' => 'Jl. Tuah Karya No. 12',
        'jenis_kelamin' => 'L',
        'tempat_lahir' => 'Pekanbaru',
        'tanggal_lahir' => '1991-04-12',
        'agama' => 'Islam',
        'pekerjaan' => 'Karyawan Swasta',
    ], $attributes));
    $resident->assignRole(Role::findOrCreate('warga', 'web'));

    return $resident;
}

function makeWorkflowLetterType(
    string $name = 'Surat Keterangan Domisili',
    string $formName = 'Form Domisili',
    string $requirementName = 'Fotokopi KTP Rahasia',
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

function validWorkflowApplicantData(array $overrides = []): array
{
    return array_merge([
        'nama' => 'Siti Aminah',
        'nik' => '1471010101910001',
        'nokk' => '1471010101910002',
        'alamat' => 'Jl. Melati No. 5',
        'jenis_kelamin' => 'P',
        'tempat_lahir' => 'Pekanbaru',
        'tanggal_lahir' => '1991-01-01',
        'agama' => 'Islam',
        'pekerjaan' => 'Wiraswasta',
        'tujuan_surat' => 'Keperluan administrasi perbankan',
    ], $overrides);
}

function fakeMinimalPdf(string $filename = 'dokumen.pdf'): UploadedFile
{
    $pdfContent = "%PDF-1.4\n1 0 obj<<>>endobj\ntrailer<<>>\n%%EOF\n";

    return UploadedFile::fake()->createWithContent($filename, $pdfContent);
}

function attachWorkflowFile(PengajuanSurat $application, Persyaratan $requirement, string $filename = 'syarat.pdf'): BerkasPengajuan
{
    $path = "pengajuan/{$application->uuid}/{$filename}";
    Storage::disk('private')->put($path, "%PDF-1.4\n1 0 obj<<>>endobj\ntrailer<<>>\n%%EOF\n");

    return BerkasPengajuan::create([
        'pengajuan_surat_id' => $application->id,
        'persyaratan_id' => $requirement->id,
        'path' => $path,
        'nama_asli' => $filename,
        'mime_type' => 'application/pdf',
        'ukuran' => 45,
    ]);
}

function invokeTrustProxies(): array|string|null
{
    $middleware = app(TrustProxies::class);
    $method = new ReflectionMethod($middleware, 'proxies');

    return $method->invoke($middleware);
}

test('default broadcasting driver is log and resolves cleanly without throwing', function () {
    $driverName = config('broadcasting.default');

    expect($driverName)->toBe('log');

    $driver = app(BroadcastingFactory::class)->driver($driverName);

    expect($driver)->not->toBeNull();
});

test('non-owner resident receives 403 without leaking missing requirement names on submit or update', function () {
    Storage::fake('private');
    $owner = makeWorkflowResident();
    $attacker = makeWorkflowResident();
    $letterType = makeWorkflowLetterType(requirementName: 'Surat Pengantar RT Rahasia');
    $draft = PengajuanSurat::create([
        'user_id' => $owner->id,
        'jenis_surat_id' => $letterType->id,
        'data_pemohon' => [],
        'status' => PengajuanSurat::STATUS_DRAFT,
    ]);

    $submitResponse = $this->actingAs($attacker)
        ->postJson(route('pengajuan.submit', $draft), [
            'data_pemohon' => validWorkflowApplicantData(),
        ]);

    $submitResponse->assertForbidden();
    expect($submitResponse->getContent())->not->toContain('Surat Pengantar RT Rahasia');

    $updateResponse = $this->actingAs($attacker)
        ->postJson(route('pengajuan.update', $draft), [
            'berkas' => [
                999999 => fakeMinimalPdf('palsu.pdf'),
            ],
        ]);

    $updateResponse->assertForbidden();
    expect($updateResponse->getContent())->not->toContain('Surat Pengantar RT Rahasia');
    expect($draft->fresh()->status)->toBe(PengajuanSurat::STATUS_DRAFT)
        ->and($draft->fresh()->berkas)->toHaveCount(0);
});

test('status change writes in-app notification synchronously when queue connection is database', function () {
    config(['queue.default' => 'database']);
    Mail::fake();
    Event::fake([PengajuanStatusChanged::class]);

    $admin = makeWorkflowAdmin();
    $resident = makeWorkflowResident();
    $letterType = makeWorkflowLetterType();
    $application = PengajuanSurat::create([
        'user_id' => $resident->id,
        'jenis_surat_id' => $letterType->id,
        'data_pemohon' => validWorkflowApplicantData(),
        'status' => PengajuanSurat::STATUS_SUBMITTED,
        'nomor_surat' => 'SKD-1/2026/010',
    ]);

    $this->actingAs($admin)
        ->patch(route('admin.pengajuan.status', $application), [
            'status' => PengajuanSurat::STATUS_PROCESSING,
        ])
        ->assertSessionHasNoErrors();

    $notification = Notification::query()
        ->where('user_id', $resident->id)
        ->where('type', 'pengajuan_status_changed')
        ->firstOrFail();

    expect($notification->data['old_status'])->toBe(PengajuanSurat::STATUS_SUBMITTED)
        ->and($notification->data['new_status'])->toBe(PengajuanSurat::STATUS_PROCESSING)
        ->and($notification->data['nomor_surat'])->toBe('SKD-1/2026/010');

    Mail::assertQueued(PengajuanStatusMail::class, fn (PengajuanStatusMail $mail): bool => $mail->hasTo($resident->email)
        && $mail->connection === 'database'
        && $mail->queue === 'notifications');
    Event::assertNotDispatched(PengajuanStatusChanged::class);
});

test('owner can delete draft and physical files while non-draft and non-owner deletions are rejected', function () {
    Storage::fake('private');
    $owner = makeWorkflowResident();
    $otherResident = makeWorkflowResident();
    $admin = makeWorkflowAdmin();
    $letterType = makeWorkflowLetterType();

    $draft = PengajuanSurat::create([
        'user_id' => $owner->id,
        'jenis_surat_id' => $letterType->id,
        'data_pemohon' => ['nama' => $owner->name],
        'status' => PengajuanSurat::STATUS_DRAFT,
    ]);
    $file = attachWorkflowFile($draft, $letterType->persyaratans->first());

    $this->actingAs($otherResident)
        ->delete(route('pengajuan.destroy', $draft))
        ->assertForbidden();
    $this->actingAs($admin)
        ->delete(route('pengajuan.destroy', $draft))
        ->assertForbidden();

    $this->actingAs($owner)
        ->delete(route('pengajuan.destroy', $draft))
        ->assertRedirect(route('pengajuan.riwayat'))
        ->assertSessionHas('success');

    $this->assertDatabaseMissing('pengajuan_surats', ['id' => $draft->id]);
    $this->assertDatabaseMissing('berkas_pengajuans', ['id' => $file->id]);
    Storage::disk('private')->assertMissing($file->path);

    $submitted = PengajuanSurat::create([
        'user_id' => $owner->id,
        'jenis_surat_id' => $letterType->id,
        'data_pemohon' => validWorkflowApplicantData(),
        'status' => PengajuanSurat::STATUS_SUBMITTED,
    ]);

    $this->actingAs($owner)
        ->delete(route('pengajuan.destroy', $submitted))
        ->assertStatus(422);
    $this->assertDatabaseHas('pengajuan_surats', ['id' => $submitted->id]);
});

test('revision cycle requires admin note, replaces files, preserves nomor_surat, and blocks approval without required files', function () {
    Storage::fake('private');
    Mail::fake();
    $admin = makeWorkflowAdmin();
    $owner = makeWorkflowResident();
    $letterType = makeWorkflowLetterType();
    $requirement = $letterType->persyaratans->first();

    $application = PengajuanSurat::create([
        'user_id' => $owner->id,
        'jenis_surat_id' => $letterType->id,
        'data_pemohon' => validWorkflowApplicantData(),
        'status' => PengajuanSurat::STATUS_SUBMITTED,
        'nomor_surat' => 'SKD-1/2026/077',
    ]);
    $oldAttachment = attachWorkflowFile($application, $requirement, 'ktp-lama.pdf');

    $this->actingAs($admin)
        ->patch(route('admin.pengajuan.status', $application), [
            'status' => PengajuanSurat::STATUS_REVISION,
            'catatan_admin' => '',
        ])
        ->assertSessionHasErrors('catatan_admin');

    $this->actingAs($admin)
        ->patch(route('admin.pengajuan.status', $application), [
            'status' => PengajuanSurat::STATUS_REVISION,
            'catatan_admin' => 'Scan KTP buram, mohon unggah ulang.',
        ])
        ->assertSessionHasNoErrors();

    expect($application->fresh()->status)->toBe(PengajuanSurat::STATUS_REVISION);

    $this->actingAs($owner)
        ->post(route('pengajuan.update', $application), [
            'data_pemohon' => ['tujuan_surat' => 'Keperluan pembaruan berkas bank'],
            'berkas' => [
                $requirement->id => fakeMinimalPdf('ktp-baru.pdf'),
            ],
        ])
        ->assertSessionHasNoErrors();

    $replacedAttachment = $application->fresh()->berkas->firstOrFail();
    Storage::disk('private')->assertMissing($oldAttachment->path);
    Storage::disk('private')->assertExists($replacedAttachment->path);

    $this->actingAs($owner)
        ->post(route('pengajuan.submit', $application), [
            'data_pemohon' => validWorkflowApplicantData(['tujuan_surat' => 'Keperluan pembaruan berkas bank']),
        ])
        ->assertRedirect(route('pengajuan.riwayat'))
        ->assertSessionHasNoErrors();

    expect($application->fresh()->status)->toBe(PengajuanSurat::STATUS_SUBMITTED)
        ->and($application->fresh()->nomor_surat)->toBe('SKD-1/2026/077');

    $this->actingAs($admin)
        ->patch(route('admin.pengajuan.status', $application), [
            'status' => PengajuanSurat::STATUS_PROCESSING,
        ])
        ->assertSessionHasNoErrors();

    // Missing required file must block approval.
    $replacedAttachment->delete();

    $this->actingAs($admin)
        ->patch(route('admin.pengajuan.status', $application), [
            'status' => PengajuanSurat::STATUS_APPROVED,
        ])
        ->assertSessionHasErrors('berkas');
    expect($application->fresh()->status)->toBe(PengajuanSurat::STATUS_PROCESSING);

    attachWorkflowFile($application, $requirement, 'ktp-final.pdf');

    $this->actingAs($admin)
        ->patch(route('admin.pengajuan.status', $application), [
            'status' => PengajuanSurat::STATUS_APPROVED,
        ])
        ->assertSessionHasNoErrors();

    expect($application->fresh()->status)->toBe(PengajuanSurat::STATUS_APPROVED);
});

test('result PDF upload enforces approved status, hides storage path, streams inline preview, enforces ownership, and cleans replaced file', function () {
    Storage::fake('private');
    $admin = makeWorkflowAdmin();
    $owner = makeWorkflowResident();
    $otherResident = makeWorkflowResident();
    $letterType = makeWorkflowLetterType();

    $processing = PengajuanSurat::create([
        'user_id' => $owner->id,
        'jenis_surat_id' => $letterType->id,
        'data_pemohon' => validWorkflowApplicantData(),
        'status' => PengajuanSurat::STATUS_PROCESSING,
    ]);

    $this->actingAs($admin)
        ->post(route('admin.pengajuan.hasil.store', $processing), [
            'hasil_surat' => fakeMinimalPdf('hasil-dini.pdf'),
        ])
        ->assertStatus(422);

    $approved = PengajuanSurat::create([
        'user_id' => $owner->id,
        'jenis_surat_id' => $letterType->id,
        'data_pemohon' => validWorkflowApplicantData(),
        'status' => PengajuanSurat::STATUS_APPROVED,
        'nomor_surat' => 'SKD-1/2026/088',
    ]);

    $this->actingAs($admin)
        ->post(route('admin.pengajuan.hasil.store', $approved), [
            'hasil_surat' => UploadedFile::fake()->create('bukan-pdf.txt', 10, 'text/plain'),
        ])
        ->assertSessionHasErrors('hasil_surat');

    $this->actingAs($admin)
        ->post(route('admin.pengajuan.hasil.store', $approved), [
            'hasil_surat' => fakeMinimalPdf('surat-hasil-v1.pdf'),
        ])
        ->assertSessionHasNoErrors();

    $approved->refresh();
    $firstPath = $approved->hasil_surat_path;
    expect($firstPath)->not->toBeNull()
        ->and($approved->toArray())->not->toHaveKey('hasil_surat_path');
    Storage::disk('private')->assertExists($firstPath);

    $this->actingAs($owner)
        ->get(route('pengajuan.show', $approved))
        ->assertOk()
        ->assertInertia(fn ($page) => $page
            ->component('Pengajuan/Detail')
            ->missing('pengajuan.hasil_surat_path')
            ->where('pengajuan.hasil_surat_nama', 'surat-hasil-v1.pdf')
        );

    $this->actingAs($admin)
        ->get(route('admin.pengajuan.index', ['status' => 'approved']))
        ->assertOk()
        ->assertInertia(fn ($page) => $page
            ->component('Pengajuan/AdminIndex')
            ->missing('pengajuans.data.0.hasil_surat_path')
        );

    $this->actingAs($owner)
        ->get(route('pengajuan.hasil.download', $approved))
        ->assertDownload('surat-hasil-v1.pdf');

    $ownerPreview = $this->actingAs($owner)
        ->get(route('pengajuan.hasil.download', ['pengajuan' => $approved, 'preview' => 1]));
    $ownerPreview->assertOk()
        ->assertHeader('X-Content-Type-Options', 'nosniff');
    expect($ownerPreview->headers->get('Content-Disposition'))->toStartWith('inline;');

    $adminPreview = $this->actingAs($admin)
        ->get(route('pengajuan.hasil.download', ['pengajuan' => $approved, 'preview' => 1]));
    $adminPreview->assertOk()
        ->assertHeader('X-Content-Type-Options', 'nosniff');
    expect($adminPreview->headers->get('Content-Disposition'))->toStartWith('inline;');

    $this->actingAs($otherResident)
        ->get(route('pengajuan.hasil.download', $approved))
        ->assertForbidden();

    $this->actingAs($admin)
        ->post(route('admin.pengajuan.hasil.store', $approved), [
            'hasil_surat' => fakeMinimalPdf('surat-hasil-v2.pdf'),
        ])
        ->assertSessionHasNoErrors();

    $approved->refresh();
    expect($approved->hasil_surat_path)->not->toBe($firstPath)
        ->and($approved->hasil_surat_nama)->toBe('surat-hasil-v2.pdf');
    Storage::disk('private')->assertMissing($firstPath);
    Storage::disk('private')->assertExists($approved->hasil_surat_path);
});

test('submit preserves omitted keterangan and logs only changed applicant fields', function () {
    Storage::fake('private');
    $owner = makeWorkflowResident();
    $letterType = makeWorkflowLetterType();
    $draft = PengajuanSurat::create([
        'user_id' => $owner->id,
        'jenis_surat_id' => $letterType->id,
        'data_pemohon' => validWorkflowApplicantData([
            'tujuan_surat' => 'Tujuan awal',
            'keterangan' => 'Catatan awal warga yang harus tetap ada',
        ]),
        'status' => PengajuanSurat::STATUS_DRAFT,
    ]);
    attachWorkflowFile($draft, $letterType->persyaratans->first());

    $payloadWithoutKeterangan = validWorkflowApplicantData([
        'tujuan_surat' => 'Tujuan diperbarui',
    ]);

    $this->actingAs($owner)
        ->post(route('pengajuan.submit', $draft), [
            'data_pemohon' => $payloadWithoutKeterangan,
        ])
        ->assertRedirect(route('pengajuan.riwayat'))
        ->assertSessionHasNoErrors();

    $freshDraft = $draft->fresh();
    expect($freshDraft->data_pemohon['keterangan'])->toBe('Catatan awal warga yang harus tetap ada')
        ->and($freshDraft->data_pemohon['tujuan_surat'])->toBe('Tujuan diperbarui');

    $log = PengajuanLog::query()
        ->where('pengajuan_surat_id', $draft->id)
        ->where('action', 'submitted')
        ->firstOrFail();

    expect($log->new_data['changed_fields'])->toBe(['tujuan_surat']);
});

test('destroyByUuid prevents deleting the last remaining admin account', function () {
    $onlyAdmin = makeWorkflowAdmin();

    $this->actingAs($onlyAdmin)
        ->delete(route('users.destroy', $onlyAdmin->uuid))
        ->assertForbidden();

    $this->assertDatabaseHas('users', ['id' => $onlyAdmin->id]);

    $secondAdmin = makeWorkflowAdmin();

    $this->actingAs($onlyAdmin)
        ->delete(route('users.destroy', $secondAdmin->uuid))
        ->assertRedirect(route('users.index'))
        ->assertSessionHas('success');

    $this->assertDatabaseMissing('users', ['id' => $secondAdmin->id]);

    $this->actingAs($onlyAdmin)
        ->delete(route('users.destroy', $onlyAdmin->uuid))
        ->assertForbidden();

    expect(User::role('admin', 'web')->count())->toBe(1);
});

test('letter type update rejects changing form_id or persyaratan_ids while active applications exist', function () {
    $admin = makeWorkflowAdmin();
    $resident = makeWorkflowResident();
    $letterType = makeWorkflowLetterType('Surat Domisili', 'Form A', 'KTP');
    $otherForm = JenisForm::create(['name' => 'Form B']);
    $otherRequirement = Persyaratan::create(['name' => 'KK']);

    PengajuanSurat::create([
        'user_id' => $resident->id,
        'jenis_surat_id' => $letterType->id,
        'data_pemohon' => validWorkflowApplicantData(),
        'status' => PengajuanSurat::STATUS_SUBMITTED,
    ]);

    $this->actingAs($admin)
        ->put(route('jenis-surats.update', $letterType), [
            'name' => $letterType->name,
            'form_id' => $otherForm->id,
            'persyaratan_ids' => [$otherRequirement->id],
        ])
        ->assertSessionHasErrors(['form_id', 'persyaratan_ids']);

    $letterType->refresh();
    expect($letterType->form_id)->not->toBe($otherForm->id)
        ->and($letterType->persyaratans()->pluck('persyaratans.id')->all())
        ->toBe($letterType->persyaratans->pluck('id')->all());
});

test('admin receives 403 when accessing another residents draft detail or attachment', function () {
    Storage::fake('private');
    $admin = makeWorkflowAdmin();
    $owner = makeWorkflowResident();
    $letterType = makeWorkflowLetterType();
    $draft = PengajuanSurat::create([
        'user_id' => $owner->id,
        'jenis_surat_id' => $letterType->id,
        'data_pemohon' => ['nama' => $owner->name],
        'status' => PengajuanSurat::STATUS_DRAFT,
    ]);
    $file = attachWorkflowFile($draft, $letterType->persyaratans->first());

    $this->actingAs($admin)
        ->get(route('pengajuan.show', $draft))
        ->assertForbidden();

    $this->actingAs($admin)
        ->get(route('pengajuan.berkas', [$draft, $file]))
        ->assertForbidden();
});

test('authenticated resident is redirected to pengajuan riwayat from login register and confirm password', function () {
    $resident = makeWorkflowResident();

    $this->actingAs($resident)
        ->get('/login')
        ->assertRedirect(route('pengajuan.riwayat', absolute: false));

    $this->actingAs($resident)
        ->get('/register')
        ->assertRedirect(route('pengajuan.riwayat', absolute: false));

    $confirmResponse = $this->actingAs($resident)
        ->post('/confirm-password', [
            'password' => 'password',
        ]);

    $confirmResponse->assertRedirect(route('pengajuan.riwayat', absolute: false));

    $this->actingAs($resident)
        ->get($confirmResponse->headers->get('Location'))
        ->assertOk();
});

test('trust proxies parses valid IP and CIDR entries and rejects invalid proxy entries', function () {
    config(['trustedproxy.proxies' => '10.0.0.1, 172.18.0.0/16, 2001:db8::/32, invalid, 999.1.1.1, 10.0.0.0/33']);
    expect(invokeTrustProxies())->toBe(['10.0.0.1', '172.18.0.0/16', '2001:db8::/32']);

    config(['trustedproxy.proxies' => 'not-an-ip, 10.0.0.1/99, *.example.com']);
    expect(invokeTrustProxies())->toBeNull();

    config(['trustedproxy.proxies' => '']);
    expect(invokeTrustProxies())->toBeNull();

    config(['trustedproxy.proxies' => '*']);
    expect(invokeTrustProxies())->toBe('*');

    config(['trustedproxy.proxies' => [' 192.168.1.1 ', 'bad-entry', '10.0.0.0/8']]);
    expect(invokeTrustProxies())->toBe(['192.168.1.1', '10.0.0.0/8']);
});

test('user request validates pekerjaan length, allows admin without full biodata, and rejects non-web role guards', function () {
    $admin = makeWorkflowAdmin();
    Role::findOrCreate('warga', 'web');
    Role::findOrCreate('api_only', 'sanctum');

    $this->actingAs($admin)
        ->postJson(route('users.store'), [
            'name' => 'Warga Panjang',
            'email' => 'panjang@example.test',
            'password' => 'password123',
            'role' => 'warga',
            'nik' => '1471010101910011',
            'nokk' => '1471010101910012',
            'alamat' => 'Jl. Panjang No. 1',
            'jenis_kelamin' => 'L',
            'tempat_lahir' => 'Pekanbaru',
            'tanggal_lahir' => '1991-01-01',
            'agama' => 'Islam',
            'pekerjaan' => str_repeat('P', 256),
        ])
        ->assertUnprocessable()
        ->assertJsonValidationErrors('pekerjaan');

    $this->actingAs($admin)
        ->postJson(route('users.store'), [
            'name' => 'Guard Salah',
            'email' => 'guard@example.test',
            'password' => 'password123',
            'role' => 'api_only',
        ])
        ->assertUnprocessable()
        ->assertJsonValidationErrors('role');

    $this->actingAs($admin)
        ->post(route('users.store'), [
            'name' => 'Admin Baru',
            'email' => 'admin.baru@example.test',
            'password' => 'password123',
            'role' => 'admin',
        ])
        ->assertRedirect(route('users.index'))
        ->assertSessionHasNoErrors();

    $createdAdmin = User::where('email', 'admin.baru@example.test')->firstOrFail();
    expect($createdAdmin->hasRole('admin'))->toBeTrue()
        ->and($createdAdmin->nik)->toBeNull();
});

test('overlong uploaded filename is truncated to 255 characters while preserving pdf extension', function () {
    Storage::fake('private');
    $owner = makeWorkflowResident();
    $letterType = makeWorkflowLetterType();
    $requirement = $letterType->persyaratans->first();
    $longFilename = str_repeat('a', 270).'.pdf';

    $this->actingAs($owner)
        ->post(route('pengajuan.store'), [
            'jenis_surat_id' => $letterType->id,
            'data_pemohon' => ['nama' => $owner->name],
            'berkas' => [
                $requirement->id => fakeMinimalPdf($longFilename),
            ],
        ])
        ->assertSessionHasNoErrors();

    $attachment = BerkasPengajuan::query()->firstOrFail();

    expect(mb_strlen($attachment->nama_asli, 'UTF-8'))->toBe(255)
        ->and($attachment->nama_asli)->toEndWith('.pdf');
});

test('opening create page when resident already has draft or active application redirects with info flash', function (string $status) {
    $owner = makeWorkflowResident();
    $letterType = makeWorkflowLetterType();
    $existing = PengajuanSurat::create([
        'user_id' => $owner->id,
        'jenis_surat_id' => $letterType->id,
        'data_pemohon' => ['nama' => $owner->name],
        'status' => $status,
    ]);

    $this->actingAs($owner)
        ->get(route('pengajuan.create', $letterType))
        ->assertRedirect(route('pengajuan.show', $existing))
        ->assertSessionHas('info');
})->with([
    'draft' => PengajuanSurat::STATUS_DRAFT,
    'submitted' => PengajuanSurat::STATUS_SUBMITTED,
    'processing' => PengajuanSurat::STATUS_PROCESSING,
    'revision' => PengajuanSurat::STATUS_REVISION,
]);

test('store rejects non-array berkas and submit prohibits uploading files during submission', function () {
    Storage::fake('private');
    $owner = makeWorkflowResident();
    $letterType = makeWorkflowLetterType();

    $this->actingAs($owner)
        ->postJson(route('pengajuan.store'), [
            'jenis_surat_id' => $letterType->id,
            'berkas' => 'invalid',
        ])
        ->assertUnprocessable()
        ->assertJsonValidationErrors('berkas');

    $draft = PengajuanSurat::create([
        'user_id' => $owner->id,
        'jenis_surat_id' => $letterType->id,
        'data_pemohon' => validWorkflowApplicantData(),
        'status' => PengajuanSurat::STATUS_DRAFT,
    ]);
    attachWorkflowFile($draft, $letterType->persyaratans->first());

    $this->actingAs($owner)
        ->postJson(route('pengajuan.submit', $draft), [
            'data_pemohon' => validWorkflowApplicantData(),
            'berkas' => [
                $letterType->persyaratans->first()->id => fakeMinimalPdf('forbidden-on-submit.pdf'),
            ],
        ])
        ->assertUnprocessable()
        ->assertJsonValidationErrors('berkas');
});

test('unverified admin can access dashboard without verified middleware blocking', function () {
    $unverifiedAdmin = makeWorkflowAdmin(['email_verified_at' => null]);

    $this->actingAs($unverifiedAdmin)
        ->get(route('dashboard'))
        ->assertOk()
        ->assertInertia(fn ($page) => $page->component('Dashboard'));
});

test('core roles admin and warga cannot be opened for editing', function (string $coreRoleName) {
    $admin = makeWorkflowAdmin();
    $coreRole = Role::findOrCreate($coreRoleName, 'web');

    $this->actingAs($admin)
        ->get(route('roles.edit', $coreRole))
        ->assertRedirect(route('roles.index'))
        ->assertSessionHas('error');
})->with(['admin', 'warga']);

test('admin search finds applications belonging to NIK-only resident without email', function () {
    $admin = makeWorkflowAdmin();
    $nikOnlyResident = makeWorkflowResident([
        'email' => null,
        'nik' => '1471019999000077',
    ]);
    $otherResident = makeWorkflowResident([
        'nik' => '1471018888000066',
    ]);
    $letterType = makeWorkflowLetterType();

    $target = PengajuanSurat::create([
        'user_id' => $nikOnlyResident->id,
        'jenis_surat_id' => $letterType->id,
        'data_pemohon' => validWorkflowApplicantData(['nik' => '1471019999000077']),
        'status' => PengajuanSurat::STATUS_SUBMITTED,
        'nomor_surat' => 'SKD-1/2026/111',
    ]);
    PengajuanSurat::create([
        'user_id' => $otherResident->id,
        'jenis_surat_id' => $letterType->id,
        'data_pemohon' => validWorkflowApplicantData(['nik' => '1471018888000066']),
        'status' => PengajuanSurat::STATUS_SUBMITTED,
        'nomor_surat' => 'SKD-1/2026/222',
    ]);

    $this->actingAs($admin)
        ->get(route('admin.pengajuan.index', ['q' => '1471019999000077']))
        ->assertOk()
        ->assertInertia(fn ($page) => $page
            ->component('Pengajuan/AdminIndex')
            ->has('pengajuans.data', 1)
            ->where('pengajuans.data.0.id', $target->id)
        );
});

test('resident history returns paginated applications filtered by status and search query', function () {
    $owner = makeWorkflowResident();
    $otherResident = makeWorkflowResident();
    $domisili = makeWorkflowLetterType('Surat Keterangan Domisili', 'Form Domisili', 'KTP Domisili');
    $usaha = makeWorkflowLetterType('Surat Keterangan Usaha', 'Form Usaha', 'KTP Usaha');

    $matching = PengajuanSurat::create([
        'user_id' => $owner->id,
        'jenis_surat_id' => $domisili->id,
        'data_pemohon' => validWorkflowApplicantData(),
        'status' => PengajuanSurat::STATUS_APPROVED,
        'nomor_surat' => 'SKD-1/2026/901',
    ]);
    PengajuanSurat::create([
        'user_id' => $owner->id,
        'jenis_surat_id' => $usaha->id,
        'data_pemohon' => validWorkflowApplicantData(),
        'status' => PengajuanSurat::STATUS_SUBMITTED,
        'nomor_surat' => 'SKU-2/2026/902',
    ]);
    PengajuanSurat::create([
        'user_id' => $otherResident->id,
        'jenis_surat_id' => $domisili->id,
        'data_pemohon' => validWorkflowApplicantData(),
        'status' => PengajuanSurat::STATUS_APPROVED,
        'nomor_surat' => 'SKD-1/2026/903',
    ]);

    $this->actingAs($owner)
        ->get(route('pengajuan.riwayat', ['status' => 'approved', 'q' => 'SKD-1/2026/901']))
        ->assertOk()
        ->assertInertia(fn ($page) => $page
            ->component('Pengajuan/Riwayat')
            ->has('pengajuans.data', 1)
            ->where('pengajuans.data.0.id', $matching->id)
            ->where('pengajuans.total', 1)
            ->where('pengajuans.current_page', 1)
            ->where('filters.status', 'approved')
            ->where('filters.q', 'SKD-1/2026/901')
        );
});

test('notification markAsRead is idempotent and preserves original read_at timestamp', function () {
    $owner = makeWorkflowResident();
    $letterType = makeWorkflowLetterType();
    $application = PengajuanSurat::create([
        'user_id' => $owner->id,
        'jenis_surat_id' => $letterType->id,
        'data_pemohon' => validWorkflowApplicantData(),
        'status' => PengajuanSurat::STATUS_SUBMITTED,
    ]);
    $notification = Notification::create([
        'user_id' => $owner->id,
        'type' => 'pengajuan_submitted',
        'title' => 'Pengajuan Dikirim',
        'message' => 'Terkirim.',
        'notifiable_type' => PengajuanSurat::class,
        'notifiable_id' => $application->id,
        'data' => [],
    ]);

    $notification->markAsRead();
    $firstReadAt = $notification->fresh()->read_at;

    $this->travel(10)->minutes();
    $notification->fresh()->markAsRead();

    expect($firstReadAt)->not->toBeNull()
        ->and($notification->fresh()->read_at->equalTo($firstReadAt))->toBeTrue();
});

test('requirement PDF and JPG preview inline with nosniff while default response downloads as attachment', function (string $extension) {
    Storage::fake('private');
    $owner = makeWorkflowResident();
    $letterType = makeWorkflowLetterType();
    $requirement = $letterType->persyaratans->first();

    $uploadedFile = $extension === 'pdf'
        ? fakeMinimalPdf('ktp-preview.pdf')
        : UploadedFile::fake()->image('ktp-preview.jpg');

    $this->actingAs($owner)
        ->post(route('pengajuan.store'), [
            'jenis_surat_id' => $letterType->id,
            'data_pemohon' => ['nama' => $owner->name],
            'berkas' => [
                $requirement->id => $uploadedFile,
            ],
        ])
        ->assertSessionHasNoErrors();

    $application = PengajuanSurat::query()->firstOrFail();
    $attachment = $application->berkas()->firstOrFail();

    $defaultResponse = $this->actingAs($owner)
        ->get(route('pengajuan.berkas', [$application, $attachment]));
    $defaultResponse->assertOk()
        ->assertHeader('X-Content-Type-Options', 'nosniff');
    expect($defaultResponse->headers->get('Content-Disposition'))->toStartWith('attachment;');

    $previewResponse = $this->actingAs($owner)
        ->get(route('pengajuan.berkas', ['pengajuan' => $application, 'attachment' => $attachment, 'preview' => 1]));
    $previewResponse->assertOk()
        ->assertHeader('X-Content-Type-Options', 'nosniff');
    expect($previewResponse->headers->get('Content-Disposition'))->toStartWith('inline;');
})->with(['pdf', 'jpg']);
