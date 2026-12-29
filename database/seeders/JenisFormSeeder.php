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
            'Surat Keterangan Belum Memiliki Rumah',
            'Surat Keterangan Belum Pernah Menikah',
            'Surat Keterangan Domisili',
            'Surat Keterangan Domisili Kantor',
            'Surat Keterangan Domisili Usaha',
            'Surat Keterangan Domisili Yayasan',
            'Surat Keterangan Duda',
            'Surat Keterangan Janda',
            'Surat Keterangan Kelahiran',
            'Surat Keterangan Meninggal Dunia',
            'Surat Keterangan Orang yang Sama',
            'Surat Keterangan Tidak Bekerja',
            'Surat Keterangan Tidak Mampu',
            'Surat Pengantar Nikah N1',
            'Surat Pengantar Nikah N6 (Cerai Mati)',
        ] as $name) {
            JenisForm::firstOrCreate(['name' => $name]);
        }
    }
}
