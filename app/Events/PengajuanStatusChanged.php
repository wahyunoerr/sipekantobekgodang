<?php

namespace App\Events;

use App\Models\PengajuanSurat;
use Illuminate\Broadcasting\InteractsWithSockets;
use Illuminate\Broadcasting\PrivateChannel;
use Illuminate\Contracts\Broadcasting\ShouldBroadcast;
use Illuminate\Foundation\Events\Dispatchable;
use Illuminate\Queue\SerializesModels;

class PengajuanStatusChanged implements ShouldBroadcast
{
    use Dispatchable, InteractsWithSockets, SerializesModels;

    public function __construct(
        public readonly PengajuanSurat $application,
        public readonly string $oldStatus,
        public readonly string $newStatus,
    ) {}

    public function broadcastOn(): array
    {
        return [
            new PrivateChannel("pengajuan.{$this->application->user_id}"),
        ];
    }

    public function broadcastAs(): string
    {
        return 'pengajuan.status.changed';
    }

    public function broadcastWith(): array
    {
        $statusLabels = [
            'draft' => 'Draf',
            'submitted' => 'Dikirim',
            'processing' => 'Diproses',
            'approved' => 'Disetujui',
            'rejected' => 'Ditolak',
        ];

        return [
            'pengajuan_id' => $this->application->id,
            'pengajuan_uuid' => $this->application->uuid,
            'nomor_surat' => $this->application->nomor_surat,
            'jenis_surat' => $this->application->jenisSurat?->name,
            'old_status' => $this->oldStatus,
            'new_status' => $this->newStatus,
            'old_status_label' => $statusLabels[$this->oldStatus] ?? $this->oldStatus,
            'new_status_label' => $statusLabels[$this->newStatus] ?? $this->newStatus,
            'catatan_admin' => $this->application->catatan_admin,
            'timestamp' => now()->toISOString(),
        ];
    }
}
