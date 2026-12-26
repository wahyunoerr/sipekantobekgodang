<?php

namespace App\Http\Controllers;

use App\Http\Requests\PersyaratanRequest;
use App\Models\Persyaratan;
use App\Support\SqlLike;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Inertia\Inertia;
use Inertia\Response;

class PersyaratanController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index(Request $request): Response
    {
        $search = $request->string('q')->trim()->value();
        $query = Persyaratan::query()->withCount(['jenisSurats', 'berkas']);

        if ($search !== '') {
            SqlLike::whereContains($query, 'name', $search);
        }

        $requirements = $query->latest()->paginate(10)->withQueryString();

        return Inertia::render('Persyaratan/Index', [
            'persyaratans' => $requirements,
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
        return Inertia::render('Persyaratan/Create');
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(PersyaratanRequest $request): RedirectResponse
    {
        Persyaratan::create($request->validated());

        return redirect()->route('persyaratan.index')->with('success', 'Persyaratan berhasil dibuat.');
    }

    /**
     * Display the specified resource.
     */
    public function show(Persyaratan $requirement): Response
    {
        $requirement->load('jenisSurats');

        return Inertia::render('Persyaratan/Show', [
            'persyaratan' => $requirement,
        ]);
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(Persyaratan $requirement): Response
    {
        return Inertia::render('Persyaratan/Edit', [
            'persyaratan' => $requirement,
        ]);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(PersyaratanRequest $request, Persyaratan $requirement): RedirectResponse
    {
        $requirement->update($request->validated());

        return redirect()->route('persyaratan.index')->with('success', 'Persyaratan berhasil diperbarui.');
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(Persyaratan $requirement): RedirectResponse
    {
        $deleted = DB::transaction(function () use ($requirement): bool {
            $lockedRequirement = Persyaratan::query()->lockForUpdate()->findOrFail($requirement->getKey());

            if ($lockedRequirement->berkas()->exists() || $lockedRequirement->jenisSurats()->exists()) {
                return false;
            }

            $lockedRequirement->delete();

            return true;
        });

        if (! $deleted) {
            return back()->withErrors([
                'persyaratan' => 'Persyaratan tidak dapat dihapus karena masih digunakan pada jenis surat atau arsip berkas.',
            ]);
        }

        return redirect()->route('persyaratan.index')->with('success', 'Persyaratan berhasil dihapus.');
    }
}
