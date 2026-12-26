<?php

namespace App\Http\Controllers;

use App\Http\Requests\JenisSuratRequest;
use App\Models\JenisForm;
use App\Models\JenisSurat;
use App\Models\PengajuanSurat;
use App\Models\Persyaratan;
use App\Support\SqlLike;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Validation\ValidationException;
use Inertia\Inertia;
use Inertia\Response;

class JenisSuratController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index(Request $request): Response
    {
        $search = $request->string('q')->trim()->value();
        $query = JenisSurat::with(['form', 'persyaratans'])->withCount('pengajuans');

        if ($search !== '') {
            $query->where(function ($builder) use ($search): void {
                SqlLike::whereContains($builder, 'name', $search);
                $builder->orWhereHas('form', function ($formQuery) use ($search): void {
                    SqlLike::whereContains($formQuery, 'name', $search);
                })->orWhereHas('persyaratans', function ($requirementQuery) use ($search): void {
                    SqlLike::whereContains($requirementQuery, 'name', $search);
                });
            });
        }

        $letterTypes = $query->latest()->paginate(10)->withQueryString();

        return Inertia::render('JenisSurat/Index', [
            'jenisSurats' => $letterTypes,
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
        $forms = JenisForm::all();
        $requirements = Persyaratan::all();

        return Inertia::render('JenisSurat/Create', [
            'forms' => $forms,
            'persyaratans' => $requirements,
        ]);
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(JenisSuratRequest $request): RedirectResponse
    {
        DB::transaction(function () use ($request): void {
            $letterType = JenisSurat::create($request->safe()->only(['name', 'form_id']));
            $letterType->persyaratans()->sync($request->validated('persyaratan_ids', []));
        });

        return redirect()->route('jenis-surats.index')->with('success', 'Jenis Surat berhasil ditambahkan.');
    }

    /**
     * Display the specified resource.
     */
    public function show(JenisSurat $letterType): Response
    {
        $letterType->load(['form', 'persyaratans']);

        return Inertia::render('JenisSurat/Show', [
            'jenisSurat' => $letterType,
        ]);
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(JenisSurat $letterType): Response
    {
        $letterType->load('persyaratans');
        $forms = JenisForm::all();
        $requirements = Persyaratan::all();

        return Inertia::render('JenisSurat/Edit', [
            'jenisSurat' => $letterType,
            'forms' => $forms,
            'persyaratans' => $requirements,
        ]);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(JenisSuratRequest $request, JenisSurat $letterType): RedirectResponse
    {
        DB::transaction(function () use ($request, $letterType): void {
            $lockedLetterType = JenisSurat::query()->lockForUpdate()->findOrFail($letterType->getKey());

            $newFormId = (int) $request->validated('form_id');
            $newRequirementIds = collect($request->validated('persyaratan_ids', []))
                ->map(fn ($id): int => (int) $id)
                ->unique()
                ->sort()
                ->values()
                ->all();

            $currentRequirementIds = $lockedLetterType->persyaratans()
                ->pluck('persyaratans.id')
                ->map(fn ($id): int => (int) $id)
                ->unique()
                ->sort()
                ->values()
                ->all();

            $hasActiveApplications = $lockedLetterType->pengajuans()
                ->whereIn('status', PengajuanSurat::ACTIVE_STATUSES)
                ->lockForUpdate()
                ->exists();

            if ($hasActiveApplications) {
                $errors = [];

                if ($newFormId !== (int) $lockedLetterType->form_id) {
                    $errors['form_id'] = 'Formulir tidak dapat diubah selama masih ada pengajuan aktif untuk jenis surat ini.';
                }

                if ($newRequirementIds !== $currentRequirementIds) {
                    $errors['persyaratan_ids'] = 'Persyaratan wajib tidak dapat diubah selama masih ada pengajuan aktif untuk jenis surat ini.';
                }

                if ($errors !== []) {
                    throw ValidationException::withMessages($errors);
                }
            }

            $lockedLetterType->update($request->safe()->only(['name', 'form_id']));
            $lockedLetterType->persyaratans()->sync($newRequirementIds);
        });

        return redirect()->route('jenis-surats.index')->with('success', 'Jenis Surat berhasil diperbarui.');
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(JenisSurat $letterType): RedirectResponse
    {
        $deleted = DB::transaction(function () use ($letterType): bool {
            $lockedLetterType = JenisSurat::query()->lockForUpdate()->findOrFail($letterType->getKey());

            if ($lockedLetterType->pengajuans()->exists()) {
                return false;
            }

            $lockedLetterType->delete();

            return true;
        });

        if (! $deleted) {
            return back()->withErrors([
                'jenis_surat' => 'Jenis surat tidak dapat dihapus karena masih memiliki arsip pengajuan.',
            ]);
        }

        return redirect()->route('jenis-surats.index')->with('success', 'Jenis Surat berhasil dihapus.');
    }
}
