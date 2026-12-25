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
    public function create(Request $request, JenisSurat $letterType): Response
    {
        $letterType->load(['form', 'persyaratans']);

        return Inertia::render('Pengajuan/Create', [
            'jenisSurat' => $letterType,
        ]);
    }

    public function index(Request $request): Response
    {
        $letterTypes = JenisSurat::with(['form', 'persyaratans'])->latest()->get();

        return Inertia::render('Welcome', [
            'jenisSurats' => $letterTypes,
            'canLogin' => true,
            'canRegister' => true,
            'pengajuanSaya' => $request->user()
                ? PengajuanSurat::query()
                    ->select(['id', 'uuid', 'user_id', 'jenis_surat_id', 'status', 'nomor_surat', 'created_at'])
                    ->with('jenisSurat:id,name')
                    ->where('user_id', $request->user()->id)
                    ->latest()
                    ->limit(5)
                    ->get()
                : [],
        ]);
    }

    public function history(Request $request): Response
    {
        $applications = PengajuanSurat::with(['jenisSurat', 'berkas'])
            ->where('user_id', $request->user()->id)
            ->latest()
            ->get();

        return Inertia::render('Pengajuan/Riwayat', [
            'pengajuans' => $applications,
        ]);
    }

    public function show(Request $request, PengajuanSurat $application): Response
    {
        abort_unless($request->user()->id === $application->user_id || $request->user()->hasRole('admin'), 403);

        $application->load([
            'jenisSurat.form',
            'jenisSurat.persyaratans',
            'berkas.persyaratan',
            'logs.user:id,name',
        ]);

        $application->setRelation('logs', $application->logs->map(function (PengajuanLog $log): PengajuanLog {
            $log->setAttribute('old_data', $this->sanitizeAuditData($log->old_data));
            $log->setAttribute('new_data', $this->sanitizeAuditData($log->new_data));
            $log->makeHidden(['ip_address', 'user_agent']);

            return $log;
        }));

        return Inertia::render('Pengajuan/Detail', [
            'pengajuan' => $application,
            'canEditRequestData' => $request->user()->hasRole('admin')
                && in_array($application->status, ['submitted', 'processing'], true),
            'canSubmit' => $request->user()->id === $application->user_id
                && $application->status === 'draft',
        ]);
    }

    public function download(Request $request, PengajuanSurat $application, BerkasPengajuan $attachment): StreamedResponse
    {
        abort_unless($request->user()->id === $application->user_id || $request->user()->hasRole('admin'), 403);
        abort_unless($attachment->pengajuan_surat_id === $application->id, 404);

        $disk = Storage::disk('private');
        abort_unless($disk->exists($attachment->path), 404);

        $safeFilename = $this->sanitizeFilename($attachment->nama_asli);

        return $disk->download($attachment->path, $safeFilename, [
            'X-Content-Type-Options' => 'nosniff',
        ]);
    }

    public function store(PengajuanSuratRequest $request): RedirectResponse
    {
        $letterTypeId = (int) $request->validated('jenis_surat_id');
        $storedPaths = [];

        try {
            $result = DB::transaction(function () use ($request, $letterTypeId, &$storedPaths): array {
                User::query()
                    ->lockForUpdate()
                    ->findOrFail($request->user()->id);

                $existingDraft = PengajuanSurat::query()
                    ->where('user_id', $request->user()->id)
                    ->where('jenis_surat_id', $letterTypeId)
                    ->where('status', 'draft')
                    ->lockForUpdate()
                    ->first();

                if ($existingDraft !== null) {
                    return ['existing' => $existingDraft];
                }

                $application = PengajuanSurat::create([
                    'user_id' => $request->user()->id,
                    'jenis_surat_id' => $letterTypeId,
                    'data_pemohon' => $request->validated('data_pemohon', []),
                    'status' => 'draft',
                ]);

                $this->storeFiles($request, $application, $storedPaths);

                $this->logAction($application, 'created', null, [
                    'jenis_surat_id' => $application->jenis_surat_id,
                    'changed_fields' => array_keys($application->data_pemohon ?? []),
                ]);

                return ['created' => $application];
            });
        } catch (Throwable $exception) {
            $this->deleteStoredFiles($storedPaths, 'Unable to clean up uploaded files after creating a draft.');

            throw $exception;
        }

        if (isset($result['existing'])) {
            return redirect()->route('pengajuan.show', $result['existing'])
                ->with('info', 'Anda sudah memiliki draft untuk jenis surat ini. Diarahkan ke draft yang ada.');
        }

        return redirect()->route('pengajuan.show', $result['created'])
            ->with('success', 'Draft pengajuan berhasil disimpan.');
    }

    public function update(PengajuanSuratRequest $request, PengajuanSurat $application): RedirectResponse
    {
        abort_unless($request->user()->id === $application->user_id, 403);
        abort_unless($application->status === 'draft', 422);

        $validated = $request->validated();
        $storedPaths = [];
        $oldPaths = [];

        try {
            DB::transaction(function () use ($request, $application, $validated, &$storedPaths, &$oldPaths): void {
                $lockedApplication = PengajuanSurat::query()
                    ->lockForUpdate()
                    ->findOrFail($application->id);

                abort_unless($request->user()->id === $lockedApplication->user_id, 403);
                abort_unless($lockedApplication->status === 'draft', 422);

                if (array_key_exists('data_pemohon', $validated)) {
                    $oldApplicantData = $lockedApplication->data_pemohon ?? [];
                    $newApplicantData = array_replace($oldApplicantData, $validated['data_pemohon']);

                    $lockedApplication->update([
                        'data_pemohon' => $newApplicantData,
                    ]);

                    $changedFields = array_keys($validated['data_pemohon']);
                    $this->logAction($lockedApplication, 'updated', [
                        'changed_fields' => $changedFields,
                    ], [
                        'changed_fields' => $changedFields,
                    ]);
                }

                $fileActions = [];
                $this->storeFiles($request, $lockedApplication, $storedPaths, $oldPaths, $fileActions);

                foreach ($fileActions as $fileAction) {
                    $this->logFileAction($lockedApplication, $fileAction);
                }
            });
        } catch (Throwable $exception) {
            $this->deleteStoredFiles($storedPaths, 'Unable to clean up uploaded files after updating a draft.');

            throw $exception;
        }

        $this->deleteStoredFiles($oldPaths, 'Unable to remove replaced submission files.');

        return back()->with('success', 'Draft pengajuan diperbarui.');
    }

    public function submit(PengajuanSuratRequest $request, PengajuanSurat $application): RedirectResponse
    {
        abort_unless($request->user()->id === $application->user_id, 403);
        abort_unless($application->status === 'draft', 422);

        $submissionResult = DB::transaction(function () use ($request, $application): bool|PengajuanSurat|array {
            User::query()
                ->lockForUpdate()
                ->findOrFail($request->user()->id);

            $lockedApplication = PengajuanSurat::query()
                ->lockForUpdate()
                ->with(['jenisSurat.persyaratans', 'berkas', 'user:id,name'])
                ->findOrFail($application->id);

            abort_unless($request->user()->id === $lockedApplication->user_id, 403);
            abort_unless($lockedApplication->status === 'draft', 422);

            $activeApplication = PengajuanSurat::query()
                ->where('user_id', $lockedApplication->user_id)
                ->where('jenis_surat_id', $lockedApplication->jenis_surat_id)
                ->whereIn('status', ['submitted', 'processing'])
                ->lockForUpdate()
                ->latest()
                ->first();

            if ($activeApplication !== null) {
                return $activeApplication;
            }

            $requiredRequirements = $lockedApplication->jenisSurat->persyaratans;
            $uploadedRequirementIds = $lockedApplication->berkas()->pluck('persyaratan_id');

            $missingRequirements = $requiredRequirements
                ->whereNotIn('id', $uploadedRequirementIds)
                ->pluck('name')
                ->values()
                ->all();

            if (! empty($missingRequirements)) {
                return ['missing' => $missingRequirements];
            }

            $letterType = JenisSurat::query()
                ->lockForUpdate()
                ->findOrFail($lockedApplication->jenis_surat_id);

            $letterNumber = $this->generateLetterNumber($letterType);
            $submittedAt = now();

            $lockedApplication->update([
                'data_pemohon' => $request->validated('data_pemohon'),
                'status' => 'submitted',
                'submitted_at' => $submittedAt,
                'nomor_surat' => $letterNumber,
            ]);

            $this->logAction($lockedApplication, 'submitted', ['status' => 'draft'], [
                'status' => 'submitted',
                'nomor_surat' => $letterNumber,
                'submitted_at' => $submittedAt->toISOString(),
            ]);

            $this->createNotification($lockedApplication->user_id, 'pengajuan_submitted', [
                'pengajuan_id' => $lockedApplication->id,
                'pengajuan_uuid' => $lockedApplication->uuid,
                'nomor_surat' => $letterNumber,
                'jenis_surat' => $letterType->name,
                'message' => "Pengajuan surat {$letterNumber} berhasil dikirim ke admin.",
            ], $lockedApplication);

            $adminIds = User::query()
                ->whereHas('roles', fn ($query) => $query->where('name', 'admin')->where('guard_name', 'web'))
                ->pluck('id');
            $applicantName = (string) ($lockedApplication->user?->name ?? 'Warga');

            foreach ($adminIds as $adminId) {
                $this->createNotification((int) $adminId, 'pengajuan_submitted_admin', [
                    'pengajuan_id' => $lockedApplication->id,
                    'pengajuan_uuid' => $lockedApplication->uuid,
                    'nomor_surat' => $letterNumber,
                    'jenis_surat' => $letterType->name,
                    'message' => "Pengajuan baru {$letterNumber} ({$letterType->name}) dari {$applicantName} menunggu diproses.",
                ], $lockedApplication);
            }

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

        $statusFilter = $request->string('status')->trim()->value();
        $search = $request->string('q')->trim()->value();
        $effectiveStatus = $statusFilter !== '' ? $statusFilter : 'active';

        $query = PengajuanSurat::query()
            ->select([
                'id',
                'uuid',
                'user_id',
                'jenis_surat_id',
                'status',
                'catatan_admin',
                'nomor_surat',
                'submitted_at',
                'created_at',
                'updated_at',
            ])
            ->with(['user:id,name,email', 'jenisSurat:id,name', 'berkas.persyaratan']);

        if ($effectiveStatus === 'active') {
            $query->whereIn('status', ['submitted', 'processing']);
        } elseif ($effectiveStatus === 'all') {
            $query->whereIn('status', ['submitted', 'processing', 'approved', 'rejected']);
        } elseif (in_array($effectiveStatus, ['submitted', 'processing', 'approved', 'rejected'], true)) {
            $query->where('status', $effectiveStatus);
        } else {
            $effectiveStatus = 'active';
            $query->whereIn('status', ['submitted', 'processing']);
        }

        if ($search !== '') {
            $query->where(function ($builder) use ($search): void {
                $builder->where('nomor_surat', 'like', "%{$search}%")
                    ->orWhereHas('user', function ($userQuery) use ($search): void {
                        $userQuery->where('name', 'like', "%{$search}%");
                    })
                    ->orWhereHas('jenisSurat', function ($letterQuery) use ($search): void {
                        $letterQuery->where('name', 'like', "%{$search}%");
                    });
            });
        }

        $applications = $query->latest()->paginate(15)->withQueryString();

        $countsRow = PengajuanSurat::query()
            ->selectRaw("SUM(CASE WHEN status IN ('submitted', 'processing') THEN 1 ELSE 0 END) as active_count")
            ->selectRaw("SUM(CASE WHEN status IN ('submitted', 'processing', 'approved', 'rejected') THEN 1 ELSE 0 END) as all_count")
            ->selectRaw("SUM(CASE WHEN status = 'submitted' THEN 1 ELSE 0 END) as submitted_count")
            ->selectRaw("SUM(CASE WHEN status = 'processing' THEN 1 ELSE 0 END) as processing_count")
            ->selectRaw("SUM(CASE WHEN status = 'approved' THEN 1 ELSE 0 END) as approved_count")
            ->selectRaw("SUM(CASE WHEN status = 'rejected' THEN 1 ELSE 0 END) as rejected_count")
            ->first();

        return Inertia::render('Pengajuan/AdminIndex', [
            'pengajuans' => $applications,
            'filters' => [
                'status' => $effectiveStatus,
                'q' => $search,
            ],
            'statusCounts' => [
                'active' => (int) ($countsRow?->active_count ?? 0),
                'all' => (int) ($countsRow?->all_count ?? 0),
                'submitted' => (int) ($countsRow?->submitted_count ?? 0),
                'processing' => (int) ($countsRow?->processing_count ?? 0),
                'approved' => (int) ($countsRow?->approved_count ?? 0),
                'rejected' => (int) ($countsRow?->rejected_count ?? 0),
            ],
        ]);
    }

    public function updateAdminData(UpdateAdminDataRequest $request, PengajuanSurat $application): RedirectResponse
    {
        abort_unless($request->user()?->hasRole('admin'), 403);

        $validated = $request->validated();

        DB::transaction(function () use ($application, $validated): void {
            $lockedApplication = PengajuanSurat::query()
                ->with('jenisSurat:id,name')
                ->lockForUpdate()
                ->findOrFail($application->id);

            abort_unless(in_array($lockedApplication->status, ['submitted', 'processing'], true), 422);

            $oldApplicantData = $lockedApplication->data_pemohon ?? [];
            $newApplicantData = array_replace($oldApplicantData, $validated['data_pemohon']);

            $lockedApplication->update([
                'data_pemohon' => $newApplicantData,
            ]);

            $changedFields = array_keys($validated['data_pemohon']);
            $this->logAction($lockedApplication, 'data_corrected', [
                'changed_fields' => $changedFields,
            ], [
                'changed_fields' => $changedFields,
            ]);

            $this->createNotification($lockedApplication->user_id, 'pengajuan_data_corrected', [
                'pengajuan_id' => $lockedApplication->id,
                'pengajuan_uuid' => $lockedApplication->uuid,
                'nomor_surat' => $lockedApplication->nomor_surat,
                'jenis_surat' => $lockedApplication->jenisSurat?->name,
                'message' => 'Admin telah mengoreksi data pengajuan surat Anda.',
            ], $lockedApplication);
        });

        return back()->with('success', 'Data draf surat berhasil diperbarui.');
    }

    public function updateStatus(UpdateStatusRequest $request, PengajuanSurat $application): RedirectResponse
    {
        abort_unless($request->user()?->hasRole('admin'), 403);

        $validated = $request->validated();
        $oldStatus = $application->status;

        $updatedApplication = DB::transaction(function () use ($request, $application, $validated, &$oldStatus): PengajuanSurat {
            $lockedApplication = PengajuanSurat::query()
                ->lockForUpdate()
                ->findOrFail($application->id);

            $oldStatus = $lockedApplication->status;
            $stateErrors = $request->stateValidationErrors($lockedApplication, $validated['status']);
            if ($stateErrors !== []) {
                throw ValidationException::withMessages($stateErrors);
            }

            $oldAdminNote = $lockedApplication->catatan_admin;
            $lockedApplication->update($validated);

            $this->logAction($lockedApplication, 'status_changed', [
                'status' => $oldStatus,
                'catatan_admin_present' => $oldAdminNote !== null,
            ], [
                'status' => $validated['status'],
                'catatan_admin_present' => ($validated['catatan_admin'] ?? null) !== null,
            ]);

            return $lockedApplication->fresh();
        });

        PengajuanStatusChanged::dispatch($updatedApplication, $oldStatus, $updatedApplication->status);

        return back()->with('success', 'Status pengajuan diperbarui.');
    }

    private function generateLetterNumber(JenisSurat $letterType): string
    {
        $words = preg_split('/\s+/', trim($letterType->name)) ?: [];
        $acronym = '';

        foreach ($words as $word) {
            $cleanWord = preg_replace('/[^A-Za-z]/', '', $word) ?? '';
            if ($cleanWord !== '') {
                $acronym .= strtoupper($cleanWord[0]);
            }

            if (strlen($acronym) === 4) {
                break;
            }
        }

        if ($acronym === '') {
            $acronym = 'SRT';
        }

        $prefix = "{$acronym}-{$letterType->id}";
        $year = now()->format('Y');

        $existingNumbers = PengajuanSurat::query()
            ->where('nomor_surat', 'like', "{$prefix}/{$year}/%")
            ->lockForUpdate()
            ->pluck('nomor_surat');

        $maxSequence = 0;
        foreach ($existingNumbers as $existingNumber) {
            $parts = explode('/', (string) $existingNumber);
            $sequencePart = end($parts);
            if (is_string($sequencePart) && ctype_digit($sequencePart)) {
                $maxSequence = max($maxSequence, (int) $sequencePart);
            }
        }

        $nextSequence = $maxSequence + 1;

        return sprintf('%s/%s/%03d', $prefix, $year, $nextSequence);
    }

    /**
     * Store uploaded files and update their metadata inside the caller's transaction.
     *
     * @param  array<int, string>  $storedPaths
     * @param  array<int, string>  $oldPaths
     * @param  array<int, array<string, mixed>>  $fileActions
     */
    private function storeFiles(
        PengajuanSuratRequest $request,
        PengajuanSurat $application,
        array &$storedPaths,
        array &$oldPaths = [],
        array &$fileActions = []
    ): void {
        foreach ($request->file('berkas', []) as $requirementId => $uploadedFile) {
            $path = $uploadedFile->store("pengajuan/{$application->uuid}", 'private');

            if (! is_string($path) || $path === '') {
                throw new \RuntimeException('The uploaded submission file could not be stored.');
            }

            $storedPaths[] = $path;

            $metadata = [
                'path' => $path,
                'nama_asli' => $this->sanitizeFilename($uploadedFile->getClientOriginalName()),
                'mime_type' => $uploadedFile->getMimeType() ?: 'application/octet-stream',
                'ukuran' => $uploadedFile->getSize() ?: 0,
            ];
            $existingAttachment = $application->berkas()->where('persyaratan_id', $requirementId)->first();

            if ($existingAttachment) {
                $oldPaths[] = $existingAttachment->path;
                $fileActions[] = [
                    'action' => 'file_replaced',
                    'persyaratan_id' => $requirementId,
                    'old_file' => [
                        'path' => $existingAttachment->path,
                        'nama_asli' => $existingAttachment->nama_asli,
                        'mime_type' => $existingAttachment->mime_type,
                        'ukuran' => $existingAttachment->ukuran,
                    ],
                    'new_file' => $metadata,
                ];
                $existingAttachment->update($metadata);

                continue;
            }

            $application->berkas()->create([
                ...$metadata,
                'persyaratan_id' => (int) $requirementId,
            ]);

            $fileActions[] = [
                'action' => 'file_uploaded',
                'persyaratan_id' => $requirementId,
                'old_file' => null,
                'new_file' => $metadata,
            ];
        }
    }

    /**
     * Log file upload or replacement action.
     *
     * @param  array<string, mixed>  $fileAction
     */
    private function logFileAction(PengajuanSurat $application, array $fileAction): void
    {
        $actor = Auth::user();

        PengajuanLog::create([
            'pengajuan_surat_id' => $application->id,
            'user_id' => $actor?->id,
            'action' => $fileAction['action'],
            'old_data' => $fileAction['old_file'] ? ['persyaratan_id' => $fileAction['persyaratan_id']] : null,
            'new_data' => $fileAction['new_file'] ? ['persyaratan_id' => $fileAction['persyaratan_id']] : null,
        ]);
    }

    /**
     * Log action to pengajuan_logs table.
     *
     * @param  array<string, mixed>|null  $oldData
     * @param  array<string, mixed>|null  $newData
     */
    private function logAction(PengajuanSurat $application, string $action, ?array $oldData, ?array $newData): void
    {
        $actor = Auth::user();

        PengajuanLog::create([
            'pengajuan_surat_id' => $application->id,
            'user_id' => $actor?->id,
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
     * Create an in-app notification record.
     *
     * @param  array<string, mixed>  $data
     */
    private function createNotification(int $userId, string $type, array $data, PengajuanSurat $notifiable): void
    {
        $titles = [
            'pengajuan_submitted' => 'Pengajuan Dikirim',
            'pengajuan_submitted_admin' => 'Pengajuan Baru Masuk',
            'pengajuan_data_corrected' => 'Data Dikoreksi Admin',
            'pengajuan_status_changed' => 'Status Berubah',
        ];

        $messages = [
            'pengajuan_submitted' => $data['message'] ?? 'Pengajuan Anda telah dikirim ke admin.',
            'pengajuan_submitted_admin' => $data['message'] ?? 'Ada pengajuan surat baru yang menunggu diproses.',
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

    /**
     * Sanitize an uploaded filename to avoid path separators or control characters in headers.
     */
    private function sanitizeFilename(string $filename): string
    {
        $clean = basename(str_replace(['\\', "\0", "\r", "\n"], ['/', '', '', ''], $filename));
        $clean = trim(str_replace('/', '_', $clean));

        return $clean !== '' ? $clean : 'berkas';
    }
}
