<?php

namespace App\Http\Controllers;

use App\Events\PengajuanStatusChanged;
use App\Http\Requests\PengajuanSuratRequest;
use App\Http\Requests\UpdateAdminDataRequest;
use App\Http\Requests\UpdateStatusRequest;
use App\Http\Requests\UploadResultDocumentRequest;
use App\Mail\PengajuanStatusMail;
use App\Models\BerkasPengajuan;
use App\Models\JenisSurat;
use App\Models\Notification;
use App\Models\PengajuanLog;
use App\Models\PengajuanSurat;
use App\Models\User;
use App\Services\SuratDocumentService;
use App\Support\FormulirPengantarRegistry;
use App\Support\SqlLike;
use App\Support\SuratTemplateRegistry;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Facades\Mail;
use Illuminate\Support\Facades\Storage;
use Illuminate\Validation\ValidationException;
use Inertia\Inertia;
use Inertia\Response;
use Symfony\Component\HttpFoundation\BinaryFileResponse;
use Symfony\Component\HttpFoundation\HeaderUtils;
use Symfony\Component\HttpFoundation\Response as SymfonyResponse;
use Symfony\Component\HttpFoundation\StreamedResponse;
use Throwable;

class PengajuanSuratController extends Controller
{
    private const INLINE_PREVIEW_MIME_TYPES = [
        'application/pdf',
        'image/jpeg',
        'image/png',
    ];

    public function create(Request $request, JenisSurat $letterType): Response|RedirectResponse
    {
        $existingApplication = PengajuanSurat::query()
            ->where('user_id', $request->user()->id)
            ->where('jenis_surat_id', $letterType->id)
            ->whereIn('status', array_unique([PengajuanSurat::STATUS_DRAFT, ...PengajuanSurat::ACTIVE_STATUSES]))
            ->latest()
            ->first();

        if ($existingApplication !== null) {
            $message = match ($existingApplication->status) {
                PengajuanSurat::STATUS_DRAFT => 'Anda sudah memiliki draf untuk jenis surat ini. Diarahkan ke draf yang ada.',
                PengajuanSurat::STATUS_REVISION => 'Pengajuan jenis surat ini memerlukan revisi. Anda diarahkan ke pengajuan tersebut.',
                default => 'Pengajuan jenis surat ini masih berjalan. Anda diarahkan ke pengajuan tersebut.',
            };

            return redirect()->route('pengajuan.show', $existingApplication)
                ->with('info', $message);
        }

        $letterType->load(['form', 'persyaratans']);
        $user = $request->user();
        $templateSchema = SuratTemplateRegistry::resolveByName($letterType->name);

        $defaults = array_filter([
            'nama' => $user?->name,
            'nik' => $user?->nik,
            'nokk' => $user?->nokk,
            'alamat' => $user?->alamat,
            'jenis_kelamin' => $user?->jenis_kelamin,
            'tempat_lahir' => $user?->tempat_lahir,
            'tanggal_lahir' => $user?->tanggal_lahir,
            'agama' => $user?->agama,
            'pekerjaan' => $user?->pekerjaan,
            'alamat_domisili' => $user?->alamat,
            'kelurahan_ktp' => 'Tobekgodang',
            'kecamatan_ktp' => 'Binawidya',
            'kewarganegaraan_ayah' => 'Indonesia',
            'kewarganegaraan_ibu' => 'Indonesia',
            'alm_kewarganegaraan' => 'Indonesia',
            'pasangan_kewarganegaraan' => 'Indonesia',
        ], fn (mixed $value): bool => is_string($value) && trim($value) !== '');

        return Inertia::render('Pengajuan/Create', [
            'jenisSurat' => $letterType,
            'templateSchema' => $templateSchema,
            'applicantDefaults' => $defaults,
            'referralForm' => FormulirPengantarRegistry::resolveForLetter($letterType->name),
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
        $statusFilter = $request->string('status')->trim()->value();
        $search = $request->string('q')->trim()->value();
        $validStatuses = array_keys(PengajuanSurat::STATUS_LABELS);
        $effectiveStatus = $statusFilter !== '' && ($statusFilter === 'all' || in_array($statusFilter, $validStatuses, true))
            ? $statusFilter
            : 'all';

        $query = PengajuanSurat::query()
            ->with('jenisSurat:id,name')
            ->where('user_id', $request->user()->id);

        if ($effectiveStatus !== 'all') {
            $query->where('status', $effectiveStatus);
        }

        if ($search !== '') {
            $query->where(function ($builder) use ($search): void {
                SqlLike::whereContains($builder, 'nomor_surat', $search);
                $builder->orWhereHas('jenisSurat', function ($letterQuery) use ($search): void {
                    SqlLike::whereContains($letterQuery, 'name', $search);
                });
            });
        }

        $applications = $query->latest()->orderByDesc('id')->paginate(10)->withQueryString();

        return Inertia::render('Pengajuan/Riwayat', [
            'pengajuans' => $applications,
            'filters' => [
                'status' => $effectiveStatus,
                'q' => $search,
            ],
        ]);
    }

    public function show(Request $request, PengajuanSurat $application): Response
    {
        $user = $request->user();
        $isOwner = $user->id === $application->user_id;
        $isAdmin = $user->hasRole('admin');

        abort_unless($isOwner || ($isAdmin && $application->status !== PengajuanSurat::STATUS_DRAFT), 403);

        $application->load([
            'user:id,name,email,nik',
            'resultUploader:id,name',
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

        $requiredRequirements = $application->jenisSurat?->persyaratans ?? collect();
        $requiredIds = $requiredRequirements->pluck('id')->all();
        $uploadedIds = $application->berkas->pluck('persyaratan_id')->all();

        $missingRequirements = $requiredRequirements
            ->whereNotIn('id', $uploadedIds)
            ->values()
            ->map(fn ($requirement): array => [
                'id' => $requirement->id,
                'name' => $requirement->name,
            ])
            ->all();

        $historicalFiles = $application->berkas
            ->filter(fn (BerkasPengajuan $file): bool => ! in_array($file->persyaratan_id, $requiredIds, true))
            ->values()
            ->map(fn (BerkasPengajuan $file): array => [
                'id' => $file->id,
                'persyaratan_id' => $file->persyaratan_id,
                'nama_asli' => $file->nama_asli,
                'mime_type' => $file->mime_type,
                'persyaratan_name' => $file->persyaratan?->name,
            ])
            ->all();

        return Inertia::render('Pengajuan/Detail', [
            'pengajuan' => $application,
            'templateSchema' => SuratTemplateRegistry::resolveByName($application->jenisSurat?->name),
            'missingRequirements' => $missingRequirements,
            'historicalFiles' => $historicalFiles,
            'canEditRequestData' => $isAdmin
                && in_array($application->status, [
                    PengajuanSurat::STATUS_SUBMITTED,
                    PengajuanSurat::STATUS_PROCESSING,
                    PengajuanSurat::STATUS_REVISION,
                ], true),
            'canSubmit' => $isOwner && $application->isEditableByOwner(),
            'canDelete' => $isOwner && $application->status === PengajuanSurat::STATUS_DRAFT,
            'canUploadResult' => $isAdmin && $application->status === PengajuanSurat::STATUS_APPROVED,
        ]);
    }

    public function destroy(Request $request, PengajuanSurat $application): RedirectResponse
    {
        abort_unless($request->user()->id === $application->user_id, 403);
        abort_unless($application->status === PengajuanSurat::STATUS_DRAFT, 422);

        DB::transaction(function () use ($request, $application): void {
            $lockedApplication = PengajuanSurat::query()
                ->with('berkas')
                ->lockForUpdate()
                ->findOrFail($application->id);

            abort_unless($request->user()->id === $lockedApplication->user_id, 403);
            abort_unless($lockedApplication->status === PengajuanSurat::STATUS_DRAFT, 422);

            $filePaths = $lockedApplication->berkas
                ->pluck('path')
                ->filter(fn ($path): bool => is_string($path) && $path !== '')
                ->values()
                ->all();

            if (filled($lockedApplication->hasil_surat_path)) {
                $filePaths[] = $lockedApplication->hasil_surat_path;
            }

            $lockedApplication->delete();

            DB::afterCommit(function () use ($filePaths): void {
                $this->deleteStoredFiles($filePaths, 'Unable to remove draft files after deleting a draft.');
            });
        });

        return redirect()->route('pengajuan.riwayat')
            ->with('success', 'Draf pengajuan berhasil dihapus.');
    }

    public function download(Request $request, PengajuanSurat $application, BerkasPengajuan $attachment): StreamedResponse
    {
        $user = $request->user();
        $isOwner = $user->id === $application->user_id;
        $isAdmin = $user->hasRole('admin');

        abort_unless($isOwner || ($isAdmin && $application->status !== PengajuanSurat::STATUS_DRAFT), 403);
        abort_unless($attachment->pengajuan_surat_id === $application->id, 404);

        return $this->streamPrivateFile(
            $attachment->path,
            $attachment->nama_asli,
            $attachment->mime_type,
            $request->boolean('preview'),
        );
    }

    public function downloadResultDocument(Request $request, PengajuanSurat $application): StreamedResponse
    {
        $user = $request->user();
        $isOwner = $user->id === $application->user_id;
        $isAdmin = $user->hasRole('admin');

        abort_unless($isOwner || ($isAdmin && $application->status !== PengajuanSurat::STATUS_DRAFT), 403);
        abort_if(blank($application->hasil_surat_path), 404);

        return $this->streamPrivateFile(
            $application->hasil_surat_path,
            $application->hasil_surat_nama ?: 'surat-hasil.pdf',
            'application/pdf',
            $request->boolean('preview'),
        );
    }

    public function uploadResultDocument(UploadResultDocumentRequest $request, PengajuanSurat $application): RedirectResponse
    {
        abort_unless($request->user()?->hasRole('admin'), 403);
        abort_unless($application->status === PengajuanSurat::STATUS_APPROVED, 422);

        $uploadedFile = $request->file('hasil_surat');
        $storedPath = $uploadedFile->store("hasil-surat/{$application->uuid}", 'private');

        if (! is_string($storedPath) || $storedPath === '') {
            throw new \RuntimeException('The result PDF file could not be stored.');
        }

        try {
            DB::transaction(function () use ($request, $application, $uploadedFile, $storedPath): void {
                $lockedApplication = PengajuanSurat::query()
                    ->with('jenisSurat:id,name')
                    ->lockForUpdate()
                    ->findOrFail($application->id);

                abort_unless($lockedApplication->status === PengajuanSurat::STATUS_APPROVED, 422);

                $oldPath = $lockedApplication->hasil_surat_path;
                $oldFileName = filled($lockedApplication->hasil_surat_nama)
                    ? $this->sanitizeFilename($lockedApplication->hasil_surat_nama)
                    : null;
                $safeName = $this->sanitizeFilename($uploadedFile->getClientOriginalName());

                $lockedApplication->update([
                    'hasil_surat_path' => $storedPath,
                    'hasil_surat_nama' => $safeName,
                    'hasil_surat_uploaded_at' => now(),
                    'hasil_surat_uploaded_by' => $request->user()->id,
                ]);

                $this->logAction($lockedApplication, 'result_uploaded', [
                    'replaced' => filled($oldPath),
                    'file_name' => $oldFileName,
                ], [
                    'has_result_document' => true,
                    'file_name' => $safeName,
                ]);

                $letterNumber = $lockedApplication->nomor_surat ?? $lockedApplication->uuid;
                $this->createNotification($lockedApplication->user_id, 'pengajuan_result_uploaded', [
                    'pengajuan_id' => $lockedApplication->id,
                    'pengajuan_uuid' => $lockedApplication->uuid,
                    'nomor_surat' => $lockedApplication->nomor_surat,
                    'jenis_surat' => $lockedApplication->jenisSurat?->name,
                    'message' => "Surat hasil untuk pengajuan {$letterNumber} telah tersedia dan siap diunduh.",
                ], $lockedApplication);

                if (filled($oldPath) && $oldPath !== $storedPath) {
                    DB::afterCommit(function () use ($oldPath): void {
                        $this->deleteStoredFiles([$oldPath], 'Unable to remove replaced result PDF file.');
                    });
                }
            });
        } catch (Throwable $exception) {
            $this->deleteStoredFiles([$storedPath], 'Unable to clean up uploaded result PDF file after failure.');

            throw $exception;
        }

        return back()->with('success', 'Surat hasil berhasil diunggah.');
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

                $existingApplication = PengajuanSurat::query()
                    ->where('user_id', $request->user()->id)
                    ->where('jenis_surat_id', $letterTypeId)
                    ->whereIn('status', array_unique([PengajuanSurat::STATUS_DRAFT, ...PengajuanSurat::ACTIVE_STATUSES]))
                    ->lockForUpdate()
                    ->latest()
                    ->first();

                if ($existingApplication !== null) {
                    return ['existing' => $existingApplication];
                }

                $application = PengajuanSurat::create([
                    'user_id' => $request->user()->id,
                    'jenis_surat_id' => $letterTypeId,
                    'data_pemohon' => $request->validated('data_pemohon', []),
                    'status' => PengajuanSurat::STATUS_DRAFT,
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
            $existing = $result['existing'];
            $message = match ($existing->status) {
                PengajuanSurat::STATUS_DRAFT => 'Anda sudah memiliki draf untuk jenis surat ini. Diarahkan ke draf yang ada.',
                PengajuanSurat::STATUS_REVISION => 'Pengajuan jenis surat ini memerlukan revisi. Anda diarahkan ke pengajuan tersebut.',
                default => 'Pengajuan jenis surat ini masih berjalan. Anda diarahkan ke pengajuan tersebut.',
            };

            return redirect()->route('pengajuan.show', $existing)
                ->with('info', $message);
        }

        return redirect()->route('pengajuan.show', $result['created'])
            ->with('success', 'Draf pengajuan berhasil disimpan.');
    }

    public function update(PengajuanSuratRequest $request, PengajuanSurat $application): RedirectResponse
    {
        abort_unless($request->user()->id === $application->user_id, 403);
        abort_unless($application->isEditableByOwner(), 422);

        $validated = $request->validated();
        $letterTypeId = (int) $application->jenis_surat_id;
        $storedPaths = [];
        $oldPaths = [];
        $currentStatus = $application->status;

        try {
            DB::transaction(function () use ($request, $application, $letterTypeId, $validated, &$storedPaths, &$oldPaths, &$currentStatus): void {
                $lockedLetterType = JenisSurat::query()
                    ->lockForUpdate()
                    ->findOrFail($letterTypeId);

                $lockedApplication = PengajuanSurat::query()
                    ->lockForUpdate()
                    ->findOrFail($application->id);

                abort_unless($request->user()->id === $lockedApplication->user_id, 403);
                abort_unless($lockedApplication->isEditableByOwner(), 422);
                abort_unless((int) $lockedApplication->jenis_surat_id === (int) $lockedLetterType->id, 409);
                $currentStatus = $lockedApplication->status;

                $uploadedFiles = $request->file('berkas', []);
                if (is_array($uploadedFiles) && $uploadedFiles !== []) {
                    $allowedRequirementIds = $lockedLetterType->persyaratans()
                        ->pluck('persyaratans.id')
                        ->map(fn ($id): string => (string) $id)
                        ->all();

                    $fileErrors = [];
                    foreach (array_keys($uploadedFiles) as $requirementId) {
                        if (! in_array((string) $requirementId, $allowedRequirementIds, true)) {
                            $fileErrors["berkas.{$requirementId}"] = 'Persyaratan berkas tidak sesuai dengan jenis surat yang dipilih.';
                        }
                    }

                    if ($fileErrors !== []) {
                        throw ValidationException::withMessages($fileErrors);
                    }
                }

                if (array_key_exists('data_pemohon', $validated)) {
                    $oldApplicantData = is_array($lockedApplication->data_pemohon) ? $lockedApplication->data_pemohon : [];
                    $newApplicantData = array_replace($oldApplicantData, $validated['data_pemohon']);
                    $changedFields = $this->diffApplicantDataKeys($oldApplicantData, $newApplicantData);

                    if ($changedFields !== []) {
                        $lockedApplication->update([
                            'data_pemohon' => $newApplicantData,
                        ]);

                        $this->logAction($lockedApplication, 'updated', [
                            'changed_fields' => $changedFields,
                        ], [
                            'changed_fields' => $changedFields,
                        ]);
                    }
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

        $successMessage = $currentStatus === PengajuanSurat::STATUS_DRAFT
            ? 'Draf pengajuan diperbarui.'
            : 'Pengajuan surat berhasil diperbarui.';

        return back()->with('success', $successMessage);
    }

    public function submit(PengajuanSuratRequest $request, PengajuanSurat $application): RedirectResponse
    {
        abort_unless($request->user()->id === $application->user_id, 403);
        abort_unless($application->isEditableByOwner(), 422);

        $letterTypeId = (int) $application->jenis_surat_id;

        $submissionResult = DB::transaction(function () use ($request, $application, $letterTypeId): bool|PengajuanSurat|array {
            $letterType = JenisSurat::query()
                ->with('persyaratans')
                ->lockForUpdate()
                ->findOrFail($letterTypeId);

            User::query()
                ->lockForUpdate()
                ->findOrFail($request->user()->id);

            $lockedApplication = PengajuanSurat::query()
                ->lockForUpdate()
                ->with(['berkas', 'user:id,name'])
                ->findOrFail($application->id);

            abort_unless($request->user()->id === $lockedApplication->user_id, 403);
            abort_unless($lockedApplication->isEditableByOwner(), 422);
            abort_unless((int) $lockedApplication->jenis_surat_id === (int) $letterType->id, 409);

            $activeApplication = PengajuanSurat::query()
                ->where('user_id', $lockedApplication->user_id)
                ->where('jenis_surat_id', $lockedApplication->jenis_surat_id)
                ->where('id', '!=', $lockedApplication->id)
                ->whereIn('status', PengajuanSurat::ACTIVE_STATUSES)
                ->lockForUpdate()
                ->latest()
                ->first();

            if ($activeApplication !== null) {
                return $activeApplication;
            }

            $requiredRequirements = $letterType->persyaratans;
            $uploadedRequirementIds = $lockedApplication->berkas->pluck('persyaratan_id');

            $missingRequirements = $requiredRequirements
                ->whereNotIn('id', $uploadedRequirementIds)
                ->pluck('name')
                ->values()
                ->all();

            if (! empty($missingRequirements)) {
                return ['missing' => $missingRequirements];
            }

            $previousStatus = $lockedApplication->status;
            $oldAdminNote = $lockedApplication->catatan_admin;
            $letterNumber = filled($lockedApplication->nomor_surat)
                ? $lockedApplication->nomor_surat
                : $this->generateLetterNumber($letterType);
            $submittedAt = now();
            $oldApplicantData = is_array($lockedApplication->data_pemohon) ? $lockedApplication->data_pemohon : [];
            $newApplicantData = array_replace($oldApplicantData, $request->validated('data_pemohon'));
            $changedFields = $this->diffApplicantDataKeys($oldApplicantData, $newApplicantData);

            $lockedApplication->update([
                'data_pemohon' => $newApplicantData,
                'status' => PengajuanSurat::STATUS_SUBMITTED,
                'catatan_admin' => null,
                'submitted_at' => $submittedAt,
                'nomor_surat' => $letterNumber,
            ]);

            $logOldData = ['status' => $previousStatus];
            $logNewData = [
                'status' => PengajuanSurat::STATUS_SUBMITTED,
                'nomor_surat' => $letterNumber,
                'submitted_at' => $submittedAt->toISOString(),
            ];

            if ($oldAdminNote !== null) {
                $logOldData['catatan_admin_present'] = true;
                $logNewData['catatan_admin_present'] = false;
            }

            if ($changedFields !== []) {
                $logNewData['changed_fields'] = $changedFields;
            }

            $this->logAction($lockedApplication, 'submitted', $logOldData, $logNewData);

            $isResubmission = $previousStatus === PengajuanSurat::STATUS_REVISION;
            $this->createNotification($lockedApplication->user_id, 'pengajuan_submitted', [
                'pengajuan_id' => $lockedApplication->id,
                'pengajuan_uuid' => $lockedApplication->uuid,
                'nomor_surat' => $letterNumber,
                'jenis_surat' => $letterType->name,
                'message' => $isResubmission
                    ? "Revisi pengajuan surat {$letterNumber} berhasil dikirim ulang ke admin."
                    : "Pengajuan surat {$letterNumber} berhasil dikirim ke admin.",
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
                    'message' => $isResubmission
                        ? "Revisi pengajuan {$letterNumber} ({$letterType->name}) dari {$applicantName} menunggu diperiksa kembali."
                        : "Pengajuan baru {$letterNumber} ({$letterType->name}) dari {$applicantName} menunggu diproses.",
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

        [$query, $effectiveStatus, $search] = $this->buildAdminQueueQuery($request);

        $applications = $query->latest()->orderByDesc('id')->paginate(15)->withQueryString();

        $countsRow = PengajuanSurat::query()
            ->selectRaw("SUM(CASE WHEN status IN ('submitted', 'processing', 'revision') THEN 1 ELSE 0 END) as active_count")
            ->selectRaw("SUM(CASE WHEN status IN ('submitted', 'processing', 'revision', 'approved', 'rejected') THEN 1 ELSE 0 END) as all_count")
            ->selectRaw("SUM(CASE WHEN status = 'submitted' THEN 1 ELSE 0 END) as submitted_count")
            ->selectRaw("SUM(CASE WHEN status = 'processing' THEN 1 ELSE 0 END) as processing_count")
            ->selectRaw("SUM(CASE WHEN status = 'revision' THEN 1 ELSE 0 END) as revision_count")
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
                'revision' => (int) ($countsRow?->revision_count ?? 0),
                'approved' => (int) ($countsRow?->approved_count ?? 0),
                'rejected' => (int) ($countsRow?->rejected_count ?? 0),
            ],
        ]);
    }

    public function exportCsv(Request $request): StreamedResponse
    {
        abort_unless($request->user()?->hasRole('admin'), 403);

        [$query] = $this->buildAdminQueueQuery($request);
        $filename = 'rekap-pengajuan-'.now()->format('Ymd-His').'.csv';

        return response()->streamDownload(function () use ($query): void {
            $handle = fopen('php://output', 'wb');
            if ($handle === false) {
                return;
            }

            fwrite($handle, "\xEF\xBB\xBF");
            fputcsv($handle, [
                'Nomor Surat',
                'Jenis Surat',
                'Status',
                'Nama Pemohon',
                'NIK',
                'Email',
                'Tanggal Diajukan',
                'Catatan Admin',
                'Surat Hasil',
                'Diperbarui Pada',
            ], ',', '"', '');

            $query->latest()->orderByDesc('id')->chunk(200, function ($applications) use ($handle): void {
                foreach ($applications as $application) {
                    fputcsv($handle, [
                        $this->sanitizeCsvCell($application->nomor_surat),
                        $this->sanitizeCsvCell($application->jenisSurat?->name),
                        $this->sanitizeCsvCell(PengajuanSurat::labelForStatus($application->status)),
                        $this->sanitizeCsvCell($application->user?->name),
                        $this->sanitizeCsvCell($application->user?->nik),
                        $this->sanitizeCsvCell($application->user?->email),
                        $this->sanitizeCsvCell($application->submitted_at?->format('Y-m-d H:i:s')),
                        $this->sanitizeCsvCell($application->catatan_admin),
                        $this->sanitizeCsvCell($application->hasil_surat_nama),
                        $this->sanitizeCsvCell($application->updated_at?->format('Y-m-d H:i:s')),
                    ], ',', '"', '');
                }
            });

            fclose($handle);
        }, $filename, [
            'Content-Type' => 'text/csv; charset=UTF-8',
            'X-Content-Type-Options' => 'nosniff',
            'Cache-Control' => 'no-store, no-cache, must-revalidate, private',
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

            abort_unless(in_array($lockedApplication->status, [
                PengajuanSurat::STATUS_SUBMITTED,
                PengajuanSurat::STATUS_PROCESSING,
                PengajuanSurat::STATUS_REVISION,
            ], true), 422);

            $oldApplicantData = is_array($lockedApplication->data_pemohon) ? $lockedApplication->data_pemohon : [];
            $newApplicantData = array_replace($oldApplicantData, $validated['data_pemohon']);
            $changedFields = $this->diffApplicantDataKeys($oldApplicantData, $newApplicantData);

            if ($changedFields === []) {
                return;
            }

            $lockedApplication->update([
                'data_pemohon' => $newApplicantData,
            ]);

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

        return back()->with('success', 'Data pengajuan surat berhasil diperbarui.');
    }

    public function updateStatus(UpdateStatusRequest $request, PengajuanSurat $application): RedirectResponse
    {
        abort_unless($request->user()?->hasRole('admin'), 403);

        $validated = $request->validated();
        $oldStatus = $application->status;

        $updatedApplication = DB::transaction(function () use ($request, $application, $validated, &$oldStatus): PengajuanSurat {
            $lockedApplication = PengajuanSurat::query()
                ->with(['jenisSurat.persyaratans', 'berkas', 'user:id,name,email'])
                ->lockForUpdate()
                ->findOrFail($application->id);

            $oldStatus = $lockedApplication->status;
            $stateErrors = $request->stateValidationErrors($lockedApplication, $validated['status']);
            if ($stateErrors !== []) {
                throw ValidationException::withMessages($stateErrors);
            }

            $oldAdminNote = $lockedApplication->catatan_admin;
            $updatePayload = $validated;

            if (
                in_array($oldStatus, [PengajuanSurat::STATUS_SUBMITTED, PengajuanSurat::STATUS_REVISION], true)
                && $validated['status'] === PengajuanSurat::STATUS_PROCESSING
                && ! array_key_exists('catatan_admin', $validated)
            ) {
                $updatePayload['catatan_admin'] = null;
            }

            $lockedApplication->update($updatePayload);

            $this->logAction($lockedApplication, 'status_changed', [
                'status' => $oldStatus,
                'catatan_admin_present' => $oldAdminNote !== null,
            ], [
                'status' => $validated['status'],
                'catatan_admin_present' => $lockedApplication->catatan_admin !== null,
            ]);

            $letterNumber = $lockedApplication->nomor_surat ?? $lockedApplication->uuid;
            $oldStatusLabel = PengajuanSurat::labelForStatus($oldStatus);
            $newStatusLabel = PengajuanSurat::labelForStatus($validated['status']);

            $this->createNotification($lockedApplication->user_id, 'pengajuan_status_changed', [
                'pengajuan_id' => $lockedApplication->id,
                'pengajuan_uuid' => $lockedApplication->uuid,
                'nomor_surat' => $lockedApplication->nomor_surat,
                'jenis_surat' => $lockedApplication->jenisSurat?->name,
                'old_status' => $oldStatus,
                'new_status' => $validated['status'],
                'catatan_admin' => $lockedApplication->catatan_admin,
                'message' => "Status pengajuan {$letterNumber} berubah dari {$oldStatusLabel} menjadi {$newStatusLabel}.",
            ], $lockedApplication);

            return $lockedApplication->fresh(['user:id,name,email', 'jenisSurat:id,name']);
        });

        $broadcastDriver = config('broadcasting.default');
        if (! in_array($broadcastDriver, ['null', 'log', null, ''], true)) {
            PengajuanStatusChanged::dispatch($updatedApplication, $oldStatus, $updatedApplication->status);
        }

        $recipientEmail = $updatedApplication->user?->email;
        if (filled($recipientEmail)) {
            try {
                Mail::to($recipientEmail)->queue(new PengajuanStatusMail(
                    recipientName: (string) ($updatedApplication->user?->name ?: 'Pemohon'),
                    applicationId: $updatedApplication->id,
                    jenisSuratName: (string) ($updatedApplication->jenisSurat?->name ?? '-'),
                    nomorSurat: $updatedApplication->nomor_surat,
                    adminNote: $updatedApplication->catatan_admin,
                    oldStatus: $oldStatus,
                    newStatus: $updatedApplication->status,
                ));
            } catch (Throwable $exception) {
                Log::warning('Unable to queue submission status email.', [
                    'pengajuan_id' => $updatedApplication->id,
                    'status' => $updatedApplication->status,
                    'exception' => $exception::class,
                ]);
            }
        }

        return back()->with('success', 'Status pengajuan diperbarui.');
    }

    /**
     * Build the filtered admin application queue query (excluding drafts).
     *
     * @return array{0: Builder<PengajuanSurat>, 1: string, 2: string}
     */
    private function buildAdminQueueQuery(Request $request): array
    {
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
                'hasil_surat_nama',
                'hasil_surat_uploaded_at',
                'created_at',
                'updated_at',
            ])
            ->with(['user:id,name,email,nik', 'jenisSurat:id,name']);

        if ($effectiveStatus === 'active') {
            $query->whereIn('status', PengajuanSurat::ACTIVE_STATUSES);
        } elseif ($effectiveStatus === 'all') {
            $query->whereIn('status', PengajuanSurat::ADMIN_VISIBLE_STATUSES);
        } elseif (in_array($effectiveStatus, PengajuanSurat::ADMIN_VISIBLE_STATUSES, true)) {
            $query->where('status', $effectiveStatus);
        } else {
            $effectiveStatus = 'active';
            $query->whereIn('status', PengajuanSurat::ACTIVE_STATUSES);
        }

        if ($search !== '') {
            $query->where(function ($builder) use ($search): void {
                SqlLike::whereContains($builder, 'nomor_surat', $search);
                $builder->orWhereHas('user', function ($userQuery) use ($search): void {
                    $userQuery->where(function ($innerUserQuery) use ($search): void {
                        SqlLike::whereContains($innerUserQuery, 'name', $search);
                        SqlLike::orWhereContains($innerUserQuery, 'nik', $search);
                        SqlLike::orWhereContains($innerUserQuery, 'email', $search);
                    });
                })->orWhereHas('jenisSurat', function ($letterQuery) use ($search): void {
                    SqlLike::whereContains($letterQuery, 'name', $search);
                });
            });
        }

        return [$query, $effectiveStatus, $search];
    }

    /**
     * Determine which applicant data keys changed between two snapshots.
     *
     * @param  array<string, mixed>  $oldData
     * @param  array<string, mixed>  $newData
     * @return array<int, string>
     */
    private function diffApplicantDataKeys(array $oldData, array $newData): array
    {
        $changedFields = [];

        foreach ($newData as $key => $value) {
            if (($oldData[$key] ?? null) !== $value) {
                $changedFields[] = (string) $key;
            }
        }

        return $changedFields;
    }

    /**
     * Neutralize spreadsheet formula injection characters before writing a CSV cell.
     */
    private function sanitizeCsvCell(mixed $value): string
    {
        $text = (string) ($value ?? '');

        if ($text !== '' && preg_match('/^(?:[\t\r]|[ ]*[=+\-@])/', $text) === 1) {
            return "'".$text;
        }

        return $text;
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
        $oldFileName = is_array($fileAction['old_file'] ?? null) && isset($fileAction['old_file']['nama_asli'])
            ? $this->sanitizeFilename((string) $fileAction['old_file']['nama_asli'])
            : null;
        $newFileName = is_array($fileAction['new_file'] ?? null) && isset($fileAction['new_file']['nama_asli'])
            ? $this->sanitizeFilename((string) $fileAction['new_file']['nama_asli'])
            : null;

        PengajuanLog::create([
            'pengajuan_surat_id' => $application->id,
            'user_id' => $actor?->id,
            'action' => $fileAction['action'],
            'old_data' => $fileAction['old_file'] ? [
                'persyaratan_id' => (int) $fileAction['persyaratan_id'],
                'file_name' => $oldFileName,
            ] : null,
            'new_data' => $fileAction['new_file'] ? [
                'persyaratan_id' => (int) $fileAction['persyaratan_id'],
                'file_name' => $newFileName,
            ] : null,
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
            'pengajuan_result_uploaded' => 'Surat Hasil Tersedia',
        ];

        $messages = [
            'pengajuan_submitted' => $data['message'] ?? 'Pengajuan Anda telah dikirim ke admin.',
            'pengajuan_submitted_admin' => $data['message'] ?? 'Ada pengajuan surat baru yang menunggu diproses.',
            'pengajuan_data_corrected' => $data['message'] ?? 'Admin telah mengoreksi data pengajuan Anda.',
            'pengajuan_status_changed' => $data['message'] ?? 'Status pengajuan Anda telah berubah.',
            'pengajuan_result_uploaded' => $data['message'] ?? 'Surat hasil pengajuan Anda telah tersedia untuk diunduh.',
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
     * Stream a private file as an attachment or inline preview for safe MIME types.
     */
    private function streamPrivateFile(
        string $path,
        string $filename,
        ?string $storedMimeType,
        bool $preview,
    ): StreamedResponse {
        $disk = Storage::disk('private');
        abort_unless($disk->exists($path), 404);

        $safeFilename = $this->sanitizeFilename($filename);
        $detectedMime = $disk->mimeType($path) ?: $storedMimeType;
        $headers = [
            'X-Content-Type-Options' => 'nosniff',
        ];

        if ($preview && is_string($detectedMime) && in_array($detectedMime, self::INLINE_PREVIEW_MIME_TYPES, true)) {
            $headers['Content-Type'] = $detectedMime;

            return $disk->response($path, $safeFilename, $headers, 'inline');
        }

        return $disk->download($path, $safeFilename, $headers);
    }

    /**
     * Sanitize an uploaded filename to avoid path separators, control characters, or overlong names.
     */
    private function sanitizeFilename(string $filename): string
    {
        $clean = basename(str_replace(['\\', "\0", "\r", "\n"], ['/', '', '', ''], $filename));
        $clean = preg_replace('/[\x00-\x1F\x7F";]/u', '', $clean) ?? '';
        $clean = trim(str_replace('/', '_', $clean));

        if ($clean === '' || $clean === '.' || $clean === '..') {
            return 'berkas';
        }

        if (mb_strlen($clean, 'UTF-8') <= 255) {
            return $clean;
        }

        $extension = pathinfo($clean, PATHINFO_EXTENSION);
        $stem = pathinfo($clean, PATHINFO_FILENAME);

        if ($extension !== '') {
            $suffix = '.'.$extension;
            $maxStemLength = max(1, 255 - mb_strlen($suffix, 'UTF-8'));

            return mb_substr($stem, 0, $maxStemLength, 'UTF-8').$suffix;
        }

        return mb_substr($clean, 0, 255, 'UTF-8');
    }

    public function downloadPdfDocument(Request $request, PengajuanSurat $application, SuratDocumentService $documentService): SymfonyResponse
    {
        $user = $request->user();
        $isOwner = $user->id === $application->user_id;
        $isAdmin = $user->hasRole('admin');

        abort_unless($isOwner || ($isAdmin && $application->status !== PengajuanSurat::STATUS_DRAFT), 403);

        $pdf = $documentService->renderPdf($application);
        $safeBase = $this->sanitizeFilename($application->jenisSurat?->name ?? 'surat-keterangan');
        $safeBase = preg_replace('/[\p{Cf}%]/u', '', $safeBase) ?: 'surat-keterangan';
        $safeBase = mb_substr($safeBase, 0, 180, 'UTF-8');
        $filename = $safeBase.'-'.$application->id.'.pdf';
        $disposition = $request->boolean('download') ? HeaderUtils::DISPOSITION_ATTACHMENT : HeaderUtils::DISPOSITION_INLINE;

        return response($pdf->output(), 200, [
            'Content-Type' => 'application/pdf',
            'Content-Disposition' => HeaderUtils::makeDisposition($disposition, $filename, 'surat-keterangan-'.$application->id.'.pdf'),
            'X-Content-Type-Options' => 'nosniff',
            'Cache-Control' => 'no-store, no-cache, must-revalidate, private',
        ]);
    }

    public function downloadDocxDocument(Request $request, PengajuanSurat $application, SuratDocumentService $documentService): BinaryFileResponse
    {
        $user = $request->user();
        $isOwner = $user->id === $application->user_id;
        $isAdmin = $user->hasRole('admin');

        abort_unless($isOwner || ($isAdmin && $application->status !== PengajuanSurat::STATUS_DRAFT), 403);

        $directory = storage_path('app/private/tmp');
        if (! is_dir($directory) && ! mkdir($directory, 0700, true) && ! is_dir($directory)) {
            abort(500, 'Gagal menyiapkan direktori sementara dokumen.');
        }

        $tempPath = tempnam($directory, 'surat_docx_');
        if ($tempPath === false) {
            abort(500, 'Gagal menyiapkan berkas sementara dokumen.');
        }

        @chmod($tempPath, 0600);

        try {
            $documentService->writeDocx($application, $tempPath);
        } catch (Throwable $exception) {
            @unlink($tempPath);
            throw $exception;
        }

        $safeBase = $this->sanitizeFilename($application->jenisSurat?->name ?? 'surat-keterangan');
        $filename = $safeBase.'-'.$application->id.'.docx';

        return response()->download($tempPath, $filename, [
            'Content-Type' => 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
            'X-Content-Type-Options' => 'nosniff',
            'Cache-Control' => 'no-store, no-cache, must-revalidate, private',
        ])->deleteFileAfterSend(true);
    }
}
