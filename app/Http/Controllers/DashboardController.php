<?php

namespace App\Http\Controllers;

use App\Models\PengajuanSurat;
use Inertia\Inertia;
use Inertia\Response;

class DashboardController extends Controller
{
    public function index(): Response
    {
        $visibleStatuses = PengajuanSurat::ADMIN_VISIBLE_STATUSES;

        $summary = PengajuanSurat::query()
            ->whereIn('status', $visibleStatuses)
            ->selectRaw('COUNT(*) as total_count')
            ->selectRaw("SUM(CASE WHEN status = 'submitted' THEN 1 ELSE 0 END) as submitted_count")
            ->selectRaw("SUM(CASE WHEN status = 'processing' THEN 1 ELSE 0 END) as processing_count")
            ->selectRaw("SUM(CASE WHEN status = 'revision' THEN 1 ELSE 0 END) as revision_count")
            ->selectRaw("SUM(CASE WHEN status = 'approved' THEN 1 ELSE 0 END) as approved_count")
            ->selectRaw("SUM(CASE WHEN status = 'rejected' THEN 1 ELSE 0 END) as rejected_count")
            ->selectRaw("SUM(CASE WHEN status IN ('approved', 'rejected') THEN 1 ELSE 0 END) as completed_count")
            ->first();

        $recentActivity = PengajuanSurat::query()
            ->whereIn('status', $visibleStatuses)
            ->with(['user:id,name', 'jenisSurat:id,name'])
            ->latest('updated_at')
            ->limit(8)
            ->get()
            ->map(fn (PengajuanSurat $application): array => [
                'id' => $application->id,
                'user_name' => $application->user?->name ?? 'Tidak diketahui',
                'action' => match ($application->status) {
                    PengajuanSurat::STATUS_SUBMITTED => 'Pengajuan dikirim',
                    PengajuanSurat::STATUS_PROCESSING => 'Pengajuan diproses',
                    PengajuanSurat::STATUS_REVISION => 'Menunggu revisi',
                    PengajuanSurat::STATUS_APPROVED => 'Pengajuan disetujui',
                    PengajuanSurat::STATUS_REJECTED => 'Pengajuan ditolak',
                    default => PengajuanSurat::labelForStatus($application->status),
                },
                'status' => $application->status,
                'nomor_surat' => $application->nomor_surat,
                'jenis_surat' => $application->jenisSurat?->name ?? '-',
                'updated_at' => $application->updated_at?->format('d M Y H:i'),
            ]);

        return Inertia::render('Dashboard', [
            'total_pengajuan' => (int) ($summary?->total_count ?? 0),
            'menunggu_diproses' => (int) ($summary?->submitted_count ?? 0),
            'sedang_diproses' => (int) ($summary?->processing_count ?? 0),
            'perlu_revisi' => (int) ($summary?->revision_count ?? 0),
            'disetujui' => (int) ($summary?->approved_count ?? 0),
            'ditolak' => (int) ($summary?->rejected_count ?? 0),
            'selesai' => (int) ($summary?->completed_count ?? 0),
            'recent_activity' => $recentActivity,
        ]);
    }
}
