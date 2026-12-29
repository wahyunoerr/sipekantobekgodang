<?php

namespace Database\Seeders;

use App\Models\JenisForm;
use App\Models\JenisSurat;
use App\Models\Persyaratan;
use Illuminate\Database\Seeder;

class JenisSuratSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $baseRtRw = ['Fotocopy KTP', 'Fotocopy Kartu Keluarga', 'Surat Keterangan dari RT', 'Surat Keterangan dari RW', 'Foto 3x4 (2 lembar)'];

        $data = [
            [
                'name' => 'Surat Keterangan Belum Memiliki Rumah',
                'form' => 'Surat Keterangan Belum Memiliki Rumah',
                'persyaratan' => $baseRtRw,
            ],
            [
                'name' => 'Surat Keterangan Belum Pernah Menikah',
                'form' => 'Surat Keterangan Belum Pernah Menikah',
                'persyaratan' => $baseRtRw,
            ],
            [
                'name' => 'Surat Keterangan Domisili',
                'form' => 'Surat Keterangan Domisili',
                'persyaratan' => $baseRtRw,
            ],
            [
                'name' => 'Surat Keterangan Domisili Kantor',
                'form' => 'Surat Keterangan Domisili Kantor',
                'persyaratan' => $baseRtRw,
            ],
            [
                'name' => 'Surat Keterangan Domisili Usaha',
                'form' => 'Surat Keterangan Domisili Usaha',
                'persyaratan' => [...$baseRtRw, 'Surat Keterangan Usaha dari RT/RW'],
            ],
            [
                'name' => 'Surat Keterangan Domisili Yayasan',
                'form' => 'Surat Keterangan Domisili Yayasan',
                'persyaratan' => $baseRtRw,
            ],
            [
                'name' => 'Surat Keterangan Duda',
                'form' => 'Surat Keterangan Duda',
                'persyaratan' => $baseRtRw,
            ],
            [
                'name' => 'Surat Keterangan Janda',
                'form' => 'Surat Keterangan Janda',
                'persyaratan' => $baseRtRw,
            ],
            [
                'name' => 'Surat Keterangan Kelahiran',
                'form' => 'Surat Keterangan Kelahiran',
                'persyaratan' => ['Fotocopy KTP', 'Fotocopy Kartu Keluarga', 'Akta Kelahiran', 'Foto 3x4 (2 lembar)'],
            ],
            [
                'name' => 'Surat Keterangan Meninggal Dunia',
                'form' => 'Surat Keterangan Meninggal Dunia',
                'persyaratan' => ['Fotocopy KTP', 'Fotocopy Kartu Keluarga', 'Akta Kematian', 'Foto 3x4 (2 lembar)'],
            ],
            [
                'name' => 'Surat Keterangan Orang yang Sama',
                'form' => 'Surat Keterangan Orang yang Sama',
                'persyaratan' => $baseRtRw,
            ],
            [
                'name' => 'Surat Keterangan Tidak Bekerja',
                'form' => 'Surat Keterangan Tidak Bekerja',
                'persyaratan' => $baseRtRw,
            ],
            [
                'name' => 'Surat Keterangan Tidak Mampu',
                'form' => 'Surat Keterangan Tidak Mampu',
                'persyaratan' => [...$baseRtRw, 'Keterangan Tidak Mampu dari RT/RW'],
            ],
            [
                'name' => 'Surat Pengantar Nikah N1',
                'form' => 'Surat Pengantar Nikah N1',
                'persyaratan' => ['Fotocopy KTP', 'Fotocopy Kartu Keluarga', 'Surat Keterangan Menikah dari KUA', 'Foto 3x4 (2 lembar)'],
            ],
            [
                'name' => 'Surat Pengantar Nikah N6 (Cerai Mati)',
                'form' => 'Surat Pengantar Nikah N6 (Cerai Mati)',
                'persyaratan' => ['Fotocopy KTP', 'Fotocopy Kartu Keluarga', 'Akta Kematian', 'Foto 3x4 (2 lembar)'],
            ],
        ];

        foreach ($data as $item) {
            $jenisForm = JenisForm::where('name', $item['form'])->first();
            $jenisSurat = JenisSurat::firstOrCreate(
                ['name' => $item['name']],
                ['form_id' => $jenisForm?->id],
            );

            $persyaratanIds = Persyaratan::whereIn('name', $item['persyaratan'])->pluck('id');
            $jenisSurat->persyaratans()->sync($persyaratanIds);
        }
    }
}
