# Verification Checklist — sipekantobekgodang

> **Catatan:** Project ini memerlukan **PHP 8.4.1+** (saat ini 7.4.33). Jalankan verifikasi setelah upgrade PHP.

---

## 🔧 Persiapan Lingkungan

```bash
# 1. Upgrade PHP ke 8.4.1+ (macOS via Homebrew)
brew install php@8.4
brew link --overwrite --force php@8.4

# 2. Install Composer dependencies
composer install --prefer-dist --no-interaction

# 3. Install NPM dependencies (untuk Reverb + Echo)
npm ci

# 4. Generate Reverb keys (sekali saja)
php artisan reverb:install

# 5. Copy .env dan set key
cp .env.example .env
php artisan key:generate

# 6. Edit .env dengan konfigurasi database & Reverb
# DB_CONNECTION=mysql
# DB_HOST=127.0.0.1
# DB_DATABASE=sipekantobekgodang
# BROADCAST_DRIVER=reverb
# QUEUE_CONNECTION=database
# REVERB_APP_ID=...
# REVERB_APP_KEY=...
# REVERB_APP_SECRET=...
```

---

## ✅ Verifikasi Kode (Wajib Jalankan)

```bash
# 1. Code Style (Laravel Pint)
vendor/bin/pint --format agent --test
# Harus output: "All files contain valid code style."

# 2. Full Test Suite (Pest)
php artisan test --compact
# Harus output: "OK (XX tests, YY assertions)"

# 3. Database Integrity
php artisan migrate:fresh --seed --no-interaction
# Harus berhasil tanpa error

# 4. Octane-specific checks (manual review)
# - Tidak ada singleton yang menyimpan Auth::user() atau request state
# - Semua service per-request menggunakan $this->app->scoped()
# - Tidak ada $_GET/$_POST/$_SERVER usage di controller/service
```

---

## 🚀 Menjalankan Development

```bash
# Terminal 1: Reverb WebSocket Server
php artisan reverb:start --host=0.0.0.0 --port=8080

# Terminal 2: Octane (FrankenPHP) + Queue Worker
# Opsi A: Octane dengan watch mode (development)
php artisan octane:start --server=frankenphp --host=127.0.0.1 --port=8000 --watch

# Opsi B: Octane + Queue worker terpisah (production-like)
php artisan octane:start --server=frankenphp --host=127.0.0.1 --port=8000 --workers=4
php artisan queue:work database --sleep=3 --tries=3

# Terminal 3: Vite dev server (frontend)
npm run dev
```

---

## 📋 Checklist Perbaikan Critical (Sudah Diterapkan)

| # | Defek | File | Status |
|---|-------|------|--------|
| 1 | Event status lama=baru (notifikasi salah) | `PengajuanSuratController.php:345,403` | ✅ |
| 2 | Listener notifikasi: untyped props + N+1 | `SendStatusNotification.php` | ✅ |
| 3 | Mail notifikasi: `nama`→`name` + N+1 | `PengajuanStatusMail.php` | ✅ |
| 4 | Validasi inline `updateAdminData` | `UpdateAdminDataRequest.php` (baru) | ✅ |
| 5 | Validasi inline `updateStatus` + transisi | `UpdateStatusRequest.php` (baru) | ✅ |
| 6 | IDOR unduhan berkas | `PengajuanSuratController.php:94` | ✅ Sudah aman |
| 7 | Observer `Auth::user()` Octane leak | `PengajuanSuratObserver.php:163` | ✅ |
| 8 | Persyaratan sync otomatis | `PersyaratanObserver.php` + migration | ✅ |
| 9 | Real-time status (Reverb + Echo) | Event, Channel, Frontend composable | ✅ |

---

## 🔐 Security Checklist

- [ ] Semua endpoint download berkas memverifikasi ownership (`user_id` atau admin role)
- [ ] Semua validasi menggunakan FormRequest (tidak ada inline validation)
- [ ] Mass assignment protection: `$fillable` di semua model
- [ ] Spatie Permission middleware di semua route admin
- [ ] File upload: validasi MIME + size + private storage only
- [ ] CSRF protection aktif di semua form
- [ ] Rate limiting pada endpoint publik

---

## 📡 Real-time Status Testing

```bash
# 1. Buka browser ke http://localhost:8000
# 2. Login sebagai user biasa
# 3. Buka halaman detail pengajuan
# 4. Di tab admin (browser lain), ubah status pengajuan
# 5. Verifikasi: halaman user update status tanpa refresh

# Debug: Buka DevTools → Network → WS → cek koneksi ke ws://localhost:8080/app/...
# Harus ada channel: private-pengajuan.{user_id}
# Event: .pengajuan.status.changed
```

---

## 🗂️ File Baru / Dimodifikasi (Ringkasan)

### Backend
- `app/Http/Requests/UpdateAdminDataRequest.php` **BARU**
- `app/Http/Requests/UpdateStatusRequest.php` **BARU**
- `app/Observers/PersyaratanObserver.php` **BARU**
- `app/Events/PengajuanStatusChanged.php` **MODIFIED** (implements ShouldBroadcast)
- `app/Listeners/SendStatusNotification.php` **MODIFIED** (typed props + eager load)
- `app/Mail/PengajuanStatusMail.php` **MODIFIED** (typed props + `name` + eager load)
- `app/Observers/PengajuanSuratObserver.php` **MODIFIED** (hapus Auth::user())
- `app/Http/Controllers/PengajuanSuratController.php` **MODIFIED** (FormRequest + event fix)
- `app/Providers/AppServiceProvider.php` **MODIFIED** (register PersyaratanObserver)
- `routes/channels.php` **MODIFIED** (channel authorization)
- `config/broadcasting.php` **MODIFIED** (reverb connection)
- `config/reverb.php` **BARU**
- `database/migrations/2026_12_12_000000_sync_persyaratan_to_jenis_surat.php` **BARU**

### Frontend
- `resources/js/bootstrap.ts` **MODIFIED** (Echo + Reverb config)
- `resources/js/composables/usePengajuanRealtime.ts` **BARU**
- `resources/js/shims-vue.d.ts` **MODIFIED** (global Window types)
- `package.json` **MODIFIED** (laravel-echo, pusher-js)

### Infrastructure
- `composer.json` **MODIFIED** (laravel/reverb, scripts)
- `.env.example` **MODIFIED** (Reverb vars, BROADCAST_DRIVER=reverb)
- `Caddyfile` **MODIFIED** (WebSocket proxy + port 8000)
- `supervisord.conf` **BARU** (production process manager)
- `.github/workflows/ci.yml` **BARU** (CI/CD pipeline)

---

## 🐛 Troubleshooting Umum

| Error | Penyebab | Solusi |
|-------|----------|--------|
| `Class "App\Events\PengajuanStatusChanged" not found` | Composer autoload | `composer dump-autoload` |
| `Broadcast driver [reverb] not supported` | Reverb not installed | `composer require laravel/reverb && php artisan reverb:install` |
| `Connection refused` di WebSocket | Reverb not running | Jalankan `php artisan reverb:start` |
| `403 Forbidden` channel auth | Channel auth gagal | Cek `routes/channels.php` dan user login |
| `N+1 query` di notifikasi | Missing eager load | Cek `loadMissing(['user', 'jenisSurat'])` di listener/mail |
| `VITE_REVERB_APP_KEY` undefined | .env tidak dimuat | Restart Vite dev server (`npm run dev`) |

---

## 📞 Next Steps (Opsional)

1. **Push Notification Mobile** — Integrate Laravel Notifications + FCM/APNs
2. **Email Queue Monitoring** — Telescope/Horizon untuk monitor queue
3. **Audit Log Retention** — Scheduled command hapus log > 1 tahun
4. **Performance** — Octane `max_requests=500`, OPcache, FrankenPHP worker tuning
5. **Backup Strategy** — Daily DB + storage backup ke S3

---

*Generated: $(date)*
*Project: sipekantobekgodang*
*Stack: Laravel 11 + Octane (FrankenPHP) + Inertia Vue 3 + Reverb*