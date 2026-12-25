<?php

namespace App\Mail;

use App\Models\Notification;
use App\Models\PengajuanSurat;
use Illuminate\Bus\Queueable;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Mail\Mailable;
use Illuminate\Queue\SerializesModels;

class PengajuanStatusMail extends Mailable implements ShouldQueue
{
    use Queueable, SerializesModels;

    public function __construct(
        public readonly Notification $notification,
        public readonly PengajuanSurat $application,
        public readonly ?string $newStatus = null,
    ) {
        $this->onConnection('database');
        $this->onQueue('notifications');

        // Eager-load relations to prevent N+1 queries when sending queued email
        $this->application->loadMissing(['user', 'jenisSurat']);
    }

    public function build(): static
    {
        $statusLabels = [
            'processing' => 'Diproses',
            'approved' => 'Disetujui',
            'rejected' => 'Ditolak',
        ];

        $status = $this->newStatus ?? $this->application->status;
        $label = $statusLabels[$status] ?? $status;

        return $this->subject("Pengajuan Surat {$label}: {$this->application->jenisSurat?->name}")
            ->markdown('emails.pengajuan-status', [
                'notification' => $this->notification,
                'pengajuan' => $this->application,
                'statusLabel' => $label,
            ]);
    }
}
