<?php

namespace App\Http\Controllers;

use App\Http\Requests\ImportWargaRequest;
use App\Http\Requests\UserRequest;
use App\Models\User;
use App\Services\WargaExcelService;
use App\Support\SqlLike;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Log;
use Illuminate\Validation\ValidationException;
use Inertia\Inertia;
use Inertia\Response;
use Spatie\Permission\Models\Role;
use Symfony\Component\HttpFoundation\BinaryFileResponse;

class UserController extends Controller
{
    public function index(Request $request): Response
    {
        $this->authorize('viewAny', User::class);

        $search = $request->string('q')->trim()->value();
        $query = User::query()->with('roles')->withCount('pengajuans');

        if ($search !== '') {
            $query->where(function ($builder) use ($search): void {
                SqlLike::whereContains($builder, 'name', $search);
                SqlLike::orWhereContains($builder, 'email', $search);
                SqlLike::orWhereContains($builder, 'nik', $search);
            });
        }

        $users = $query->latest()->paginate(10)->withQueryString();

        return Inertia::render('Users/Index', [
            'users' => $users,
            'filters' => [
                'q' => $search,
            ],
        ]);
    }

    public function create(): Response
    {
        $this->authorize('create', User::class);

        $roles = Role::all();

        return Inertia::render('Users/Create', [
            'roles' => $roles,
        ]);
    }

    public function store(UserRequest $request): RedirectResponse
    {
        $this->authorize('create', User::class);

        $validated = $request->validated();
        $roleName = $validated['role'];
        unset($validated['role']);
        $validated['password'] = Hash::make($validated['password']);

        DB::transaction(function () use ($validated, $roleName): void {
            $user = User::create($validated);
            $user->assignRole($roleName);
        });

        return redirect()->route('users.index')->with('success', 'Pengguna berhasil ditambahkan.');
    }

    public function edit(string $uuid): Response
    {
        $user = User::query()->with('roles')->where('uuid', $uuid)->firstOrFail();
        $this->authorize('update', $user);

        $roles = Role::all();

        return Inertia::render('Users/Edit', [
            'user' => $user,
            'roles' => $roles,
        ]);
    }

    public function update(UserRequest $request, User $user): RedirectResponse
    {
        $this->authorize('update', $user);

        $validated = $request->validated();
        $roleName = $validated['role'];
        unset($validated['role']);

        if (! empty($validated['password'])) {
            $validated['password'] = Hash::make($validated['password']);
        } else {
            unset($validated['password']);
        }

        DB::transaction(function () use ($request, $user, $validated, $roleName): void {
            $lockedUser = User::query()->lockForUpdate()->findOrFail($user->getKey());

            if ($lockedUser->hasRole('admin') && $roleName !== 'admin') {
                if ($lockedUser->id === $request->user()->id) {
                    throw ValidationException::withMessages([
                        'role' => 'Anda tidak dapat mencabut peran admin dari akun Anda sendiri.',
                    ]);
                }

                $adminCount = User::query()
                    ->whereHas('roles', fn ($query) => $query->where('name', 'admin')->where('guard_name', 'web'))
                    ->lockForUpdate()
                    ->count();

                if ($adminCount <= 1) {
                    throw ValidationException::withMessages([
                        'role' => 'Tidak dapat mencabut peran dari admin terakhir yang tersisa.',
                    ]);
                }
            }

            $lockedUser->update($validated);
            $lockedUser->syncRoles([$roleName]);
        });

        return redirect()->route('users.index')->with('success', 'Pengguna berhasil diperbarui.');
    }

    public function destroy(User $user): RedirectResponse
    {
        $this->authorize('delete', $user);

        $failureReason = DB::transaction(function () use ($user): ?string {
            $lockedUser = User::query()
                ->lockForUpdate()
                ->findOrFail($user->getKey());

            if ($lockedUser->hasRole('admin')) {
                $adminCount = User::query()
                    ->whereHas('roles', fn ($query) => $query->where('name', 'admin')->where('guard_name', 'web'))
                    ->lockForUpdate()
                    ->count();

                if ($adminCount <= 1) {
                    return 'Admin terakhir tidak dapat dihapus.';
                }
            }

            if ($lockedUser->pengajuans()->exists()) {
                return 'Pengguna yang memiliki arsip pengajuan tidak dapat dihapus.';
            }

            $lockedUser->delete();

            return null;
        });

        if ($failureReason !== null) {
            return back()->withErrors([
                'user' => $failureReason,
            ]);
        }

        return redirect()->route('users.index')->with('success', 'Pengguna berhasil dihapus.');
    }

    public function updateByUuid(UserRequest $request, string $uuid): RedirectResponse
    {
        $user = User::query()->where('uuid', $uuid)->firstOrFail();

        return $this->update($request, $user);
    }

    public function destroyByUuid(string $uuid): RedirectResponse
    {
        $user = User::query()->where('uuid', $uuid)->firstOrFail();

        return $this->destroy($user);
    }

    public function show(string $uuid): Response
    {
        $user = User::query()->where('uuid', $uuid)->with('roles')->withCount('pengajuans')->firstOrFail();
        $this->authorize('view', $user);

        return Inertia::render('Users/Show', [
            'user' => $user,
        ]);
    }

    public function exportExcel(Request $request, WargaExcelService $excelService): BinaryFileResponse
    {
        $this->authorize('viewAny', User::class);

        $search = $request->string('q')->trim()->value();
        $query = User::query()
            ->whereHas('roles', fn ($builder) => $builder->where('name', 'warga')->where('guard_name', 'web'));

        if ($search !== '') {
            $query->where(function ($builder) use ($search): void {
                SqlLike::whereContains($builder, 'name', $search);
                SqlLike::orWhereContains($builder, 'email', $search);
                SqlLike::orWhereContains($builder, 'nik', $search);
            });
        }

        $xlsxPath = $this->createPrivateTempXlsxPath('warga_export_');

        try {
            $excelService->writeExport($query, $xlsxPath);
        } catch (\Throwable $exception) {
            @unlink($xlsxPath);
            throw $exception;
        }

        Log::info('Admin exported resident excel', [
            'admin_id' => $request->user()?->id,
            'has_search' => $search !== '',
        ]);

        $filename = 'data-warga-'.now()->format('Ymd-His').'.xlsx';

        return response()->download($xlsxPath, $filename, [
            'Content-Type' => 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
            'X-Content-Type-Options' => 'nosniff',
            'Cache-Control' => 'no-store, no-cache, must-revalidate, private',
        ])->deleteFileAfterSend(true);
    }

    public function downloadImportTemplate(WargaExcelService $excelService): BinaryFileResponse
    {
        $this->authorize('create', User::class);

        $xlsxPath = $this->createPrivateTempXlsxPath('warga_tpl_');

        try {
            $excelService->writeTemplate($xlsxPath);
        } catch (\Throwable $exception) {
            @unlink($xlsxPath);
            throw $exception;
        }

        return response()->download($xlsxPath, 'template-import-warga.xlsx', [
            'Content-Type' => 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
            'X-Content-Type-Options' => 'nosniff',
            'Cache-Control' => 'no-store, no-cache, must-revalidate, private',
        ])->deleteFileAfterSend(true);
    }

    public function importExcel(ImportWargaRequest $request, WargaExcelService $excelService): RedirectResponse
    {
        $this->authorize('create', User::class);

        $summary = $excelService->importFromFile($request->file('file'));

        Log::info('Admin imported resident excel', [
            'admin_id' => $request->user()?->id,
            'created' => $summary['created'],
            'skipped' => $summary['skipped'],
            'failed' => $summary['failed'],
        ]);

        $message = sprintf(
            'Import selesai: %d akun baru dibuat, %d dilewati, %d gagal.',
            $summary['created'],
            $summary['skipped'],
            $summary['failed'],
        );

        return redirect()
            ->route('users.index')
            ->with('success', $message)
            ->with('import_summary', $summary);
    }

    private function createPrivateTempXlsxPath(string $prefix): string
    {
        $directory = storage_path('app/private/tmp');
        if (! is_dir($directory) && ! mkdir($directory, 0700, true) && ! is_dir($directory)) {
            abort(500, 'Gagal menyiapkan direktori sementara Excel.');
        }

        $tempPath = tempnam($directory, $prefix);
        if ($tempPath === false) {
            abort(500, 'Gagal menyiapkan berkas sementara Excel.');
        }

        @chmod($tempPath, 0600);

        return $tempPath;
    }
}
