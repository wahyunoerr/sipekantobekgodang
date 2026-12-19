<?php

namespace Database\Seeders;

use App\Models\Persyaratan;
use Illuminate\Database\Seeder;

class PersyaratanSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $persyaratan = [
            'Fotocopy KTP',
            'Fotocopy Kartu Keluarga',
            'Surat Keterangan dari RT',
            'Surat Keterangan dari RW',
            'Foto 3x4 (2 lembar)',
            'Surat Keterangan Domisili dari Kelurahan',
            'Keterangan Tidak Mampu dari RT/RW',
            'Surat Keterangan Usaha dari RT/RW',
            'Surat Keterangan Pindah dari Kelurahan Asal',
            'Akta Kelahiran',
            'Akta Kematian',
            'Surat Keterangan Menikah dari KUA',
        ];

        foreach ($persyaratan as $nama) {
            Persyaratan::firstOrCreate(['name' => $nama]);
        }
    }
}
