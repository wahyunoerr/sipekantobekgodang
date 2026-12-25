<?php

namespace App\Http\Controllers;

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
}
