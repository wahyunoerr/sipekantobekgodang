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
        $data = [
            [
                'name' => 'Surat Keterangan Domisili',
                'form' => 'Surat Keterangan Domisili',
                'persyaratan' => ['Fotocopy KTP', 'Fotocopy Kartu Keluarga', 'Surat Keterangan dari RT', 'Surat Keterangan dari RW', 'Foto 3x4 (2 lembar)'],
            ],
            [
                'name' => 'Surat Keterangan Tidak Mampu',
                'form' => 'Surat Keterangan Tidak Mampu',
                'persyaratan' => ['Fotocopy KTP', 'Fotocopy Kartu Keluarga', 'Surat Keterangan dari RT', 'Surat Keterangan dari RW', 'Keterangan Tidak Mampu dari RT/RW', 'Foto 3x4 (2 lembar)'],
            ],
            [
                'name' => 'Surat Keterangan Usaha',
                'form' => 'Surat Keterangan Usaha',
                'persyaratan' => ['Fotocopy KTP', 'Fotocopy Kartu Keluarga', 'Surat Keterangan dari RT', 'Surat Keterangan dari RW', 'Surat Keterangan Usaha dari RT/RW', 'Foto 3x4 (2 lembar)'],
            ],
            [
                'name' => 'Surat Keterangan Pindah',
                'form' => 'Surat Keterangan Pindah',
                'persyaratan' => ['Fotocopy KTP', 'Fotocopy Kartu Keluarga', 'Surat Keterangan Domisili dari Kelurahan', 'Surat Keterangan Pindah dari Kelurahan Asal', 'Foto 3x4 (2 lembar)'],
            ],
            [
                'name' => 'Surat Keterangan Menikah',
                'form' => 'Surat Keterangan Menikah',
                'persyaratan' => ['Fotocopy KTP', 'Fotocopy Kartu Keluarga', 'Surat Keterangan Menikah dari KUA', 'Foto 3x4 (2 lembar)'],
            ],
            [
                'name' => 'Surat Keterangan Lahir',
                'form' => 'Surat Keterangan Lahir',
                'persyaratan' => ['Fotocopy KTP', 'Fotocopy Kartu Keluarga', 'Akta Kelahiran', 'Foto 3x4 (2 lembar)'],
            ],
            [
                'name' => 'Surat Keterangan Meninggal',
                'form' => 'Surat Keterangan Meninggal',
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
