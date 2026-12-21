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

    public string $connection = 'database';

    public string $queue = 'notifications';

    public function __construct(
        public readonly Notification $notification,
        public readonly PengajuanSurat $pengajuan,
    ) {
        // Eager-load relasi untuk mencegah N+1 query saat email dikirim dari antrian
        $this->pengajuan->loadMissing(['jenisSurat']);
    }

    public function build(): static
    {
        $statusLabels = [
            'processing' => 'Diproses',
            'approved' => 'Disetujui',
            'rejected' => 'Ditolak',
        ];

        $status = $this->pengajuan->status;
        $label = $statusLabels[$status] ?? $status;

        return $this->subject("Pengajuan Surat {$label}: {$this->pengajuan->jenisSurat?->name}")
            ->markdown('emails.pengajuan-status', [
                'notification' => $this->notification,
                'pengajuan' => $this->pengajuan,
                'statusLabel' => $label,
            ]);
    }
}
