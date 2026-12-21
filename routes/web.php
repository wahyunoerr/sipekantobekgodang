<?php

use App\Http\Controllers\JenisFormController;
use App\Http\Controllers\JenisSuratController;
use App\Http\Controllers\NotificationController;
use App\Http\Controllers\PengajuanSuratController;
use App\Http\Controllers\PersyaratanController;
use App\Http\Controllers\ProfileController;
use App\Http\Controllers\RoleController;
use App\Http\Controllers\UserController;
use App\Models\PengajuanSurat;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;
use Inertia\Response;

/*
|--------------------------------------------------------------------------
| Web Routes
|--------------------------------------------------------------------------
|
| Here is where you can register web routes for your application. These
| routes are loaded by the RouteServiceProvider within a group which
| contains the "web" middleware group. Now create something great!
|
*/

Route::get('/', [PengajuanSuratController::class, 'index'])->name('home');

Route::get('/dashboard', function (): Response {
    $recentActivity = PengajuanSurat::query()
        ->with(['user:id,name', 'jenisSurat:id,name'])
        ->latest('updated_at')
        ->limit(8)
        ->get()
        ->map(fn (PengajuanSurat $pengajuan): array => [
            'id' => $pengajuan->id,
            'user_name' => $pengajuan->user?->name ?? 'Unknown',
            'action' => match ($pengajuan->status) {
                'draft' => 'Draf disimpan',
                'submitted' => 'Pengajuan dikirim',
                'processing' => 'Pengajuan diproses',
                'approved' => 'Pengajuan disetujui',
                'rejected' => 'Pengajuan ditolak',
                default => 'Status tidak diketahui',
            },
            'jenis_surat' => $pengajuan->jenisSurat->name,
            'updated_at' => $pengajuan->updated_at?->format('d M Y H:i'),
        ]);

    return Inertia::render('Dashboard', [
        'total_pengajuan' => PengajuanSurat::query()->count(),
        'menunggu_diproses' => PengajuanSurat::query()->where('status', 'submitted')->count(),
        'sedang_diproses' => PengajuanSurat::query()->where('status', 'processing')->count(),
        'selesai' => PengajuanSurat::query()->whereIn('status', ['approved', 'rejected'])->count(),
        'recent_activity' => $recentActivity,
    ]);
})->middleware(['auth', 'verified', 'role:admin'])->name('dashboard');

Route::middleware(['auth', 'role:admin'])->group(function () {
    Route::get('/about', fn () => Inertia::render('About'))->name('about');

    Route::resource('roles', RoleController::class)->only(['index', 'create', 'store', 'show', 'edit', 'update', 'destroy']);
    Route::resource('users', UserController::class)->only(['index', 'create', 'store']);
    Route::get('users/{uuid}/edit', [UserController::class, 'edit'])->name('users.edit');
    Route::put('users/{uuid}', [UserController::class, 'updateByUuid'])->name('users.update');
    Route::delete('users/{uuid}', [UserController::class, 'destroyByUuid'])->name('users.destroy');
    Route::get('users/{uuid}', [UserController::class, 'show'])->name('users.show');
    Route::resource('jenis-forms', JenisFormController::class)->only(['index', 'create', 'store', 'show', 'edit', 'update', 'destroy']);
    Route::resource('persyaratan', PersyaratanController::class)->only(['index', 'create', 'store', 'show', 'edit', 'update', 'destroy']);
    Route::resource('jenis-surats', JenisSuratController::class)->only(['index', 'create', 'store', 'show', 'edit', 'update', 'destroy']);
    Route::get('/admin/pengajuan', [PengajuanSuratController::class, 'adminIndex'])->name('admin.pengajuan.index');
    Route::patch('/admin/pengajuan/{pengajuan}/data', [PengajuanSuratController::class, 'updateAdminData'])->name('admin.pengajuan.data');
    Route::patch('/admin/pengajuan/{pengajuan}/status', [PengajuanSuratController::class, 'updateStatus'])->name('admin.pengajuan.status');
});

Route::middleware('auth')->group(function () {
    Route::get('/profile', [ProfileController::class, 'edit'])->name('profile.edit');
    Route::patch('/profile', [ProfileController::class, 'update'])->name('profile.update');
    Route::delete('/profile', [ProfileController::class, 'destroy'])->name('profile.destroy');

    Route::get('/notifications', [NotificationController::class, 'index'])->name('notifications.index');
    Route::post('/notifications/{notification}/read', [NotificationController::class, 'markAsRead'])->name('notifications.mark-read');
    Route::post('/notifications/read-all', [NotificationController::class, 'markAllAsRead'])->name('notifications.mark-all-read');

    Route::get('/pengajuan/jenis/{jenisSurat}', [PengajuanSuratController::class, 'create'])->name('pengajuan.create');
    Route::get('/pengajuan/riwayat', [PengajuanSuratController::class, 'riwayat'])->name('pengajuan.riwayat');
    Route::get('/pengajuan/{pengajuan}', [PengajuanSuratController::class, 'show'])->name('pengajuan.show');
    Route::post('/pengajuan', [PengajuanSuratController::class, 'store'])->name('pengajuan.store');
    Route::post('/pengajuan/{pengajuan}/berkas-dan-data', [PengajuanSuratController::class, 'update'])->name('pengajuan.update');
    Route::post('/pengajuan/{pengajuan}/kirim', [PengajuanSuratController::class, 'submit'])->name('pengajuan.submit');
});

Route::inertia('/profil-kelurahan', 'PortalProfile')->name('public.profile');
Route::inertia('/berita', 'PortalNews')->name('public.news');
Route::inertia('/kegiatan', 'PortalActivities')->name('public.activities');

require __DIR__.'/auth.php';
Route::middleware('auth')->get(
    '/pengajuan/{pengajuan}/berkas/{berkas}',
    [PengajuanSuratController::class, 'download']
)->name('pengajuan.berkas');
