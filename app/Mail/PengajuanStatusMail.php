<?php

namespace App\Mail;

use App\Models\PengajuanSurat;
use Illuminate\Bus\Queueable;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Mail\Mailable;

class PengajuanStatusMail extends Mailable implements ShouldQueue
{
    use Queueable;

    public function __construct(
        public readonly string $recipientName,
        public readonly int $applicationId,
        public readonly string $jenisSuratName,
        public readonly ?string $nomorSurat,
        public readonly ?string $adminNote,
        public readonly string $oldStatus,
        public readonly string $newStatus,
    ) {
        $defaultConnection = config('queue.default');

        if ($defaultConnection === 'database') {
            $this->onConnection('database');
        }

        if ($defaultConnection !== 'sync') {
            $this->onQueue('notifications');
        }
    }

    public function build(): static
    {
        $oldStatusLabel = PengajuanSurat::STATUS_LABELS[$this->oldStatus] ?? $this->oldStatus;
        $newStatusLabel = PengajuanSurat::STATUS_LABELS[$this->newStatus] ?? $this->newStatus;

        return $this->subject("Pengajuan Surat {$newStatusLabel}: {$this->jenisSuratName}")
            ->markdown('emails.pengajuan-status', [
                'recipientName' => $this->recipientName,
                'applicationId' => $this->applicationId,
                'jenisSuratName' => $this->jenisSuratName,
                'nomorSurat' => $this->nomorSurat,
                'adminNote' => $this->adminNote,
                'oldStatusLabel' => $oldStatusLabel,
                'statusLabel' => $newStatusLabel,
                'detailUrl' => route('pengajuan.show', $this->applicationId),
            ]);
    }
}
