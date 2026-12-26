<?php

namespace App\Models;

// use Illuminate\Contracts\Auth\MustVerifyEmail;
use App\Traits\HasNotifications;
use Illuminate\Auth\Notifications\ResetPassword as ResetPasswordNotification;
use Illuminate\Auth\Notifications\VerifyEmail as VerifyEmailNotification;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Foundation\Auth\User as Authenticatable;
use Illuminate\Notifications\RoutesNotifications;
use Illuminate\Support\Str;
use Laravel\Sanctum\HasApiTokens;
use Spatie\Permission\Traits\HasRoles;

class User extends Authenticatable
{
    use HasApiTokens, HasFactory, HasNotifications, HasRoles, RoutesNotifications {
        HasNotifications::notify insteadof RoutesNotifications;
        RoutesNotifications::notify as notifyViaChannels;
    }

    /**
     * The attributes that are mass assignable.
     *
     * @var array<int, string>
     */
    protected $fillable = [
        'name',
        'email',
        'password',
        'nik',
        'nokk',
        'alamat',
        'jenis_kelamin',
        'foto',
        'fotocopy_kk',
        'fotocopy_ktp',
        'tempat_lahir',
        'tanggal_lahir',
        'agama',
        'pekerjaan',
    ];

    /**
     * The attributes that should be hidden for serialization.
     *
     * @var array<int, string>
     */
    protected $hidden = [
        'password',
        'remember_token',
    ];

    /**
     * The attributes that should be cast.
     *
     * @var array<string, string>
     */
    protected $casts = [
        'email_verified_at' => 'datetime',
        'password' => 'hashed',
    ];

    public function pengajuans(): HasMany
    {
        return $this->hasMany(PengajuanSurat::class);
    }

    public function homeRouteName(): string
    {
        return $this->hasRole('admin') ? 'dashboard' : 'pengajuan.riwayat';
    }

    public function sendPasswordResetNotification($token): void
    {
        $this->notifyViaChannels(new ResetPasswordNotification($token));
    }

    public function sendEmailVerificationNotification(): void
    {
        if (blank($this->email)) {
            return;
        }

        $this->notifyViaChannels(new VerifyEmailNotification);
    }

    protected static function boot()
    {
        parent::boot();

        static::creating(function ($model) {
            if (empty($model->uuid)) {
                $model->uuid = (string) Str::uuid();
            }
        });
    }
}
