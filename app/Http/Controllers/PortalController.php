<?php

namespace App\Http\Controllers;

use App\Support\FormulirPengantarRegistry;
use Inertia\Inertia;
use Inertia\Response;

class PortalController extends Controller
{
    public function profile(): Response
    {
        return Inertia::render('PortalProfile');
    }

    public function news(): Response
    {
        return Inertia::render('PortalNews');
    }

    public function activities(): Response
    {
        return Inertia::render('PortalActivities');
    }

    public function about(): Response
    {
        return Inertia::render('About');
    }

    public function referralForms(): Response
    {
        return Inertia::render('FormulirPengantar', [
            'forms' => FormulirPengantarRegistry::all(),
        ]);
    }
}
