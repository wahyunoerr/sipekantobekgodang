<?php

use App\Models\JenisForm;
use App\Models\JenisSurat;
use App\Models\PengajuanSurat;
use App\Models\User;
use App\Services\SuratDocumentService;
use App\Support\SuratTemplateRegistry;
use Spatie\Permission\Models\Role;

function makeDocTestAdmin(): User
{
    $admin = User::factory()->create([
        'email' => 'admin-doc@example.test',
        'nik' => '1471010101800090',
    ]);
    $admin->assignRole(Role::findOrCreate('admin', 'web'));

    return $admin;
}

function makeDocTestResident(string $nik): User
{
    $resident = User::factory()->create([
        'email' => null,
        'nik' => $nik,
    ]);
    $resident->assignRole(Role::findOrCreate('warga', 'web'));

    return $resident;
}

test('all 15 official letter templates are registered with valid metadata', function () {
    $templates = SuratTemplateRegistry::all();

    expect($templates)->toHaveCount(15);

    foreach ($templates as $template) {
        expect($template['name'])->not->toBe('')
            ->and($template['document_title'])->not->toBe('')
            ->and($template['code_path'])->toContain('BW-TG')
            ->and($template['extra_fields'])->toBeArray()->not->toBeEmpty();
    }
});

test('document generation routes enforce owner and admin authorization and hide drafts from admin', function () {
    $admin = makeDocTestAdmin();
    $owner = makeDocTestResident('1471010101900501');
    $otherResident = makeDocTestResident('1471010101900502');
    $form = JenisForm::factory()->create(['name' => 'Surat Keterangan Domisili']);
    $letterType = JenisSurat::factory()->create([
        'name' => 'Surat Keterangan Domisili',
        'form_id' => $form->id,
    ]);

    $draft = PengajuanSurat::create([
        'user_id' => $owner->id,
        'jenis_surat_id' => $letterType->id,
        'status' => PengajuanSurat::STATUS_DRAFT,
        'data_pemohon' => [
            'nama' => 'Pemilik Draf',
            'nik' => '1471010101900501',
            'nokk' => '1471010101900599',
        ],
    ]);

    // Guest redirected
    $this->get(route('pengajuan.document.pdf', $draft))->assertRedirect(route('login'));
    $this->get(route('pengajuan.document.docx', $draft))->assertRedirect(route('login'));

    // Other resident forbidden
    $this->actingAs($otherResident)->get(route('pengajuan.document.pdf', $draft))->assertForbidden();
    $this->actingAs($otherResident)->get(route('pengajuan.document.docx', $draft))->assertForbidden();

    // Admin forbidden on unsent draft
    $this->actingAs($admin)->get(route('pengajuan.document.pdf', $draft))->assertForbidden();
    $this->actingAs($admin)->get(route('pengajuan.document.docx', $draft))->assertForbidden();

    // Owner allowed on own draft
    $this->actingAs($owner)->get(route('pengajuan.document.pdf', $draft))->assertOk();
});

test('pdf and docx documents render official Tobekgodang format with extra fields and escape xss', function () {
    $admin = makeDocTestAdmin();
    $owner = makeDocTestResident('1471010101900510');
    $form = JenisForm::factory()->create(['name' => 'Surat Keterangan Domisili Usaha']);
    $letterType = JenisSurat::factory()->create([
        'name' => 'Surat Keterangan Domisili Usaha',
        'form_id' => $form->id,
    ]);

    $application = PengajuanSurat::create([
        'user_id' => $owner->id,
        'jenis_surat_id' => $letterType->id,
        'status' => PengajuanSurat::STATUS_APPROVED,
        'nomor_surat' => '007',
        'submitted_at' => now()->setDate(2026, 12, 29),
        'data_pemohon' => [
            'nama' => 'Budi Santoso',
            'nik' => '1471010101900510',
            'nokk' => '1471010101900511',
            'tempat_lahir' => 'Pekanbaru',
            'tanggal_lahir' => '1990-05-12',
            'jenis_kelamin' => 'L',
            'agama' => 'Islam',
            'pekerjaan' => 'Wiraswasta',
            'alamat' => 'Jl. Damai No. 10',
            'nama_instansi' => 'Warung Kopi <script>alert(1)</script> Maju',
            'alamat_instansi' => 'Jl. HR. Soebrantas No. 88',
            'rt' => '002',
            'rw' => '005',
            'nomor_surat_rt' => '12/RT-02/2026',
            'tanggal_surat_rt' => '2026-12-20',
            'keperluan' => 'Pengurusan NIB',
        ],
    ]);

    // PDF endpoint
    $pdfResponse = $this->actingAs($admin)->get(route('pengajuan.document.pdf', $application));
    $pdfResponse->assertOk();
    $pdfResponse->assertHeader('Content-Type', 'application/pdf');
    $pdfResponse->assertHeader('X-Content-Type-Options', 'nosniff');
    expect($pdfResponse->headers->get('Cache-Control'))->toContain('no-store')
        ->and(str_starts_with($pdfResponse->getContent(), '%PDF-'))->toBeTrue();

    // DOCX endpoint
    $docxResponse = $this->actingAs($admin)->get(route('pengajuan.document.docx', $application));
    $docxResponse->assertOk();
    $docxResponse->assertHeader('Content-Type', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document');
    $docxResponse->assertHeader('X-Content-Type-Options', 'nosniff');

    $zip = new ZipArchive;
    expect($zip->open($docxResponse->getFile()->getPathname()))->toBe(true);
    $documentXml = (string) $zip->getFromName('word/document.xml');
    $zip->close();

    expect($documentXml)->toContain('KELURAHAN TOBEKGODANG')
        ->and($documentXml)->toContain('28297')
        ->and($documentXml)->toContain('007 / S.Ket/PMK/BW-TG / XII / 2026')
        ->and($documentXml)->toContain('Warung Kopi &lt;script&gt;alert(1)&lt;/script&gt; Maju')
        ->and($documentXml)->toContain('Jl. HR. Soebrantas No. 88')
        ->and($documentXml)->toContain('12/RT-02/2026')
        ->and($documentXml)->toContain('Pengurusan NIB')
        ->and($documentXml)->not->toContain('<script>');

    // Draft watermark & Srikandi placeholder neutralization
    $application->update([
        'status' => PengajuanSurat::STATUS_DRAFT,
        'data_pemohon' => [
            ...$application->data_pemohon,
            'nama' => 'Budi ${ttd_pengirim} Santoso',
        ],
    ]);

    $draftViewData = app(SuratDocumentService::class)->buildViewData($application->fresh());
    expect($draftViewData['isDraft'])->toBeTrue()
        ->and($draftViewData['officialNumber'])->toBe('(Draf — belum bernomor resmi)')
        ->and($draftViewData['data']['nama'])->not->toContain('${ttd_pengirim}');
});

test('all 8 document variants render pdf without errors', function (string $letterName) {
    $owner = makeDocTestResident('14710101019006'.sprintf('%02d', abs(crc32($letterName)) % 90));
    $form = JenisForm::firstOrCreate(['name' => $letterName]);
    $letterType = JenisSurat::firstOrCreate(['name' => $letterName], ['form_id' => $form->id]);

    $application = PengajuanSurat::create([
        'user_id' => $owner->id,
        'jenis_surat_id' => $letterType->id,
        'status' => PengajuanSurat::STATUS_SUBMITTED,
        'submitted_at' => now(),
        'data_pemohon' => [
            'nama' => 'Tester Warga',
            'nik' => $owner->nik,
            'nokk' => '1471010101900999',
        ],
    ]);

    $pdf = app(SuratDocumentService::class)->renderPdf($application);
    expect(str_starts_with($pdf->output(), '%PDF-'))->toBeTrue();
})->with([
    'Surat Keterangan Belum Memiliki Rumah',
    'Surat Keterangan Domisili',
    'Surat Keterangan Domisili Kantor',
    'Surat Keterangan Kelahiran',
    'Surat Keterangan Meninggal Dunia',
    'Surat Keterangan Orang yang Sama',
    'Surat Pengantar Nikah N1',
    'Surat Pengantar Nikah N6 (Cerai Mati)',
]);
