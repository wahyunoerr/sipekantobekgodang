<?php

namespace App\Http\Controllers;

use App\Http\Requests\UserRequest;
use App\Models\User;
use App\Support\SqlLike;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Hash;
use Illuminate\Validation\ValidationException;
use Inertia\Inertia;
use Inertia\Response;
use Spatie\Permission\Models\Role;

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
}
