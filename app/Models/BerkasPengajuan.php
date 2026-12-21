<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class BerkasPengajuan extends Model
{
    use HasFactory;

    protected $hidden = ['path'];

    protected $fillable = [
        'pengajuan_surat_id',
        'persyaratan_id',
        'path',
        'nama_asli',
        'mime_type',
        'ukuran',
    ];

    public function pengajuan()
    {
        return $this->belongsTo(PengajuanSurat::class, 'pengajuan_surat_id');
    }

    public function persyaratan()
    {
        return $this->belongsTo(Persyaratan::class);
    }
}
