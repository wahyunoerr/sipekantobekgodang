# Docker — sipekantobekgodang (Laravel 11)

Dokumentasi singkat untuk stack Docker development dan panduan produksi/CI-CD
proyek sipekantobekgodang.

## Prasyarat

Pastikan berikut terinstal di host development:

- [Docker](https://docs.docker.com/engine/install/) (Engine)
- [Docker Compose](https://docs.docker.com/compose/install/) (plugin `docker compose`, bukan versi python asli)

Verifikasi:

```bash
docker --version
docker compose version
```

## Development

Jalankan seluruh stack development dengan satu perintah:

```bash
docker compose up -d
```

Pada pertama kalinya, service `vite` akan menjalankan `npm ci` lalu `npm run dev`,
jadi tunggu hingga log service `vite` menunjukkan Vite sudah siap sebelum membuka
browser.

### Port yang tersedia

| Service | Port host | Keterangan |
|---------|-----------|------------|
| app (Octane FrankenPHP) | 8000 | Aplikasi Laravel utama |
| vite (dev server) | 5173 | HMR / hot reload untuk frontend |
| mailpit UI | 8025 | Antarmuka web Mailpit |
| mailpit SMTP | 1025 | Port kirim email aplikasi |
| mysql | 3306 | Database MySQL 8.0 |
| redis | 6379 | Cache, sesi, antrian, Reverb |

### Menjalankan artisan di dalam container app

```bash
docker compose exec app php artisan <perintah>
```

Contoh:

```bash
docker compose exec app php artisan migrate --seed
docker compose exec app php artisan route:list
docker compose exec app php artisan tinker
```

Untuk perintah yang butuh interaktif, tambahkan `-T` jika tidak perlu pseudo-TTY:

```bash
docker compose exec -T app php artisan test --compact
```

### Menjalankan test suite

```bash
docker compose exec app php artisan test --compact
```

Atau filter ke area yang disentuh:

```bash
docker compose exec app php artisan test --compact --filter=FlowRegressionTest
```

### Hot reload via service vite

Service `vite` memasang dependensi (`npm ci`) lalu menjalankan `npm run dev -- --host`
dengan volume source code dan `node_modules` anonym. Saat berkas di `resources/js`
diubah, Vite akan melakukan hot reload otomatis ke browser melalui
`http://localhost:5173`. Pastikan `APP_URL` dan variabel `VITE_REVERB_*` di
`.env.docker` mengarah ke host development (`localhost:8000` untuk Reverb melalui
proxy Caddy, atau `localhost:8080` untuk langsung ke Reverb).

## Production

Build image produksi (target `production` dalam `Dockerfile`):

```bash
docker build --target production -t sipekantobekgodang:latest .
```

Jalankan container dengan berkas environment:

```bash
docker run -d \
  --name sipekantobekgodang \
  --env-file .env.docker \
  -p 8000:8000 \
  sipekantobekgodang:latest
```

### Rahasia runtime yang wajib diisi (production)

Berkas `.env.docker` ini adalah template development. Untuk produksi, isi minimal
rahasia berikut (jangan commit ke Git):

- `APP_KEY` — kunci aplikasi Laravel, dihasilkan dengan `php artisan key:generate`
- `DB_PASSWORD` — password root/database MySQL produksi
- `REVERB_APP_ID`, `REVERB_APP_KEY`, `REVERB_APP_SECRET` — kredensial Reverb
- `SEED_ADMIN_EMAIL`, `SEED_ADMIN_PASSWORD`, `SEED_WARGA_EMAIL`, `SEED_WARGA_PASSWORD`
  — akun seed awal

Variabel lain (`AWS_*`, `MAIL_*`, `PUSHER_*`, `VITE_*`) disesuaikan dengan
lingkungan produksi (domain, SMTP, penyimpanan objek, dll.).

### Detail deploy ke server/VPS harus diisi sendiri

File ini hanya menyediakan stack development dan template CI/CD. Detail berikut
**belum tersedia** dan harus diisi sesuai infrastruktur milik proyek:

- SSH host, user, dan kunci SSH untuk VPS target
- Kredensial registry (misalnya GHCR) untuk push image produksi
- Domain dan TLS/SSL untuk produksi
- Konfigurasi Caddy / reverse proxy produksi

Gunakan placeholder untuk rahasia CI/CD (lihat bagian bawah).

## CI/CD (ringkasan GitHub Actions)

Pipeline GitHub Actions diharapkan melakukan berikut:

1. **Build image**: `docker build --target production -t ghcr.io/<owner>/sipekantobekgodang:${{ github.sha }} .`
2. **Jalankan test**: `docker compose exec -T app php artisan test --compact` (atau jalankan test dalam container build)
3. **Push image**: push ke [GitHub Container Registry (GHCR)](https://docs.github.com/en/packages/working-with-a-github-packages-registry/working-with-the-container-registry) dengan tag commit dan `latest`
4. **Deploy staging (branch `develop`)**: otomatis ke VPS staging saat push ke `develop`
5. **Deploy production (branch `main`)**: otomatis ke VPS produksi saat push ke `main` (dengan persetujuan/manual gate jika diinginkan)

Rahasia CI/CD yang wajib disetel di GitHub repository Settings → Secrets and variables → Actions (contoh placeholder, sesuaikan):

```text
GHCR_USERNAME      = <username-atau-organisasi>
GHCR_TOKEN         = <personal-access-token-dengan-akses-write-packages>
SSH_HOST           = <host-vps>
SSH_USER           = <user-ssh>
SSH_KEY            = <private-key-ssh>
APP_KEY            = <kunci-aplikasi-produksi>
DB_PASSWORD        = <password-mysql-produksi>
REVERB_APP_ID      = <id-reverb>
REVERB_APP_KEY     = <kunci-reverb>
REVERB_APP_SECRET  = <rahasia-reverb>
SEED_ADMIN_EMAIL   = <admin-seed>
SEED_ADMIN_PASSWORD = <password-admin-seed>
SEED_WARGA_EMAIL   = <warga-seed>
SEED_WARGA_PASSWORD = <password-warga-seed>
```

Catatan: `.env.docker` dan `docker-compose.yml` ini ditujukan untuk development.
Jangan men commit `.env.docker` yang sudah berisi rahasia produksi ke repository.
