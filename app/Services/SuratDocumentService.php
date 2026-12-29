<?php

namespace App\Services;

use App\Models\PengajuanSurat;
use App\Support\SuratTemplateRegistry;
use Barryvdh\DomPDF\Facade\Pdf;
use Barryvdh\DomPDF\PDF as DomPdfDocument;
use Carbon\CarbonImmutable;
use PhpOffice\PhpWord\Element\Section;
use PhpOffice\PhpWord\IOFactory;
use PhpOffice\PhpWord\PhpWord;
use PhpOffice\PhpWord\Settings;
use PhpOffice\PhpWord\SimpleType\Jc;
use Throwable;

class SuratDocumentService
{
    /**
     * Build a DomPDF instance for the given application.
     */
    public function renderPdf(PengajuanSurat $application): DomPdfDocument
    {
        $viewData = $this->buildViewData($application);

        return Pdf::loadView('pdf.surat-keterangan', $viewData)
            ->setPaper('a4', 'portrait')
            ->setOption('isRemoteEnabled', false)
            ->setOption('isJavascriptEnabled', false)
            ->setOption('isPhpEnabled', false)
            ->setOption('chroot', public_path())
            ->setOption('isHtml5ParserEnabled', true);
    }

    /**
     * Write an editable Word (.docx) document for the given application.
     */
    public function writeDocx(PengajuanSurat $application, string $filePath): void
    {
        $viewData = $this->buildViewData($application);
        $variant = $viewData['variant'];
        $data = $viewData['data'];

        Settings::setOutputEscapingEnabled(true);
        $phpWord = new PhpWord;
        $phpWord->setDefaultFontName('Times New Roman');
        $phpWord->setDefaultFontSize(11);

        $section = $phpWord->addSection([
            'pageSizeW' => 11906, // A4 width in twips
            'pageSizeH' => 16838, // A4 height in twips
            'marginTop' => 850,
            'marginBottom' => 900,
            'marginLeft' => 1134,
            'marginRight' => 1134,
        ]);

        if ($variant === 'n1') {
            $section->addText('Lampiran I', ['size' => 9.5]);
            $section->addText('Keputusan Dirjen Bimas Islam No. 473 Tahun 2020', ['size' => 9.5]);
            $section->addText('FORMULIR SURAT PENGANTAR PERKAWINAN', ['bold' => true, 'size' => 9.5]);
            $section->addText('Model N 1', ['bold' => true, 'size' => 9.5], ['alignment' => Jc::END]);
            $this->addKeyValueTable($section, [
                ['KANTOR DESA/KELURAHAN', 'KELURAHAN TOBEKGODANG'],
                ['KECAMATAN', 'BINAWIDYA'],
                ['KABUPATEN/KOTA', 'PEKANBARU'],
            ], 3200);
        } elseif ($variant === 'n6') {
            $section->addText('Lampiran 10 KMA No. 477 Tahun 2004', ['size' => 9.5]);
            $section->addText('- Pasal 7 ayat (2) huruf d -', ['size' => 9.5]);
            $section->addText('Model N-6', ['bold' => true, 'size' => 9.5], ['alignment' => Jc::END]);
            $section->addText('KANTOR DESA/KELURAHAN : TOBEKGODANG', ['size' => 10]);
            $section->addText('KECAMATAN : BINAWIDYA', ['size' => 10]);
            $section->addText('KABUPATEN/KOTA : PEKANBARU', ['size' => 10]);
        } else {
            $kopTable = $section->addTable(['borderBottomSize' => 18, 'borderBottomColor' => '000000', 'cellMargin' => 40]);
            $kopRow = $kopTable->addRow();
            $logoCell = $kopRow->addCell(1400);
            $logoPath = public_path('favicon.png');
            if (is_file($logoPath)) {
                $logoCell->addImage($logoPath, ['width' => 48, 'height' => 48, 'alignment' => Jc::CENTER]);
            }
            $textCell = $kopRow->addCell(8200);
            $textCell->addText('PEMERINTAH KOTA PEKANBARU', ['bold' => true, 'size' => 12], ['alignment' => Jc::CENTER, 'spaceAfter' => 0]);
            $textCell->addText('KECAMATAN BINAWIDYA', ['bold' => true, 'size' => 12], ['alignment' => Jc::CENTER, 'spaceAfter' => 0]);
            $textCell->addText('KELURAHAN TOBEKGODANG', ['bold' => true, 'size' => 14], ['alignment' => Jc::CENTER, 'spaceAfter' => 0]);
            $textCell->addText(
                $viewData['kelurahanAddress'].' · Pekanbaru-'.$viewData['postalCode'],
                ['size' => 9.5],
                ['alignment' => Jc::CENTER, 'spaceAfter' => 40],
            );
        }

        if ($viewData['isDraft']) {
            $section->addText(
                '*** DRAF — BELUM DISAHKAN / TIDAK BERLAKU SEBAGAI SURAT RESMI ***',
                ['bold' => true, 'size' => 10, 'color' => 'B91C1C'],
                ['alignment' => Jc::CENTER, 'spaceAfter' => 100],
            );
        }

        $section->addTextBreak(1);
        $section->addText($viewData['documentTitle'], ['bold' => true, 'underline' => 'single', 'size' => 12.5], ['alignment' => Jc::CENTER, 'spaceAfter' => 40]);
        $section->addText('Nomor : '.$viewData['officialNumber'], ['size' => 11], ['alignment' => Jc::CENTER, 'spaceAfter' => 160]);

        if ($variant === 'n1') {
            $section->addText('Yang bertanda tangan di bawah ini menjelaskan dengan sesungguhnya bahwa :');
            $this->addKeyValueTable($section, [
                ['Nama', $data['nama']],
                ['NIK', $data['nik']],
                ['Jenis Kelamin', $data['jenis_kelamin_label']],
                ['Tempat dan tanggal lahir', $data['ttl']],
                ['Agama', $data['agama']],
                ['Pekerjaan', $data['pekerjaan']],
                ['Alamat', $data['alamat']],
                ['Status Perkawinan', $data['status_perkawinan'].($data['beristri_ke'] !== '-' ? ' (Beristri ke-'.$data['beristri_ke'].')' : '')],
                ['Nama Istri/Suami terdahulu', $data['nama_pasangan_terdahulu']],
            ]);
            $section->addText('adalah benar anak dari perkawinan seorang pria :', [], ['spaceBefore' => 100]);
            $this->addKeyValueTable($section, [
                ['Nama Lengkap dan alias', $data['nama_ayah']],
                ['Nomor Induk Kependudukan (NIK)', $data['nik_ayah']],
                ['Tempat dan tanggal lahir', $data['ttl_ayah']],
                ['Kewarganegaraan', $data['kewarganegaraan_ayah']],
                ['Agama', $data['agama_ayah']],
                ['Pekerjaan', $data['pekerjaan_ayah']],
                ['Alamat', $data['alamat_ayah']],
            ]);
            $section->addText('dengan seorang wanita :', [], ['spaceBefore' => 100]);
            $this->addKeyValueTable($section, [
                ['Nama Lengkap dan alias', $data['nama_ibu']],
                ['Nomor Induk Kependudukan (NIK)', $data['nik_ibu']],
                ['Tempat dan tanggal lahir', $data['ttl_ibu']],
                ['Kewarganegaraan', $data['kewarganegaraan_ibu']],
                ['Agama', $data['agama_ibu']],
                ['Pekerjaan', $data['pekerjaan_ibu']],
                ['Alamat', $data['alamat_ibu']],
            ]);
            $section->addText('Demikianlah surat pengantar ini dibuat dengan mengingat sumpah jabatan dan untuk digunakan sebagaimana mestinya.', [], ['alignment' => Jc::BOTH, 'spaceBefore' => 120]);
        } elseif ($variant === 'n6') {
            $section->addText('Yang bertanda tangan di bawah ini menerangkan dengan sesungguhnya bahwa :');
            $section->addText('I. Almarhum / Almarhumah', ['bold' => true], ['spaceBefore' => 80]);
            $this->addKeyValueTable($section, [
                ['1. Nama lengkap dan alias', $data['alm_nama']],
                ['2. Jenis Kelamin', $data['alm_jenis_kelamin_label']],
                ['3. Tempat dan tanggal lahir', $data['alm_ttl']],
                ['4. Agama', $data['alm_agama']],
                ['5. Warga Negara', $data['alm_kewarganegaraan']],
                ['6. Pekerjaan', $data['alm_pekerjaan']],
                ['7. Tempat Tinggal', $data['alm_alamat']],
            ]);
            $section->addText("Telah meninggal dunia pada tanggal : {$data['tanggal_meninggal_formatted']} di {$data['tempat_meninggal']}.", [], ['spaceBefore' => 60]);
            $section->addText('II. Suami / Istri', ['bold' => true], ['spaceBefore' => 100]);
            $this->addKeyValueTable($section, [
                ['1. Nama lengkap dan alias', $data['pasangan_nama']],
                ['2. Jenis Kelamin', $data['pasangan_jenis_kelamin_label']],
                ['3. Tempat dan tanggal lahir', $data['pasangan_ttl']],
                ['4. Agama', $data['pasangan_agama']],
                ['5. Warga Negara', $data['pasangan_kewarganegaraan']],
                ['6. Pekerjaan', $data['pasangan_pekerjaan']],
                ['7. Tempat Tinggal', $data['pasangan_alamat']],
            ]);
            $section->addText('Adalah Suami/Istri orang yang telah meninggal tersebut di atas.', [], ['spaceBefore' => 80]);
            $section->addText('Demikianlah surat keterangan ini dibuat dengan mengingat sumpah jabatan dan untuk digunakan seperlunya.', [], ['alignment' => Jc::BOTH, 'spaceBefore' => 80]);
        } elseif ($variant === 'kelahiran') {
            $section->addText('LURAH TOBEKGODANG KECAMATAN BINAWIDYA KOTA PEKANBARU, dengan ini menerangkan bahwa :', [], ['alignment' => Jc::BOTH]);
            $this->addKeyValueTable($section, [
                ['Nama', $data['nama_anak']],
                ['Tempat/Tgl Lahir', $data['ttl_anak']],
                ['Jenis Kelamin', $data['jenis_kelamin_anak_label']],
                ['Agama', $data['agama_anak']],
                ['Anak ke', $data['anak_ke']],
                ['Nama Ayah', $data['nama_ayah']],
                ['Nama Ibu', $data['nama_ibu']],
            ]);
            $section->addText(
                "Berdasarkan pernyataan pelapor yang diketahui RT. {$data['rt']} RW. {$data['rw']} Kelurahan Tobekgodang Kecamatan Binawidya Kota Pekanbaru tanggal {$data['tanggal_surat_rt_formatted']}. ".
                "Nama yang tersebut di atas benar berdomisili di {$data['alamat_domisili']} RT. {$data['rt']} RW. {$data['rw']} Kelurahan Tobekgodang Kecamatan Binawidya Kota Pekanbaru dan belum memiliki Akta Kelahiran. ".
                'Surat Keterangan ini dibuat untuk keperluan melengkapi persyaratan pembuatan Akta Kelahiran.',
                [],
                ['alignment' => Jc::BOTH, 'spaceBefore' => 100],
            );
            $section->addText('Demikianlah surat keterangan ini kami buat untuk dapat dipergunakan sebagaimana mestinya.', [], ['alignment' => Jc::BOTH, 'spaceBefore' => 80]);
        } else {
            $section->addText('LURAH TOBEKGODANG KECAMATAN BINAWIDYA KOTA PEKANBARU, dengan ini menerangkan bahwa :', [], ['alignment' => Jc::BOTH]);
            $this->addKeyValueTable($section, [
                ['Nama', $data['nama']],
                ['Tempat/Tgl Lahir', $data['ttl']],
                ['Jenis Kelamin', $data['jenis_kelamin_label']],
                ['Agama', $data['agama']],
                ['Pekerjaan', $data['pekerjaan']],
                ['Nomor NIK/KK', "{$data['nik']} / {$data['nokk']}"],
                ['Alamat', "{$data['alamat']}\nKel. {$data['kelurahan_ktp']} Kec. {$data['kecamatan_ktp']}"],
            ]);

            if ($variant === 'instansi') {
                $label = $viewData['instansiLabel'];
                $section->addText("Nama tersebut di atas benar memiliki {$label} :", [], ['spaceBefore' => 80]);
                $this->addKeyValueTable($section, [
                    ["Nama {$label}", $data['nama_instansi']],
                    ["Alamat {$label}", $data['alamat_instansi']],
                ]);
                $section->addText(
                    'Berdasarkan Peraturan Daerah Kota Pekanbaru Nomor 2 Tahun 2020 tentang Penataan Kecamatan di Kota Pekanbaru. '.
                    "Benar {$label} {$data['nama_instansi']} tersebut berdomisili di {$data['alamat_instansi']} RT. {$data['rt']} RW. {$data['rw']} Kelurahan Tobekgodang Kecamatan Binawidya Kota Pekanbaru. ".
                    "Sesuai Surat Keterangan RT. {$data['rt']} RW. {$data['rw']} Nomor: {$data['nomor_surat_rt']} tanggal {$data['tanggal_surat_rt_formatted']}. ".
                    "Surat keterangan ini digunakan untuk Persyaratan Pengurusan {$data['keperluan']}.",
                    [],
                    ['alignment' => Jc::BOTH, 'spaceBefore' => 80],
                );
                $section->addText("Pada prinsipnya kami tidak keberatan memberikan izin {$label} dengan ketentuan sebagai berikut :", [], ['spaceBefore' => 80]);
                $section->addListItem('Yang bersangkutan dapat menjaga kebersihan, keindahan dan ketertiban (K – 3) dalam menjalankan usaha.');
                $section->addListItem('Yang bersangkutan bekerja sama dengan Lurah setempat dalam menjaga kebersihan lingkungan.');
                $section->addListItem('Yang bersangkutan telah melunasi Pajak Bumi dan Bangunan (PBB) tahun terakhir.');
                $section->addText('Demikian disampaikan dan terima kasih.', [], ['spaceBefore' => 80]);
            } elseif ($variant === 'domisili') {
                $section->addText(
                    "Berdasarkan Surat Pengantar RT. {$data['rt']} RW. {$data['rw']} Kelurahan Tobekgodang Kecamatan Binawidya Kota Pekanbaru. ".
                    "Nama yang tersebut di atas benar berdomisili tempat tinggal di {$data['alamat_domisili']} RT. {$data['rt']} RW. {$data['rw']} Kelurahan Tobekgodang Kecamatan Binawidya Kota Pekanbaru. ".
                    "Surat keterangan ini digunakan untuk Persyaratan {$data['keperluan']}.",
                    [],
                    ['alignment' => Jc::BOTH, 'spaceBefore' => 80],
                );
                $section->addText('Demikianlah surat keterangan ini kami buat untuk dapat dipergunakan sebagaimana mestinya.', [], ['alignment' => Jc::BOTH, 'spaceBefore' => 80]);
            } elseif ($variant === 'meninggal') {
                $section->addText(
                    "Berdasarkan Surat pernyataan pelapor dan Pengantar RT. {$data['rt']} RW. {$data['rw']} tanggal {$data['tanggal_surat_rt_formatted']}. ".
                    "Nama yang tersebut di atas benar berdomisili di {$data['alamat_domisili']} RT. {$data['rt']} RW. {$data['rw']} Kelurahan Tobekgodang Kecamatan Binawidya Kota Pekanbaru. ".
                    "Benar yang bersangkutan telah meninggal dunia pada hari {$data['hari_meninggal']}, tanggal {$data['tanggal_meninggal_formatted']}.",
                    [],
                    ['alignment' => Jc::BOTH, 'spaceBefore' => 80],
                );
                $section->addText('Demikianlah surat keterangan ini kami buat untuk dapat dipergunakan sebagaimana mestinya.', [], ['alignment' => Jc::BOTH, 'spaceBefore' => 80]);
            } elseif ($variant === 'orang_sama') {
                $secondDateClause = $data['tanggal_dokumen_kedua_formatted'] !== '-' ? " tanggal {$data['tanggal_dokumen_kedua_formatted']}" : '';
                $section->addText(
                    "Berdasarkan pernyataan yang bersangkutan dan Surat Pengantar RT. {$data['rt']} RW. {$data['rw']} Kelurahan Tobekgodang Kecamatan Binawidya Kota Pekanbaru. ".
                    "Terdapat perbedaan {$data['jenis_perbedaan']}, pada {$data['dokumen_pertama']} tertulis {$data['tertulis_pertama']} ".
                    "sedangkan pada {$data['dokumen_kedua']}{$secondDateClause} tertulis {$data['tertulis_kedua']}. ".
                    "Perbedaan tersebut adalah orang yang sama. Surat keterangan ini digunakan untuk Persyaratan {$data['keperluan']}.",
                    [],
                    ['alignment' => Jc::BOTH, 'spaceBefore' => 80],
                );
                $section->addText('Demikianlah surat keterangan ini kami buat untuk dapat dipergunakan sebagaimana mestinya.', [], ['alignment' => Jc::BOTH, 'spaceBefore' => 80]);
            } else {
                $section->addText(
                    "Berdasarkan Surat Pengantar RT. {$data['rt']} RW. {$data['rw']} Kelurahan Tobekgodang Kecamatan Binawidya Kota Pekanbaru. ".
                    "Nama yang tersebut di atas benar berdomisili di {$data['alamat_domisili']} RT. {$data['rt']} RW. {$data['rw']} Kelurahan Tobekgodang Kecamatan Binawidya Kota Pekanbaru. ".
                    "Benar nama yang tersebut di atas {$viewData['statementPhrase']}. ".
                    "Surat keterangan ini digunakan untuk Persyaratan Pengurusan {$data['keperluan']}.",
                    [],
                    ['alignment' => Jc::BOTH, 'spaceBefore' => 80],
                );
                $section->addText('Demikianlah surat keterangan ini kami buat untuk dapat dipergunakan sebagaimana mestinya.', [], ['alignment' => Jc::BOTH, 'spaceBefore' => 80]);
            }
        }

        if ($viewData['isDraft']) {
            $section->addText(
                '*** DRAF — BELUM DISAHKAN / TIDAK BERLAKU SEBAGAI SURAT RESMI ***',
                ['bold' => true, 'size' => 10, 'color' => 'B91C1C'],
                ['alignment' => Jc::CENTER, 'spaceAfter' => 100],
            );
        }

        $section->addTextBreak(1);
        $sigTable = $section->addTable(['borderSize' => 0, 'cellMargin' => 20]);
        $sigRow = $sigTable->addRow();
        $sigRow->addCell(5000);
        $sigCell = $sigRow->addCell(4600);
        $sigCell->addText('Pekanbaru, '.$viewData['issueDateFormatted'], ['size' => 10.5], ['spaceAfter' => 20]);
        if ($viewData['isDraft']) {
            $sigCell->addText('DRAF — BELUM DISAHKAN', ['bold' => true, 'size' => 10, 'color' => 'B91C1C'], ['spaceAfter' => 20]);
            $sigCell->addTextBreak(2);
            $sigCell->addText('(Menunggu persetujuan & TTE Lurah)', ['italic' => true, 'size' => 9.5, 'color' => '666666']);
        } else {
            $sigCell->addText('An. Camat Binawidya,', ['size' => 10.5], ['spaceAfter' => 20]);
            $sigCell->addText('Ditandatangani Secara Elektronik Oleh:', ['size' => 9], ['spaceAfter' => 20]);
            $sigCell->addText($viewData['lurahTitle'] !== '' ? $viewData['lurahTitle'] : '${jabatan_pengirim}', ['size' => 10.5], ['spaceAfter' => 20]);
            $sigCell->addTextBreak(2);
            $sigCell->addText('${ttd_pengirim}', ['size' => 9, 'color' => '666666'], ['spaceAfter' => 20]);
            $sigCell->addText($viewData['lurahName'] !== '' ? $viewData['lurahName'] : '${nama_pengirim}', ['bold' => true, 'underline' => 'single', 'size' => 10.5]);
        }

        $writer = IOFactory::createWriter($phpWord, 'Word2007');
        $writer->save($filePath);
    }

    /**
     * Build normalized view data shared by PDF and DOCX renderers.
     *
     * @return array<string, mixed>
     */
    public function buildViewData(PengajuanSurat $application): array
    {
        $application->loadMissing('jenisSurat:id,name');
        $letterName = $application->jenisSurat?->name ?? 'Surat Keterangan';
        $template = SuratTemplateRegistry::resolveByName($letterName);
        $raw = is_array($application->data_pemohon) ? $application->data_pemohon : [];
        $issueDate = CarbonImmutable::instance($application->submitted_at ?? $application->updated_at ?? now());

        $val = function (string $key, string $fallback = '-') use ($raw): string {
            if (! isset($raw[$key]) || trim((string) $raw[$key]) === '') {
                return $fallback;
            }

            // Neutralize Srikandi/TTE placeholders inside user-supplied fields
            return str_replace('${', "$\u{200B}{", trim((string) $raw[$key]));
        };

        $genderLabel = fn (?string $code): string => match (strtoupper(trim((string) $code))) {
            'L' => 'Laki-laki',
            'P' => 'Perempuan',
            default => '-',
        };

        $formatDate = function (string $key): string {
            $rawDate = trim((string) ($key !== '' ? $key : ''));
            if ($rawDate === '' || $rawDate === '-') {
                return '-';
            }

            try {
                return CarbonImmutable::parse($rawDate)->locale('id')->translatedFormat('d F Y');
            } catch (Throwable) {
                return $rawDate;
            }
        };

        $combineTtl = fn (string $placeKey, string $dateKey): string => ($val($placeKey) !== '-' ? $val($placeKey) : '-')
            .', '.$formatDate($val($dateKey, ''));

        $logoPath = public_path('favicon.png');
        $logoDataUri = is_file($logoPath)
            ? 'data:image/png;base64,'.base64_encode((string) file_get_contents($logoPath))
            : null;

        $isApproved = $application->status === PengajuanSurat::STATUS_APPROVED;

        return [
            'isDraft' => ! $isApproved,
            'documentTitle' => $template['document_title'] ?? strtoupper($letterName),
            'variant' => $template['variant'] ?? 'umum',
            'statementPhrase' => $template['statement_phrase'] ?? '',
            'instansiLabel' => $template['instansi_label'] ?? 'Usaha',
            'officialNumber' => $isApproved
                ? SuratTemplateRegistry::formatOfficialNumber(
                    $application->nomor_surat,
                    $letterName,
                    $issueDate,
                    $application->id,
                )
                : '(Draf — belum bernomor resmi)',
            'issueDateFormatted' => $issueDate->locale('id')->translatedFormat('d F Y'),
            'kelurahanAddress' => (string) config('services.kelurahan.address', 'Jalan Damai No. 22 – Jl. H.R. Soebrantas'),
            'postalCode' => (string) config('services.kelurahan.postal_code', '28297'),
            'lurahTitle' => (string) config('services.kelurahan.lurah_title', 'Lurah Tobekgodang'),
            'lurahName' => trim((string) config('services.kelurahan.lurah_name', '')),
            'logoDataUri' => $logoDataUri,
            'data' => [
                'nama' => $val('nama'),
                'nik' => $val('nik'),
                'nokk' => $val('nokk'),
                'ttl' => $combineTtl('tempat_lahir', 'tanggal_lahir'),
                'jenis_kelamin_label' => $genderLabel($raw['jenis_kelamin'] ?? null),
                'agama' => $val('agama'),
                'pekerjaan' => $val('pekerjaan'),
                'alamat' => $val('alamat'),
                'kelurahan_ktp' => $val('kelurahan_ktp', 'Tobekgodang'),
                'kecamatan_ktp' => $val('kecamatan_ktp', 'Binawidya'),
                'rt' => $val('rt'),
                'rw' => $val('rw'),
                'alamat_domisili' => $val('alamat_domisili', $val('alamat')),
                'keperluan' => $val('keperluan', $val('tujuan_surat')),
                'nama_instansi' => $val('nama_instansi'),
                'alamat_instansi' => $val('alamat_instansi'),
                'nomor_surat_rt' => $val('nomor_surat_rt'),
                'tanggal_surat_rt_formatted' => $formatDate($val('tanggal_surat_rt', '')),
                'nama_anak' => $val('nama_anak'),
                'ttl_anak' => $combineTtl('tempat_lahir_anak', 'tanggal_lahir_anak'),
                'jenis_kelamin_anak_label' => $genderLabel($raw['jenis_kelamin_anak'] ?? null),
                'agama_anak' => $val('agama_anak'),
                'anak_ke' => $val('anak_ke'),
                'nama_ayah' => $val('nama_ayah'),
                'nik_ayah' => $val('nik_ayah'),
                'ttl_ayah' => $combineTtl('tempat_lahir_ayah', 'tanggal_lahir_ayah'),
                'kewarganegaraan_ayah' => $val('kewarganegaraan_ayah', 'Indonesia'),
                'agama_ayah' => $val('agama_ayah'),
                'pekerjaan_ayah' => $val('pekerjaan_ayah'),
                'alamat_ayah' => $val('alamat_ayah'),
                'nama_ibu' => $val('nama_ibu'),
                'nik_ibu' => $val('nik_ibu'),
                'ttl_ibu' => $combineTtl('tempat_lahir_ibu', 'tanggal_lahir_ibu'),
                'kewarganegaraan_ibu' => $val('kewarganegaraan_ibu', 'Indonesia'),
                'agama_ibu' => $val('agama_ibu'),
                'pekerjaan_ibu' => $val('pekerjaan_ibu'),
                'alamat_ibu' => $val('alamat_ibu'),
                'hari_meninggal' => $val('hari_meninggal'),
                'tanggal_meninggal_formatted' => $formatDate($val('tanggal_meninggal', '')),
                'tempat_meninggal' => $val('tempat_meninggal'),
                'jenis_perbedaan' => $val('jenis_perbedaan'),
                'dokumen_pertama' => $val('dokumen_pertama'),
                'tertulis_pertama' => $val('tertulis_pertama'),
                'dokumen_kedua' => $val('dokumen_kedua'),
                'tanggal_dokumen_kedua_formatted' => $formatDate($val('tanggal_dokumen_kedua', '')),
                'tertulis_kedua' => $val('tertulis_kedua'),
                'status_perkawinan' => $val('status_perkawinan'),
                'beristri_ke' => $val('beristri_ke'),
                'nama_pasangan_terdahulu' => $val('nama_pasangan_terdahulu'),
                'alm_nama' => $val('alm_nama'),
                'alm_jenis_kelamin_label' => $genderLabel($raw['alm_jenis_kelamin'] ?? null),
                'alm_ttl' => $combineTtl('alm_tempat_lahir', 'alm_tanggal_lahir'),
                'alm_agama' => $val('alm_agama'),
                'alm_kewarganegaraan' => $val('alm_kewarganegaraan', 'Indonesia'),
                'alm_pekerjaan' => $val('alm_pekerjaan'),
                'alm_alamat' => $val('alm_alamat'),
                'pasangan_nama' => $val('pasangan_nama'),
                'pasangan_jenis_kelamin_label' => $genderLabel($raw['pasangan_jenis_kelamin'] ?? null),
                'pasangan_ttl' => $combineTtl('pasangan_tempat_lahir', 'pasangan_tanggal_lahir'),
                'pasangan_agama' => $val('pasangan_agama'),
                'pasangan_kewarganegaraan' => $val('pasangan_kewarganegaraan', 'Indonesia'),
                'pasangan_pekerjaan' => $val('pasangan_pekerjaan'),
                'pasangan_alamat' => $val('pasangan_alamat'),
            ],
        ];
    }

    /**
     * @param  Section  $section
     * @param  array<int, array{0: string, 1: string}>  $rows
     */
    private function addKeyValueTable($section, array $rows, int $labelWidth = 3100): void
    {
        $table = $section->addTable(['borderSize' => 0, 'cellMargin' => 20]);

        foreach ($rows as [$label, $value]) {
            $row = $table->addRow();
            $row->addCell($labelWidth)->addText($label, ['size' => 10.5], ['spaceAfter' => 20]);
            $row->addCell(220)->addText(':', ['size' => 10.5], ['spaceAfter' => 20]);
            $row->addCell(6200)->addText($value, ['size' => 10.5], ['spaceAfter' => 20]);
        }
    }
}
