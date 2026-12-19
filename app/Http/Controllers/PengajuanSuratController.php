<?php

namespace App\Http\Controllers;

use App\Events\PengajuanStatusChanged;
use App\Http\Requests\PengajuanSuratRequest;
use App\Http\Requests\UpdateAdminDataRequest;
use App\Http\Requests\UpdateStatusRequest;
use App\Models\BerkasPengajuan;
use App\Models\JenisSurat;
use App\Models\Notification;
use App\Models\PengajuanLog;
use App\Models\PengajuanSurat;
use App\Models\User;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Facades\Storage;
use Illuminate\Validation\ValidationException;
use Inertia\Inertia;
use Inertia\Response;
use Symfony\Component\HttpFoundation\StreamedResponse;
use Throwable;

class PengajuanSuratController extends Controller
{
    public function create(Request $request, JenisSurat $jenisSurat): Response
    {
        $jenisSurat->load(['form', 'persyaratans']);

        return Inertia::render('Pengajuan/Create', [
            'jenisSurat' => $jenisSurat,
        ]);
    }

    public function index(Request $request): Response
    {
        $jenisSurats = JenisSurat::with(['form', 'persyaratans'])->latest()->get();

        return Inertia::render('Welcome', [
            'jenisSurats' => $jenisSurats,
            'canLogin' => true,
            'canRegister' => true,
            'pengajuanSaya' => $request->user()
                ? PengajuanSurat::with('jenisSurat')->where('user_id', $request->user()->id)->latest()->get()
                : [],
        ]);
    }

    public function riwayat(Request $request): Response
    {
        $pengajuans = PengajuanSurat::with(['jenisSurat', 'berkas'])
            ->where('user_id', $request->user()->id)
            ->latest()
            ->get();

        return Inertia::render('Pengajuan/Riwayat', ['pengajuans' => $pengajuans]);
    }

    public function show(Request $request, PengajuanSurat $pengajuan): Response
    {
        abort_unless($request->user()->id === $pengajuan->user_id || $request->user()->hasRole('admin'), 403);

        $pengajuan->load([
            'jenisSurat.form',
            'jenisSurat.persyaratans',
            'berkas.persyaratan',
            'logs.user:id,name',
        ]);

        $pengajuan->setRelation('logs', $pengajuan->logs->map(function (PengajuanLog $log): PengajuanLog {
            $log->setAttribute('old_data', $this->sanitizeAuditData($log->old_data));
            $log->setAttribute('new_data', $this->sanitizeAuditData($log->new_data));
            $log->makeHidden(['ip_address', 'user_agent']);

            return $log;
        }));

        // Debug
        \Log::info('Show pengajuan', [
            'pengajuan_id' => $pengajuan->id,
            'pengajuan_status' => $pengajuan->status,
            'user_id' => $request->user()->id,
            'user_has_admin' => $request->user()->hasRole('admin'),
            'user_roles' => $request->user()->getRoleNames()->toArray(),
            'can_edit' => $request->user()->hasRole('admin') && in_array($pengajuan->status, ['submitted', 'processing'], true),
        ]);

        return Inertia::render('Pengajuan/Detail', [
            'pengajuan' => $pengajuan,
            'canEditRequestData' => $request->user()->hasRole('admin')
                && in_array($pengajuan->status, ['submitted', 'processing'], true),
            'canSubmit' => $request->user()->id === $pengajuan->user_id
                && $pengajuan->status === 'draft',
        ]);
    }

    public function download(Request $request, PengajuanSurat $pengajuan, BerkasPengajuan $berkas): StreamedResponse
    {
        abort_unless($request->user()->id === $pengajuan->user_id || $request->user()->hasRole('admin'), 403);
        abort_unless($berkas->pengajuan_surat_id === $pengajuan->id, 404);

        $disk = Storage::disk('private');
        abort_unless($disk->exists($berkas->path), 404);

        return $disk->download($berkas->path, $berkas->nama_asli);
    }

    public function store(PengajuanSuratRequest $request): RedirectResponse
    {
        $jenisSuratId = $request->validated('jenis_surat_id');

        $existingDraft = PengajuanSurat::query()
            ->where('user_id', $request->user()->id)
            ->where('jenis_surat_id', $jenisSuratId)
            ->where('status', 'draft')
            ->first();

        if ($existingDraft) {
            return redirect()->route('pengajuan.show', $existingDraft)
                ->with('info', 'Anda sudah memiliki draft untuk jenis surat ini. Diarahkan ke draft yang ada.');
        }

        $storedPaths = [];

        try {
            $pengajuan = DB::transaction(function () use ($request, &$storedPaths): PengajuanSurat {
                User::query()
                    ->lockForUpdate()
                    ->findOrFail($request->user()->id);

                $pengajuan = PengajuanSurat::create([
                    'user_id' => $request->user()->id,
                    'jenis_surat_id' => $request->validated('jenis_surat_id'),
                    'data_pemohon' => $request->validated('data_pemohon', []),
                    'status' => 'draft',
                ]);

                $this->storeFiles($request, $pengajuan, $storedPaths);

                // Log draft creation
                $this->logAction($pengajuan, 'created', null, [
                    'jenis_surat_id' => $pengajuan->jenis_surat_id,
                    'changed_fields' => array_keys($pengajuan->data_pemohon ?? []),
                ]);

                return $pengajuan;
            });
        } catch (Throwable $exception) {
            $this->deleteStoredFiles($storedPaths, 'Unable to clean up uploaded files after creating a draft.');

            throw $exception;
        }

        return redirect()->route('pengajuan.show', $pengajuan)
            ->with('success', 'Draft pengajuan berhasil disimpan.');
    }

    public function update(PengajuanSuratRequest $request, PengajuanSurat $pengajuan): RedirectResponse
    {
        abort_unless($request->user()->id === $pengajuan->user_id, 403);
        abort_unless($pengajuan->status === 'draft', 422);

        $validated = $request->validated();
        $storedPaths = [];
        $oldPaths = [];
        $fileActions = []; // Track file uploads/removals for logging

        try {
            DB::transaction(function () use ($request, $pengajuan, $validated, &$storedPaths, &$oldPaths, &$fileActions): void {
                $lockedPengajuan = PengajuanSurat::query()
                    ->lockForUpdate()
                    ->findOrFail($pengajuan->id);

                abort_unless($request->user()->id === $lockedPengajuan->user_id, 403);
                abort_unless($lockedPengajuan->status === 'draft', 422);

                if (array_key_exists('data_pemohon', $validated)) {
                    $oldData = $lockedPengajuan->data_pemohon ?? [];
                    $newData = array_replace($oldData, $validated['data_pemohon']);

                    $lockedPengajuan->update([
                        'data_pemohon' => $newData,
                    ]);

                    // Log data_pemohon update
                    $this->logAction($lockedPengajuan, 'updated', [
                        'changed_fields' => array_keys($validated['data_pemohon']),
                    ], [
                        'changed_fields' => array_keys($validated['data_pemohon']),
                    ]);
                }

                $this->storeFiles($request, $lockedPengajuan, $storedPaths, $oldPaths, $fileActions);
            });
        } catch (Throwable $exception) {
            $this->deleteStoredFiles($storedPaths, 'Unable to clean up uploaded files after updating a draft.');

            throw $exception;
        }

        $this->deleteStoredFiles($oldPaths, 'Unable to remove replaced submission files.');

        // Log file uploads/removals
        foreach ($fileActions as $action) {
            $this->logFileAction($pengajuan, $action);
        }

        return back()->with('success', 'Draft pengajuan diperbarui.');
    }

    public function submit(PengajuanSuratRequest $request, PengajuanSurat $pengajuan): RedirectResponse
    {
        abort_unless($request->user()->id === $pengajuan->user_id, 403);
        abort_unless($pengajuan->status === 'draft', 422);

        $submissionResult = DB::transaction(function () use ($request, $pengajuan): bool|PengajuanSurat|array {
            User::query()
                ->lockForUpdate()
                ->findOrFail($request->user()->id);

            $lockedPengajuan = PengajuanSurat::query()
                ->lockForUpdate()
                ->with('jenisSurat.persyaratans', 'berkas')
                ->findOrFail($pengajuan->id);

            abort_unless($request->user()->id === $lockedPengajuan->user_id, 403);
            abort_unless($lockedPengajuan->status === 'draft', 422);

            $activePengajuan = PengajuanSurat::query()
                ->where('user_id', $lockedPengajuan->user_id)
                ->where('jenis_surat_id', $lockedPengajuan->jenis_surat_id)
                ->whereIn('status', ['submitted', 'processing'])
                ->lockForUpdate()
                ->latest()
                ->first();

            if ($activePengajuan !== null) {
                return $activePengajuan;
            }

            $requiredPersyaratans = $lockedPengajuan->jenisSurat->persyaratans;
            $uploadedPersyaratanIds = $lockedPengajuan->berkas()->pluck('persyaratan_id');

            $missingPersyaratans = $requiredPersyaratans
                ->whereNotIn('id', $uploadedPersyaratanIds)
                ->pluck('name')
                ->values()
                ->all();

            if (! empty($missingPersyaratans)) {
                return ['missing' => $missingPersyaratans];
            }

            $nomorSurat = $this->generateNomorSurat($lockedPengajuan);

            $lockedPengajuan->update([
                'data_pemohon' => $request->validated('data_pemohon'),
                'status' => 'submitted',
                'submitted_at' => now(),
                'nomor_surat' => $nomorSurat,
            ]);

            // Log submission action
            $this->logAction($lockedPengajuan, 'submitted', ['status' => 'draft'], [
                'status' => 'submitted',
                'nomor_surat' => $nomorSurat,
                'submitted_at' => now()->toISOString(),
            ]);

            // Create notification for user
            $this->createNotification($lockedPengajuan->user_id, 'pengajuan_submitted', [
                'pengajuan_id' => $lockedPengajuan->id,
                'pengajuan_uuid' => $lockedPengajuan->uuid,
                'nomor_surat' => $nomorSurat,
                'jenis_surat' => $lockedPengajuan->jenisSurat?->name,
                'message' => "Pengajuan surat {$nomorSurat} berhasil dikirim ke admin.",
            ], $lockedPengajuan);

            return true;
        });

        if ($submissionResult instanceof PengajuanSurat) {
            return redirect()->route('pengajuan.show', $submissionResult)
                ->with('info', 'Pengajuan jenis surat ini masih berjalan. Anda diarahkan ke pengajuan tersebut.');
        }

        if (is_array($submissionResult) && isset($submissionResult['missing'])) {
            $missingNames = implode(', ', $submissionResult['missing']);

            return back()->withErrors([
                'berkas' => "Persyaratan wajib berikut belum dilengkapi: {$missingNames}",
            ]);
        }

        return redirect()->route('pengajuan.riwayat')
            ->with('success', 'Pengajuan surat berhasil dikirim.');
    }

    public function adminIndex(Request $request): Response
    {
        abort_unless($request->user()?->hasRole('admin'), 403);

        $pengajuans = PengajuanSurat::with(['user', 'jenisSurat', 'berkas.persyaratan'])
            ->whereIn('status', ['submitted', 'processing'])
            ->latest()
            ->paginate(15)
            ->withQueryString();

        return Inertia::render('Pengajuan/AdminIndex', ['pengajuans' => $pengajuans]);
    }

    public function updateAdminData(UpdateAdminDataRequest $request, PengajuanSurat $pengajuan): RedirectResponse
    {
        abort_unless($request->user()?->hasRole('admin'), 403);

        $validated = $request->validated();

        DB::transaction(function () use ($pengajuan, $validated): void {
            $lockedPengajuan = PengajuanSurat::query()
                ->lockForUpdate()
                ->findOrFail($pengajuan->id);

            abort_unless(in_array($lockedPengajuan->status, ['submitted', 'processing'], true), 422);

            $oldData = $lockedPengajuan->data_pemohon ?? [];
            $newData = array_replace($oldData, $validated['data_pemohon']);

            $lockedPengajuan->update([
                'data_pemohon' => $newData,
            ]);

            // Log admin data correction
            $this->logAction($lockedPengajuan, 'data_corrected', [
                'changed_fields' => array_keys($validated['data_pemohon']),
            ], [
                'changed_fields' => array_keys($validated['data_pemohon']),
            ]);

            // Create notification for user
            $this->createNotification($lockedPengajuan->user_id, 'pengajuan_data_corrected', [
                'pengajuan_id' => $lockedPengajuan->id,
                'pengajuan_uuid' => $lockedPengajuan->uuid,
                'nomor_surat' => $lockedPengajuan->nomor_surat,
                'jenis_surat' => $lockedPengajuan->jenisSurat?->name,
                'message' => 'Admin telah mengoreksi data pengajuan surat Anda.',
            ], $lockedPengajuan);
        });

        return back()->with('success', 'Data draf surat berhasil diperbarui.');
    }

    public function updateStatus(UpdateStatusRequest $request, PengajuanSurat $pengajuan): RedirectResponse
    {
        abort_unless($request->user()?->hasRole('admin'), 403);

        $validated = $request->validated();

        $oldStatus = $pengajuan->status;

        $updatedPengajuan = DB::transaction(function () use ($request, $pengajuan, $validated, &$oldStatus): PengajuanSurat {
            $lockedPengajuan = PengajuanSurat::query()
                ->lockForUpdate()
                ->findOrFail($pengajuan->id);

            $oldStatus = $lockedPengajuan->status;
            $stateErrors = $request->stateValidationErrors($lockedPengajuan, $validated['status']);
            if ($stateErrors !== []) {
                throw ValidationException::withMessages($stateErrors);
            }

            $oldCatatanAdmin = $lockedPengajuan->catatan_admin;
            $lockedPengajuan->update($validated);

            // Log status change
            $this->logAction($lockedPengajuan, 'status_changed', [
                'status' => $oldStatus,
                'catatan_admin_present' => $oldCatatanAdmin !== null,
            ], [
                'status' => $validated['status'],
                'catatan_admin_present' => ($validated['catatan_admin'] ?? null) !== null,
            ]);

            return $lockedPengajuan->fresh();
        });

        PengajuanStatusChanged::dispatch($updatedPengajuan, $oldStatus, $updatedPengajuan->status);

        return back()->with('success', 'Status pengajuan diperbarui.');
    }

    private function generateNomorSurat(PengajuanSurat $pengajuan): string
    {
        $jenisSurat = $pengajuan->jenisSurat;
        $prefix = strtoupper(mb_substr($jenisSurat->name, 0, 3));
        $year = now()->format('Y');

        $lastNumber = PengajuanSurat::query()
            ->where('jenis_surat_id', $jenisSurat->id)
            ->whereYear('submitted_at', $year)
            ->whereNotNull('nomor_surat')
            ->lockForUpdate()
            ->max('nomor_surat');

        $nextNumber = 1;
        if ($lastNumber) {
            $parts = explode('/', $lastNumber);
            if (count($parts) === 3 && $parts[0] === $prefix && $parts[1] === $year) {
                $nextNumber = (int) $parts[2] + 1;
            }
        }

        return sprintf('%s/%s/%03d', $prefix, $year, $nextNumber);
    }

    /**
     * Store uploaded files and update their metadata inside the caller's transaction.
     *
     * @param  array<int, string>  $storedPaths
     * @param  array<int, string>  $oldPaths
     * @param  array<int, array>  $fileActions
     */
    private function storeFiles(
        PengajuanSuratRequest $request,
        PengajuanSurat $pengajuan,
        array &$storedPaths,
        array &$oldPaths = [],
        array &$fileActions = []
    ): void {
        foreach ($request->file('berkas', []) as $persyaratanId => $file) {
            $path = $file->store("pengajuan/{$pengajuan->uuid}", 'private');

            if (! is_string($path) || $path === '') {
                throw new \RuntimeException('The uploaded submission file could not be stored.');
            }

            $storedPaths[] = $path;

            $metadata = [
                'path' => $path,
                'nama_asli' => $file->getClientOriginalName(),
                'mime_type' => $file->getMimeType() ?: 'application/octet-stream',
                'ukuran' => $file->getSize() ?: 0,
            ];
            $existing = $pengajuan->berkas()->where('persyaratan_id', $persyaratanId)->first();

            if ($existing) {
                $oldPaths[] = $existing->path;
                $fileActions[] = [
                    'action' => 'file_removed',
                    'persyaratan_id' => $persyaratanId,
                    'old_file' => [
                        'path' => $existing->path,
                        'nama_asli' => $existing->nama_asli,
                        'mime_type' => $existing->mime_type,
                        'ukuran' => $existing->ukuran,
                    ],
                    'new_file' => $metadata,
                ];
                $existing->update($metadata);

                continue;
            }

            $pengajuan->berkas()->create([
                ...$metadata,
                'persyaratan_id' => (int) $persyaratanId,
            ]);

            $fileActions[] = [
                'action' => 'file_uploaded',
                'persyaratan_id' => $persyaratanId,
                'old_file' => null,
                'new_file' => $metadata,
            ];
        }
    }

    /**
     * Log file upload/removal action.
     */
    private function logFileAction(PengajuanSurat $pengajuan, array $action): void
    {
        $user = Auth::user();
        PengajuanLog::create([
            'pengajuan_surat_id' => $pengajuan->id,
            'user_id' => $user?->id,
            'action' => $action['action'],
            'old_data' => $action['old_file'] ? ['persyaratan_id' => $action['persyaratan_id']] : null,
            'new_data' => $action['new_file'] ? ['persyaratan_id' => $action['persyaratan_id']] : null,
        ]);
    }

    /**
     * Log action to pengajuan_logs table.
     */
    private function logAction(PengajuanSurat $pengajuan, string $action, ?array $oldData, ?array $newData): void
    {
        $user = Auth::user();

        PengajuanLog::create([
            'pengajuan_surat_id' => $pengajuan->id,
            'user_id' => $user?->id,
            'action' => $action,
            'old_data' => $oldData,
            'new_data' => $newData,
        ]);
    }

    /**
     * Remove sensitive fields from historical audit payloads before sharing them with clients.
     *
     * @param  array<string, mixed>|null  $data
     * @return array<string, mixed>|null
     */
    private function sanitizeAuditData(?array $data): ?array
    {
        if ($data === null) {
            return null;
        }

        $sensitiveKeys = [
            'nama', 'nik', 'nokk', 'alamat', 'jenis_kelamin', 'tempat_lahir',
            'tanggal_lahir', 'agama', 'pekerjaan', 'tujuan_surat', 'keterangan',
            'catatan_admin', 'nama_asli', 'path', 'mime_type', 'ukuran',
            'email', 'ip_address', 'user_agent',
        ];

        if (isset($data['data_pemohon']) && is_array($data['data_pemohon'])) {
            $data['changed_fields'] = array_values(array_unique([
                ...($data['changed_fields'] ?? []),
                ...array_keys($data['data_pemohon']),
            ]));
            unset($data['data_pemohon']);
        }

        if (isset($data['file']) && is_array($data['file'])) {
            unset($data['file']);
        }

        foreach ($data as $key => $value) {
            if (in_array($key, $sensitiveKeys, true)) {
                unset($data[$key]);

                continue;
            }

            if (is_array($value)) {
                $data[$key] = $this->sanitizeAuditData($value);
            }
        }

        return $data === [] ? null : $data;
    }

    /**
     * Create in-app notification.
     */
    private function createNotification(int $userId, string $type, array $data, PengajuanSurat $notifiable): void
    {
        $titles = [
            'pengajuan_submitted' => 'Pengajuan Dikirim',
            'pengajuan_data_corrected' => 'Data Dikoreksi Admin',
            'pengajuan_status_changed' => 'Status Berubah',
        ];

        $messages = [
            'pengajuan_submitted' => $data['message'] ?? 'Pengajuan Anda telah dikirim ke admin.',
            'pengajuan_data_corrected' => $data['message'] ?? 'Admin telah mengoreksi data pengajuan Anda.',
            'pengajuan_status_changed' => $data['message'] ?? 'Status pengajuan Anda telah berubah.',
        ];

        Notification::create([
            'user_id' => $userId,
            'type' => $type,
            'title' => $titles[$type] ?? 'Notifikasi Baru',
            'message' => $messages[$type] ?? 'Ada aktivitas baru pada pengajuan Anda.',
            'notifiable_type' => get_class($notifiable),
            'notifiable_id' => $notifiable->id,
            'data' => $data,
        ]);
    }

    /**
     * Remove stored files and log failures without hiding the original operation result.
     *
     * @param  array<int, string>  $paths
     */
    private function deleteStoredFiles(array $paths, string $message): void
    {
        if ($paths === []) {
            return;
        }

        try {
            if (! Storage::disk('private')->delete($paths)) {
                Log::error($message, ['file_count' => count($paths)]);
            }
        } catch (Throwable $exception) {
            Log::error($message, [
                'file_count' => count($paths),
                'exception' => $exception,
            ]);
        }
    }
}
