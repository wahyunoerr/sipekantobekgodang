<?php

namespace App\Support;

class FormulirPengantarRegistry
{
    /**
     * All 6 official blank RT/RW referral forms available for direct download.
     *
     * @return array<int, array{slug: string, title: string, description: string, filename: string, url: string, size_label: string, for_letters: array<int, string>}>
     */
    public static function all(): array
    {
        return [
            [
                'slug' => 'pengantar-domisili',
                'title' => 'Pengantar Domisili',
                'description' => 'Formulir pengantar RT/RW untuk pengajuan Surat Keterangan Domisili tempat tinggal, kantor, usaha, maupun yayasan.',
                'filename' => 'pengantar-domisili.docx',
                'url' => '/downloads/formulir-pengantar/pengantar-domisili.docx',
                'size_label' => '40 KB',
                'for_letters' => [
                    'Surat Keterangan Domisili',
                    'Surat Keterangan Domisili Kantor',
                    'Surat Keterangan Domisili Usaha',
                    'Surat Keterangan Domisili Yayasan',
                ],
            ],
            [
                'slug' => 'pengantar-belum-pernah-menikah',
                'title' => 'Pengantar Belum Pernah Menikah',
                'description' => 'Formulir pengantar RT/RW untuk menerangkan bahwa warga berstatus belum pernah menikah.',
                'filename' => 'pengantar-belum-pernah-menikah.docx',
                'url' => '/downloads/formulir-pengantar/pengantar-belum-pernah-menikah.docx',
                'size_label' => '21 KB',
                'for_letters' => [
                    'Surat Keterangan Belum Pernah Menikah',
                ],
            ],
            [
                'slug' => 'pengantar-tidak-mampu',
                'title' => 'Pengantar Keterangan Tidak Mampu',
                'description' => 'Formulir pengantar RT/RW untuk pengajuan Surat Keterangan Tidak Mampu (SKTM).',
                'filename' => 'pengantar-keterangan-tidak-mampu.docx',
                'url' => '/downloads/formulir-pengantar/pengantar-keterangan-tidak-mampu.docx',
                'size_label' => '37 KB',
                'for_letters' => [
                    'Surat Keterangan Tidak Mampu',
                ],
            ],
            [
                'slug' => 'pengantar-kematian',
                'title' => 'Pengantar Kematian',
                'description' => 'Formulir pengantar RT/RW untuk pengajuan Surat Keterangan Meninggal Dunia dan Model N6.',
                'filename' => 'pengantar-kematian.docx',
                'url' => '/downloads/formulir-pengantar/pengantar-kematian.docx',
                'size_label' => '37 KB',
                'for_letters' => [
                    'Surat Keterangan Meninggal Dunia',
                    'Surat Pengantar Nikah N6 (Cerai Mati)',
                ],
            ],
            [
                'slug' => 'pengantar-nikah',
                'title' => 'Pengantar Nikah',
                'description' => 'Formulir pengantar RT/RW untuk pengajuan Surat Pengantar Perkawinan (Model N1).',
                'filename' => 'pengantar-nikah.docx',
                'url' => '/downloads/formulir-pengantar/pengantar-nikah.docx',
                'size_label' => '30 KB',
                'for_letters' => [
                    'Surat Pengantar Nikah N1',
                ],
            ],
            [
                'slug' => 'pengantar-keterangan-umum',
                'title' => 'Pengantar Keterangan Umum',
                'description' => 'Formulir pengantar RT/RW serbaguna untuk keterangan belum memiliki rumah, tidak bekerja, duda, janda, kelahiran, dan orang yang sama.',
                'filename' => 'pengantar-keterangan-umum.docx',
                'url' => '/downloads/formulir-pengantar/pengantar-keterangan-umum.docx',
                'size_label' => '37 KB',
                'for_letters' => [
                    'Surat Keterangan Belum Memiliki Rumah',
                    'Surat Keterangan Duda',
                    'Surat Keterangan Janda',
                    'Surat Keterangan Kelahiran',
                    'Surat Keterangan Orang yang Sama',
                    'Surat Keterangan Tidak Bekerja',
                ],
            ],
        ];
    }

    /**
     * Resolve the matching blank RT/RW referral form for a given letter type name.
     *
     * @return array{slug: string, title: string, description: string, filename: string, url: string, size_label: string, for_letters: array<int, string>}|null
     */
    public static function resolveForLetter(?string $letterTypeName): ?array
    {
        if ($letterTypeName === null || trim($letterTypeName) === '') {
            return null;
        }

        $target = mb_strtolower(trim($letterTypeName));

        foreach (self::all() as $form) {
            foreach ($form['for_letters'] as $letterName) {
                if (mb_strtolower($letterName) === $target) {
                    return $form;
                }
            }
        }

        return null;
    }
}
