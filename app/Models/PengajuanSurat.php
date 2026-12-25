<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Str;

class PengajuanSurat extends Model
{
    use HasFactory;

    protected $fillable = [
        'uuid',
        'user_id',
        'jenis_surat_id',
        'data_pemohon',
        'status',
        'catatan_admin',
        'submitted_at',
        'nomor_surat',
    ];

    protected $casts = [
        'data_pemohon' => 'array',
        'submitted_at' => 'datetime',
    ];

    protected static function boot(): void
    {
        parent::boot();

        static::creating(function (PengajuanSurat $application) {
            if (empty($application->uuid)) {
                $application->uuid = (string) Str::uuid();
            }
        });
    }

    public function user()
    {
        return $this->belongsTo(User::class);
    }

    public function jenisSurat()
    {
        return $this->belongsTo(JenisSurat::class);
    }

    public function berkas()
    {
        return $this->hasMany(BerkasPengajuan::class);
    }

    public function logs()
    {
        return $this->hasMany(PengajuanLog::class, 'pengajuan_surat_id')->latest();
    }

    public function notifications()
    {
        return $this->morphMany(Notification::class, 'notifiable')->latest();
    }
}
