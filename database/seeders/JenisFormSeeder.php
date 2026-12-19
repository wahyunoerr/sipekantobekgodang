<?php

namespace Database\Seeders;

use App\Models\JenisForm;
use Illuminate\Database\Seeder;

class JenisFormSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        foreach ([
            'Surat Keterangan Domisili',
            'Surat Keterangan Tidak Mampu',
            'Surat Keterangan Usaha',
            'Surat Keterangan Pindah',
            'Surat Keterangan Menikah',
            'Surat Keterangan Lahir',
            'Surat Keterangan Meninggal',
        ] as $name) {
            JenisForm::firstOrCreate(['name' => $name]);
        }
    }
}
