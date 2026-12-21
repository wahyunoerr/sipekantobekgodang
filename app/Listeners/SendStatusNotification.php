<?php

namespace App\Listeners;

use App\Events\PengajuanStatusChanged;
use App\Mail\PengajuanStatusMail;
use App\Models\Notification;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Queue\InteractsWithQueue;
use Illuminate\Support\Facades\Mail;

class SendStatusNotification implements ShouldQueue
{
    use InteractsWithQueue;

    public string $connection = 'database';

    public string $queue = 'notifications';

    public function handle(PengajuanStatusChanged $event): void
    {
        $pengajuan = $event->pengajuan;

        // Eager-load relasi yang diperlukan untuk mencegah N+1 query saat diantrekan
        $pengajuan->loadMissing(['user', 'jenisSurat']);

        $user = $pengajuan->user;

        $statusLabels = [
            'draft' => 'Draf',
            'submitted' => 'Dikirim',
            'processing' => 'Diproses',
            'approved' => 'Disetujui',
            'rejected' => 'Ditolak',
        ];

        $nomorSurat = $pengajuan->nomor_surat ?? $pengajuan->uuid;
        $oldStatusLabel = $statusLabels[$event->oldStatus] ?? $event->oldStatus;
        $newStatusLabel = $statusLabels[$event->newStatus] ?? $event->newStatus;

        $notification = Notification::create([
            'user_id' => $user->id,
            'type' => 'pengajuan_status_changed',
            'title' => 'Status Pengajuan Berubah',
            'message' => "Status pengajuan {$nomorSurat} berubah dari {$oldStatusLabel} menjadi {$newStatusLabel}.",
            'notifiable_type' => get_class($pengajuan),
            'notifiable_id' => $pengajuan->id,
            'data' => [
                'pengajuan_id' => $pengajuan->id,
                'pengajuan_uuid' => $pengajuan->uuid,
                'nomor_surat' => $pengajuan->nomor_surat,
                'jenis_surat' => $pengajuan->jenisSurat?->name,
                'old_status' => $event->oldStatus,
                'new_status' => $event->newStatus,
                'catatan_admin' => $pengajuan->catatan_admin,
            ],
        ]);

        Mail::to($user->email)->queue(new PengajuanStatusMail($notification, $pengajuan));
    }
}
