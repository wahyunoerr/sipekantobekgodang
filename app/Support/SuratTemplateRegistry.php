<?php

namespace App\Support;

use Carbon\CarbonInterface;

class SuratTemplateRegistry
{
    public const RELIGION_OPTIONS = [
        'Islam',
        'Kristen Protestan',
        'Katolik',
        'Hindu',
        'Buddha',
        'Khonghucu',
    ];

    public const GENDER_OPTIONS = [
        ['value' => 'L', 'label' => 'Laki-laki'],
        ['value' => 'P', 'label' => 'Perempuan'],
    ];

    public const DAY_OPTIONS = [
        'Senin',
        'Selasa',
        'Rabu',
        'Kamis',
        'Jumat',
        'Sabtu',
        'Minggu',
    ];

    public const MARITAL_STATUS_OPTIONS = [
        'Jejaka',
        'Duda',
        'Beristri',
        'Perawan',
        'Janda',
    ];

    /**
     * All 15 official Kelurahan Tobekgodang letter templates.
     *
     * @return array<string, array<string, mixed>>
     */
    public static function all(): array
    {
        $commonRtRwDomisiliPurpose = [
            self::field('rt', 'RT', 'text', true, 'Contoh: 001', null, 'Surat Pengantar & Domisili', 10),
            self::field('rw', 'RW', 'text', true, 'Contoh: 005', null, 'Surat Pengantar & Domisili', 10),
            self::field('alamat_domisili', 'Alamat Domisili', 'textarea', true, 'Jalan/Gang tempat tinggal saat ini', null, 'Surat Pengantar & Domisili', 500),
            self::field('keperluan', 'Keperluan / Persyaratan Pengurusan', 'text', true, 'Contoh: Persyaratan Bank / Pekerjaan / Beasiswa', null, 'Keperluan Surat', 500),
        ];

        $instansiFields = fn (string $label): array => [
            self::field('nama_instansi', "Nama {$label}", 'text', true, "Contoh: {$label} Maju Bersama", null, "Data {$label}", 255),
            self::field('alamat_instansi', "Alamat {$label}", 'textarea', true, "Alamat lengkap {$label}", null, "Data {$label}", 500),
            self::field('rt', 'RT', 'text', true, 'Contoh: 001', null, 'Surat Pengantar RT/RW', 10),
            self::field('rw', 'RW', 'text', true, 'Contoh: 005', null, 'Surat Pengantar RT/RW', 10),
            self::field('nomor_surat_rt', 'Nomor Surat Keterangan RT', 'text', true, 'Nomor surat pengantar dari RT/RW', null, 'Surat Pengantar RT/RW', 100),
            self::field('tanggal_surat_rt', 'Tanggal Surat Keterangan RT', 'date', true, '', null, 'Surat Pengantar RT/RW'),
            self::field('keperluan', 'Keperluan / Persyaratan Pengurusan', 'text', true, 'Contoh: Pengurusan NIB / Izin / Rekening', null, 'Keperluan Surat', 500),
        ];

        return [
            'surat keterangan belum memiliki rumah' => [
                'name' => 'Surat Keterangan Belum Memiliki Rumah',
                'document_title' => 'SURAT KETERANGAN',
                'code_path' => 'S.Ket/PEM/BW-TG',
                'variant' => 'umum',
                'statement_phrase' => 'BELUM MEMILIKI RUMAH',
                'extra_fields' => $commonRtRwDomisiliPurpose,
            ],
            'surat keterangan belum pernah menikah' => [
                'name' => 'Surat Keterangan Belum Pernah Menikah',
                'document_title' => 'SURAT KETERANGAN',
                'code_path' => 'S.Ket/PEM/BW-TG',
                'variant' => 'umum',
                'statement_phrase' => 'BELUM PERNAH MENIKAH',
                'extra_fields' => $commonRtRwDomisiliPurpose,
            ],
            'surat keterangan domisili' => [
                'name' => 'Surat Keterangan Domisili',
                'document_title' => 'SURAT KETERANGAN DOMISILI',
                'code_path' => 'S.Ket/PEM/BW-TG',
                'variant' => 'domisili',
                'statement_phrase' => '',
                'extra_fields' => [
                    self::field('kelurahan_ktp', 'Kelurahan (sesuai KTP)', 'text', true, 'Contoh: Tobekgodang', null, 'Wilayah KTP Asal', 100),
                    self::field('kecamatan_ktp', 'Kecamatan (sesuai KTP)', 'text', true, 'Contoh: Binawidya', null, 'Wilayah KTP Asal', 100),
                    ...$commonRtRwDomisiliPurpose,
                ],
            ],
            'surat keterangan domisili kantor' => [
                'name' => 'Surat Keterangan Domisili Kantor',
                'document_title' => 'SURAT KETERANGAN DOMISILI KANTOR',
                'code_path' => 'S.Ket/PMK/BW-TG',
                'variant' => 'instansi',
                'instansi_label' => 'Kantor',
                'extra_fields' => $instansiFields('Kantor'),
            ],
            'surat keterangan domisili usaha' => [
                'name' => 'Surat Keterangan Domisili Usaha',
                'document_title' => 'SURAT KETERANGAN DOMISILI USAHA',
                'code_path' => 'S.Ket/PMK/BW-TG',
                'variant' => 'instansi',
                'instansi_label' => 'Usaha',
                'extra_fields' => $instansiFields('Usaha'),
            ],
            'surat keterangan domisili yayasan' => [
                'name' => 'Surat Keterangan Domisili Yayasan',
                'document_title' => 'SURAT KETERANGAN DOMISILI YAYASAN',
                'code_path' => 'S.Ket/PMK/BW-TG',
                'variant' => 'instansi',
                'instansi_label' => 'Yayasan',
                'extra_fields' => $instansiFields('Yayasan'),
            ],
            'surat keterangan duda' => [
                'name' => 'Surat Keterangan Duda',
                'document_title' => 'SURAT KETERANGAN DUDA',
                'code_path' => 'S.Ket/UMUM/BW-TG',
                'variant' => 'umum',
                'statement_phrase' => 'Berstatus Duda',
                'extra_fields' => $commonRtRwDomisiliPurpose,
            ],
            'surat keterangan janda' => [
                'name' => 'Surat Keterangan Janda',
                'document_title' => 'SURAT KETERANGAN JANDA',
                'code_path' => 'S.Ket/UMUM/BW-TG',
                'variant' => 'umum',
                'statement_phrase' => 'Berstatus Janda',
                'extra_fields' => $commonRtRwDomisiliPurpose,
            ],
            'surat keterangan kelahiran' => [
                'name' => 'Surat Keterangan Kelahiran',
                'document_title' => 'SURAT KETERANGAN KELAHIRAN',
                'code_path' => 'S.Ket/PEM/BW-TG',
                'variant' => 'kelahiran',
                'extra_fields' => [
                    self::field('nama_anak', 'Nama Anak', 'text', true, 'Nama lengkap anak', null, 'Data Anak', 255),
                    self::field('tempat_lahir_anak', 'Tempat Lahir Anak', 'text', true, 'Contoh: Pekanbaru', null, 'Data Anak', 255),
                    self::field('tanggal_lahir_anak', 'Tanggal Lahir Anak', 'date', true, '', null, 'Data Anak'),
                    self::field('jenis_kelamin_anak', 'Jenis Kelamin Anak', 'select', true, '', self::GENDER_OPTIONS, 'Data Anak'),
                    self::field('agama_anak', 'Agama Anak', 'select', true, '', self::simpleOptions(self::RELIGION_OPTIONS), 'Data Anak'),
                    self::field('anak_ke', 'Anak ke-', 'text', true, 'Contoh: 1 (Pertama)', null, 'Data Anak', 50),
                    self::field('nama_ayah', 'Nama Ayah', 'text', true, 'Nama lengkap ayah', null, 'Data Orang Tua', 255),
                    self::field('nama_ibu', 'Nama Ibu', 'text', true, 'Nama lengkap ibu', null, 'Data Orang Tua', 255),
                    self::field('rt', 'RT', 'text', true, 'Contoh: 001', null, 'Surat Pengantar & Domisili', 10),
                    self::field('rw', 'RW', 'text', true, 'Contoh: 005', null, 'Surat Pengantar & Domisili', 10),
                    self::field('tanggal_surat_rt', 'Tanggal Surat Pengantar RT/RW', 'date', true, '', null, 'Surat Pengantar & Domisili'),
                    self::field('alamat_domisili', 'Alamat Domisili', 'textarea', true, 'Alamat lengkap di Kel. Tobekgodang', null, 'Surat Pengantar & Domisili', 500),
                ],
            ],
            'surat keterangan meninggal dunia' => [
                'name' => 'Surat Keterangan Meninggal Dunia',
                'document_title' => 'SURAT KETERANGAN MENINGGAL DUNIA',
                'code_path' => 'S.Ket/PEM/BW-TG',
                'variant' => 'meninggal',
                'extra_fields' => [
                    self::field('rt', 'RT', 'text', true, 'Contoh: 001', null, 'Surat Pengantar & Domisili', 10),
                    self::field('rw', 'RW', 'text', true, 'Contoh: 005', null, 'Surat Pengantar & Domisili', 10),
                    self::field('tanggal_surat_rt', 'Tanggal Surat Pengantar RT/RW', 'date', true, '', null, 'Surat Pengantar & Domisili'),
                    self::field('alamat_domisili', 'Alamat Domisili Almarhum/Almarhumah', 'textarea', true, 'Alamat lengkap di Kel. Tobekgodang', null, 'Surat Pengantar & Domisili', 500),
                    self::field('hari_meninggal', 'Hari Meninggal', 'select', true, '', self::simpleOptions(self::DAY_OPTIONS), 'Data Kematian'),
                    self::field('tanggal_meninggal', 'Tanggal Meninggal', 'date', true, '', null, 'Data Kematian'),
                ],
            ],
            'surat keterangan orang yang sama' => [
                'name' => 'Surat Keterangan Orang yang Sama',
                'document_title' => 'SURAT KETERANGAN',
                'code_path' => 'S.Ket/UMUM/BW-TG',
                'variant' => 'orang_sama',
                'extra_fields' => [
                    self::field('rt', 'RT', 'text', true, 'Contoh: 001', null, 'Surat Pengantar RT/RW', 10),
                    self::field('rw', 'RW', 'text', true, 'Contoh: 005', null, 'Surat Pengantar RT/RW', 10),
                    self::field('jenis_perbedaan', 'Jenis Perbedaan Data', 'text', true, 'Contoh: Nama / Tanggal Lahir', null, 'Detail Perbedaan Dokumen', 255),
                    self::field('dokumen_pertama', 'Dokumen Pertama', 'text', true, 'Contoh: KTP / KK', null, 'Detail Perbedaan Dokumen', 255),
                    self::field('tertulis_pertama', 'Tertulis pada Dokumen Pertama', 'text', true, 'Isi yang tertulis di dokumen pertama', null, 'Detail Perbedaan Dokumen', 255),
                    self::field('dokumen_kedua', 'Dokumen Kedua', 'text', true, 'Contoh: Ijazah / Akta Kelahiran', null, 'Detail Perbedaan Dokumen', 255),
                    self::field('tanggal_dokumen_kedua', 'Tanggal Dokumen Kedua', 'date', false, '', null, 'Detail Perbedaan Dokumen'),
                    self::field('tertulis_kedua', 'Tertulis pada Dokumen Kedua', 'text', true, 'Isi yang tertulis di dokumen kedua', null, 'Detail Perbedaan Dokumen', 255),
                    self::field('keperluan', 'Keperluan / Persyaratan', 'text', true, 'Contoh: Administrasi Bank / Pensiun', null, 'Keperluan Surat', 500),
                ],
            ],
            'surat keterangan tidak bekerja' => [
                'name' => 'Surat Keterangan Tidak Bekerja',
                'document_title' => 'SURAT KETERANGAN',
                'code_path' => 'S.Ket/PEM/BW-TG',
                'variant' => 'umum',
                'statement_phrase' => 'TIDAK BEKERJA/ TIDAK BERPENGHASILAN',
                'extra_fields' => $commonRtRwDomisiliPurpose,
            ],
            'surat keterangan tidak mampu' => [
                'name' => 'Surat Keterangan Tidak Mampu',
                'document_title' => 'SURAT KETERANGAN TIDAK MAMPU',
                'code_path' => 'S.KTM/KESOS/BW-TG',
                'variant' => 'umum',
                'statement_phrase' => 'GOLONGAN KELUARGA TIDAK MAMPU',
                'extra_fields' => $commonRtRwDomisiliPurpose,
            ],
            'surat pengantar nikah n1' => [
                'name' => 'Surat Pengantar Nikah N1',
                'document_title' => 'SURAT PENGANTAR PERKAWINAN',
                'code_path' => 'SPP/BW-TG',
                'variant' => 'n1',
                'extra_fields' => [
                    self::field('status_perkawinan', 'Status Perkawinan', 'select', true, '', self::simpleOptions(self::MARITAL_STATUS_OPTIONS), 'Status Perkawinan'),
                    self::field('beristri_ke', 'Beristri ke- (jika Beristri)', 'text', false, 'Contoh: 2', null, 'Status Perkawinan', 10),
                    self::field('nama_pasangan_terdahulu', 'Nama Istri/Suami Terdahulu (jika Duda/Janda)', 'text', false, 'Kosongkan bila Jejaka/Perawan', null, 'Status Perkawinan', 255),
                    self::field('nama_ayah', 'Nama Lengkap & Alias Ayah', 'text', true, '', null, 'Data Ayah', 255),
                    self::field('nik_ayah', 'NIK Ayah (16 digit)', 'text', true, '16 digit angka', null, 'Data Ayah', 16),
                    self::field('tempat_lahir_ayah', 'Tempat Lahir Ayah', 'text', true, '', null, 'Data Ayah', 255),
                    self::field('tanggal_lahir_ayah', 'Tanggal Lahir Ayah', 'date', true, '', null, 'Data Ayah'),
                    self::field('kewarganegaraan_ayah', 'Kewarganegaraan Ayah', 'text', true, 'Contoh: Indonesia', null, 'Data Ayah', 100),
                    self::field('agama_ayah', 'Agama Ayah', 'select', true, '', self::simpleOptions(self::RELIGION_OPTIONS), 'Data Ayah'),
                    self::field('pekerjaan_ayah', 'Pekerjaan Ayah', 'text', true, '', null, 'Data Ayah', 255),
                    self::field('alamat_ayah', 'Alamat Ayah', 'textarea', true, '', null, 'Data Ayah', 500),
                    self::field('nama_ibu', 'Nama Lengkap & Alias Ibu', 'text', true, '', null, 'Data Ibu', 255),
                    self::field('nik_ibu', 'NIK Ibu (16 digit)', 'text', true, '16 digit angka', null, 'Data Ibu', 16),
                    self::field('tempat_lahir_ibu', 'Tempat Lahir Ibu', 'text', true, '', null, 'Data Ibu', 255),
                    self::field('tanggal_lahir_ibu', 'Tanggal Lahir Ibu', 'date', true, '', null, 'Data Ibu'),
                    self::field('kewarganegaraan_ibu', 'Kewarganegaraan Ibu', 'text', true, 'Contoh: Indonesia', null, 'Data Ibu', 100),
                    self::field('agama_ibu', 'Agama Ibu', 'select', true, '', self::simpleOptions(self::RELIGION_OPTIONS), 'Data Ibu'),
                    self::field('pekerjaan_ibu', 'Pekerjaan Ibu', 'text', true, '', null, 'Data Ibu', 255),
                    self::field('alamat_ibu', 'Alamat Ibu', 'textarea', true, '', null, 'Data Ibu', 500),
                ],
            ],
            'surat pengantar nikah n6 (cerai mati)' => [
                'name' => 'Surat Pengantar Nikah N6 (Cerai Mati)',
                'document_title' => 'SURAT KETERANGAN KEMATIAN',
                'code_path' => 'BW-TG',
                'variant' => 'n6',
                'extra_fields' => [
                    self::field('alm_nama', 'Nama Lengkap & Alias Almarhum/Almarhumah', 'text', true, '', null, 'I. Data yang Meninggal', 255),
                    self::field('alm_jenis_kelamin', 'Jenis Kelamin', 'select', true, '', self::GENDER_OPTIONS, 'I. Data yang Meninggal'),
                    self::field('alm_tempat_lahir', 'Tempat Lahir', 'text', true, '', null, 'I. Data yang Meninggal', 255),
                    self::field('alm_tanggal_lahir', 'Tanggal Lahir', 'date', true, '', null, 'I. Data yang Meninggal'),
                    self::field('alm_agama', 'Agama', 'select', true, '', self::simpleOptions(self::RELIGION_OPTIONS), 'I. Data yang Meninggal'),
                    self::field('alm_kewarganegaraan', 'Warga Negara', 'text', true, 'Contoh: Indonesia', null, 'I. Data yang Meninggal', 100),
                    self::field('alm_pekerjaan', 'Pekerjaan', 'text', false, 'Kosongkan atau "-"', null, 'I. Data yang Meninggal', 255),
                    self::field('alm_alamat', 'Tempat Tinggal Terakhir', 'textarea', false, '', null, 'I. Data yang Meninggal', 500),
                    self::field('tanggal_meninggal', 'Telah Meninggal pada Tanggal', 'date', true, '', null, 'I. Data yang Meninggal'),
                    self::field('tempat_meninggal', 'Meninggal di', 'text', true, 'Contoh: Pekanbaru', null, 'I. Data yang Meninggal', 255),
                    self::field('pasangan_nama', 'Nama Lengkap & Alias Suami/Istri', 'text', true, '', null, 'II. Data Suami/Istri', 255),
                    self::field('pasangan_jenis_kelamin', 'Jenis Kelamin', 'select', true, '', self::GENDER_OPTIONS, 'II. Data Suami/Istri'),
                    self::field('pasangan_tempat_lahir', 'Tempat Lahir', 'text', true, '', null, 'II. Data Suami/Istri', 255),
                    self::field('pasangan_tanggal_lahir', 'Tanggal Lahir', 'date', true, '', null, 'II. Data Suami/Istri'),
                    self::field('pasangan_agama', 'Agama', 'select', true, '', self::simpleOptions(self::RELIGION_OPTIONS), 'II. Data Suami/Istri'),
                    self::field('pasangan_kewarganegaraan', 'Warga Negara', 'text', true, 'Contoh: Indonesia', null, 'II. Data Suami/Istri', 100),
                    self::field('pasangan_pekerjaan', 'Pekerjaan', 'text', true, '', null, 'II. Data Suami/Istri', 255),
                    self::field('pasangan_alamat', 'Tempat Tinggal', 'textarea', true, '', null, 'II. Data Suami/Istri', 500),
                ],
            ],
        ];
    }

    /**
     * Resolve template schema by letter type name (case-insensitive).
     *
     * @return array<string, mixed>|null
     */
    public static function resolveByName(?string $letterTypeName): ?array
    {
        if ($letterTypeName === null || trim($letterTypeName) === '') {
            return null;
        }

        $normalized = mb_strtolower(trim($letterTypeName));
        $templates = self::all();

        if (isset($templates[$normalized])) {
            return $templates[$normalized];
        }

        return null;
    }

    /**
     * Return unique allowlisted extra field keys across all templates.
     *
     * @return array<int, string>
     */
    public static function allExtraFieldKeys(): array
    {
        $keys = [];

        foreach (self::all() as $template) {
            foreach ($template['extra_fields'] as $field) {
                $keys[$field['key']] = true;
            }
        }

        return array_keys($keys);
    }

    /**
     * Convert month number (1–12) to Roman numerals used in official surat numbers.
     */
    public static function romanMonth(int $month): string
    {
        return match ($month) {
            1 => 'I',
            2 => 'II',
            3 => 'III',
            4 => 'IV',
            5 => 'V',
            6 => 'VI',
            7 => 'VII',
            8 => 'VIII',
            9 => 'IX',
            10 => 'X',
            11 => 'XI',
            12 => 'XII',
            default => (string) $month,
        };
    }

    /**
     * Format the official letter number matching Kelurahan Tobekgodang templates.
     */
    public static function formatOfficialNumber(?string $existingNumber, ?string $letterTypeName, CarbonInterface $date, int $fallbackId): string
    {
        $template = self::resolveByName($letterTypeName);
        $codePath = $template['code_path'] ?? 'S.Ket/PEM/BW-TG';
        $roman = self::romanMonth((int) $date->format('n'));
        $year = $date->format('Y');

        if ($existingNumber !== null && trim($existingNumber) !== '') {
            $trimmed = trim($existingNumber);
            if (str_contains($trimmed, 'BW-TG')) {
                return $trimmed;
            }

            return "{$trimmed} / {$codePath} / {$roman} / {$year}";
        }

        return sprintf('%03d / %s / %s / %s', $fallbackId, $codePath, $roman, $year);
    }

    /**
     * @param  array<int, array{value: string, label: string}>|null  $options
     * @return array<string, mixed>
     */
    private static function field(
        string $key,
        string $label,
        string $type,
        bool $required,
        string $placeholder = '',
        ?array $options = null,
        string $section = 'Keterangan Tambahan',
        int $maxLength = 255,
    ): array {
        return [
            'key' => $key,
            'label' => $label,
            'type' => $type,
            'required' => $required,
            'placeholder' => $placeholder,
            'options' => $options,
            'section' => $section,
            'max_length' => $maxLength,
        ];
    }

    /**
     * @param  array<int, string>  $values
     * @return array<int, array{value: string, label: string}>
     */
    private static function simpleOptions(array $values): array
    {
        return array_map(
            fn (string $value): array => ['value' => $value, 'label' => $value],
            $values,
        );
    }
}
