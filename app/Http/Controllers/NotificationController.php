<?php

namespace App\Http\Controllers;

use App\Models\Notification;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class NotificationController extends Controller
{
    public function index(Request $request): Response
    {
        $notifications = $request->user()
            ->notifications()
            ->paginate(15)
            ->withQueryString();

        return Inertia::render('Notifications/Index', [
            'notifications' => $notifications,
        ]);
    }

    public function markAsRead(Request $request, Notification $notification): RedirectResponse
    {
        abort_unless($notification->user_id === $request->user()->id, 403);

        $notification->markAsRead();

        $redirectTo = $this->resolveSafeRedirectPath($request->input('redirect_to'));
        $silent = $request->boolean('silent');

        if ($redirectTo !== null) {
            return $silent
                ? redirect()->to($redirectTo)
                : redirect()->to($redirectTo)->with('success', 'Notifikasi ditandai sebagai dibaca.');
        }

        return $silent
            ? back()
            : back()->with('success', 'Notifikasi ditandai sebagai dibaca.');
    }

    private function resolveSafeRedirectPath(mixed $candidate): ?string
    {
        if (! is_string($candidate)) {
            return null;
        }

        $trimmed = trim($candidate);

        if (
            $trimmed === ''
            || ! str_starts_with($trimmed, '/')
            || str_starts_with($trimmed, '//')
            || str_starts_with($trimmed, '/@')
            || str_contains($trimmed, '\\')
            || preg_match('/[\x00-\x1F\x7F]/', $trimmed) === 1
            || preg_match('/%(?:0[9aAdD]|2[fF]|5[cC])/', $trimmed) === 1
        ) {
            return null;
        }

        if (parse_url($trimmed, PHP_URL_SCHEME) !== null || parse_url($trimmed, PHP_URL_HOST) !== null) {
            return null;
        }

        return $trimmed;
    }

    public function markAllAsRead(Request $request): RedirectResponse
    {
        $request->user()->markNotificationsAsRead();

        return back()->with('success', 'Semua notifikasi ditandai sebagai dibaca.');
    }
}
