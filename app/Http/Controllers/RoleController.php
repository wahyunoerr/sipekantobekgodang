<?php

namespace App\Http\Controllers;

use App\Http\Requests\RoleRequest;
use App\Support\SqlLike;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Inertia\Inertia;
use Inertia\Response;
use Spatie\Permission\Models\Role;

class RoleController extends Controller
{
    private const CORE_ROLES = ['admin', 'warga'];

    /**
     * Display a listing of the resource.
     */
    public function index(Request $request): Response
    {
        $search = $request->string('q')->trim()->value();
        $query = Role::query()->withCount('users');

        if ($search !== '') {
            SqlLike::whereContains($query, 'name', $search);
        }

        $roles = $query->latest()->paginate(10)->withQueryString();

        return Inertia::render('Roles/Index', [
            'roles' => $roles,
            'filters' => [
                'q' => $search,
            ],
        ]);
    }

    /**
     * Show the form for creating a new resource.
     */
    public function create(): Response
    {
        return Inertia::render('Roles/Create');
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(RoleRequest $request): RedirectResponse
    {
        Role::create($request->safe()->only(['name']));

        return redirect()->route('roles.index')->with('success', 'Peran berhasil ditambahkan.');
    }

    /**
     * Display the specified resource.
     */
    public function show(Role $role): Response
    {
        $role->loadCount('users');

        return Inertia::render('Roles/Show', [
            'role' => $role,
        ]);
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(Role $role): Response|RedirectResponse
    {
        if ($this->isCoreRole($role->name)) {
            return redirect()->route('roles.index')
                ->with('error', 'Peran inti sistem tidak dapat diubah.');
        }

        return Inertia::render('Roles/Edit', [
            'role' => $role,
        ]);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(RoleRequest $request, Role $role): RedirectResponse
    {
        $updated = DB::transaction(function () use ($request, $role): bool {
            $lockedRole = Role::query()->lockForUpdate()->findOrFail($role->getKey());

            if ($this->isCoreRole($lockedRole->name)) {
                return false;
            }

            $lockedRole->update($request->safe()->only(['name']));

            return true;
        });

        if (! $updated) {
            return back()->withErrors([
                'name' => 'Peran inti sistem tidak dapat diubah namanya.',
            ]);
        }

        return redirect()->route('roles.index')->with('success', 'Peran berhasil diperbarui.');
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(Role $role): RedirectResponse
    {
        $deleted = DB::transaction(function () use ($role): bool {
            $lockedRole = Role::query()->lockForUpdate()->findOrFail($role->getKey());

            if ($this->isCoreRole($lockedRole->name) || $lockedRole->users()->exists()) {
                return false;
            }

            $lockedRole->delete();

            return true;
        });

        if (! $deleted) {
            return back()->withErrors([
                'role' => 'Peran inti atau peran yang masih digunakan oleh pengguna tidak dapat dihapus.',
            ]);
        }

        return redirect()->route('roles.index')->with('success', 'Peran berhasil dihapus.');
    }

    private function isCoreRole(string $name): bool
    {
        return in_array(mb_strtolower(trim($name)), self::CORE_ROLES, true);
    }
}
