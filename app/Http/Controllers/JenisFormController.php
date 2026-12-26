<?php

namespace App\Http\Controllers;

use App\Http\Requests\JenisFormRequest;
use App\Models\JenisForm;
use App\Support\SqlLike;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Inertia\Inertia;
use Inertia\Response;

class JenisFormController extends Controller
{
    public function index(Request $request): Response
    {
        $search = $request->string('q')->trim()->value();
        $query = JenisForm::query()->withCount('jenisSurats');

        if ($search !== '') {
            SqlLike::whereContains($query, 'name', $search);
        }

        $formTypes = $query->latest()->paginate(10)->withQueryString();

        return Inertia::render('JenisForms/Index', [
            'jenisForms' => $formTypes,
            'filters' => [
                'q' => $search,
            ],
        ]);
    }

    public function create(): Response
    {
        return Inertia::render('JenisForms/Create');
    }

    public function store(JenisFormRequest $request): RedirectResponse
    {
        JenisForm::create($request->validated());

        return redirect()->route('jenis-forms.index')->with('success', 'Jenis form berhasil ditambahkan.');
    }

    public function show(JenisForm $formType): Response
    {
        $formType->loadCount('jenisSurats');

        return Inertia::render('JenisForms/Show', [
            'jenisForm' => $formType,
        ]);
    }

    public function edit(JenisForm $formType): Response
    {
        return Inertia::render('JenisForms/Edit', [
            'jenisForm' => $formType,
        ]);
    }

    public function update(JenisFormRequest $request, JenisForm $formType): RedirectResponse
    {
        $formType->update($request->validated());

        return redirect()->route('jenis-forms.index')->with('success', 'Jenis form berhasil diperbarui.');
    }

    public function destroy(JenisForm $formType): RedirectResponse
    {
        $deleted = DB::transaction(function () use ($formType): bool {
            $lockedFormType = JenisForm::query()->lockForUpdate()->findOrFail($formType->getKey());

            if ($lockedFormType->jenisSurats()->exists()) {
                return false;
            }

            $lockedFormType->delete();

            return true;
        });

        if (! $deleted) {
            return back()->withErrors([
                'jenis_form' => 'Jenis form tidak dapat dihapus karena masih digunakan oleh jenis surat.',
            ]);
        }

        return redirect()->route('jenis-forms.index')->with('success', 'Jenis form berhasil dihapus.');
    }
}
