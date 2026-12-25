<?php

namespace App\Http\Controllers;

use App\Models\PengajuanSurat;
use Inertia\Inertia;
use Inertia\Response;

class DashboardController extends Controller
{
    public function index(): Response
    {
        $summary = PengajuanSurat::query()
            ->selectRaw('COUNT(*) as total_count')
            ->selectRaw("SUM(CASE WHEN status = 'submitted' THEN 1 ELSE 0 END) as submitted_count")
            ->selectRaw("SUM(CASE WHEN status = 'processing' THEN 1 ELSE 0 END) as processing_count")
            ->selectRaw("SUM(CASE WHEN status IN ('approved', 'rejected') THEN 1 ELSE 0 END) as completed_count")
            ->first();

        $recentActivity = PengajuanSurat::query()
            ->with(['user:id,name', 'jenisSurat:id,name'])
            ->latest('updated_at')
            ->limit(8)
            ->get()
            ->map(fn (PengajuanSurat $application): array => [
                'id' => $application->id,
                'user_name' => $application->user?->name ?? 'Unknown',
                'action' => match ($application->status) {
                    'draft' => 'Draf disimpan',
                    'submitted' => 'Pengajuan dikirim',
                    'processing' => 'Pengajuan diproses',
                    'approved' => 'Pengajuan disetujui',
                    'rejected' => 'Pengajuan ditolak',
                    default => 'Status tidak diketahui',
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
            'selesai' => (int) ($summary?->completed_count ?? 0),
            'recent_activity' => $recentActivity,
        ]);
    }
}
