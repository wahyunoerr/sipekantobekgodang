<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Support\Str;

class PengajuanSurat extends Model
{
    use HasFactory;

    public const STATUS_DRAFT = 'draft';

    public const STATUS_SUBMITTED = 'submitted';

    public const STATUS_PROCESSING = 'processing';

    public const STATUS_REVISION = 'revision';

    public const STATUS_APPROVED = 'approved';

    public const STATUS_REJECTED = 'rejected';

    public const STATUS_LABELS = [
        self::STATUS_DRAFT => 'Draf',
        self::STATUS_SUBMITTED => 'Dikirim',
        self::STATUS_PROCESSING => 'Diproses',
        self::STATUS_REVISION => 'Perlu Revisi',
        self::STATUS_APPROVED => 'Disetujui',
        self::STATUS_REJECTED => 'Ditolak',
    ];

    public const ALLOWED_TRANSITIONS = [
        self::STATUS_SUBMITTED => [
            self::STATUS_PROCESSING,
            self::STATUS_REVISION,
            self::STATUS_REJECTED,
        ],
        self::STATUS_PROCESSING => [
            self::STATUS_REVISION,
            self::STATUS_APPROVED,
            self::STATUS_REJECTED,
        ],
        self::STATUS_REVISION => [
            self::STATUS_PROCESSING,
            self::STATUS_REJECTED,
        ],
    ];

    public const ACTIVE_STATUSES = [
        self::STATUS_SUBMITTED,
        self::STATUS_PROCESSING,
        self::STATUS_REVISION,
    ];

    public const RESUBMITTABLE_STATUSES = [
        self::STATUS_DRAFT,
        self::STATUS_REVISION,
    ];

    public const ADMIN_VISIBLE_STATUSES = [
        self::STATUS_SUBMITTED,
        self::STATUS_PROCESSING,
        self::STATUS_REVISION,
        self::STATUS_APPROVED,
        self::STATUS_REJECTED,
    ];

    protected $hidden = [
        'hasil_surat_path',
    ];

    protected $fillable = [
        'uuid',
        'user_id',
        'jenis_surat_id',
        'data_pemohon',
        'status',
        'catatan_admin',
        'submitted_at',
        'nomor_surat',
        'hasil_surat_path',
        'hasil_surat_nama',
        'hasil_surat_uploaded_at',
        'hasil_surat_uploaded_by',
    ];

    protected $casts = [
        'data_pemohon' => 'array',
        'submitted_at' => 'datetime',
        'hasil_surat_uploaded_at' => 'datetime',
    ];

    public static function labelForStatus(?string $status): string
    {
        if ($status === null || $status === '') {
            return '';
        }

        return self::STATUS_LABELS[$status] ?? $status;
    }

    public function isEditableByOwner(): bool
    {
        return in_array($this->status, self::RESUBMITTABLE_STATUSES, true);
    }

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

    public function resultUploader(): BelongsTo
    {
        return $this->belongsTo(User::class, 'hasil_surat_uploaded_by');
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
