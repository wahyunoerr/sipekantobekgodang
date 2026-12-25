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
        $application = $event->application;

        // Eager-load required relations to prevent N+1 queries when queued
        $application->loadMissing(['user', 'jenisSurat']);

        $user = $application->user;

        if (! $user) {
            return;
        }

        $statusLabels = [
            'draft' => 'Draf',
            'submitted' => 'Dikirim',
            'processing' => 'Diproses',
            'approved' => 'Disetujui',
            'rejected' => 'Ditolak',
        ];

        $letterNumber = $application->nomor_surat ?? $application->uuid;
        $oldStatusLabel = $statusLabels[$event->oldStatus] ?? $event->oldStatus;
        $newStatusLabel = $statusLabels[$event->newStatus] ?? $event->newStatus;

        $notification = Notification::create([
            'user_id' => $user->id,
            'type' => 'pengajuan_status_changed',
            'title' => 'Status Pengajuan Berubah',
            'message' => "Status pengajuan {$letterNumber} berubah dari {$oldStatusLabel} menjadi {$newStatusLabel}.",
            'notifiable_type' => $application->getMorphClass(),
            'notifiable_id' => $application->id,
            'data' => [
                'pengajuan_id' => $application->id,
                'pengajuan_uuid' => $application->uuid,
                'nomor_surat' => $application->nomor_surat,
                'jenis_surat' => $application->jenisSurat?->name,
                'old_status' => $event->oldStatus,
                'new_status' => $event->newStatus,
                'catatan_admin' => $application->catatan_admin,
            ],
        ]);

        if (! empty($user->email)) {
            Mail::to($user->email)->queue(new PengajuanStatusMail($notification, $application, $event->newStatus));
        }
    }
}
