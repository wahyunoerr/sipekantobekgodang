<?php

namespace App\Http\Middleware;

use Illuminate\Http\Request;
use Inertia\Middleware;
use Tighten\Ziggy\Ziggy;

class HandleInertiaRequests extends Middleware
{
    /**
     * The root template that is loaded on the first page visit.
     *
     * @var string
     */
    protected $rootView = 'app';

    /**
     * Determine the current asset version.
     */
    public function version(Request $request): ?string
    {
        return parent::version($request);
    }

    /**
     * Define the props that are shared by default.
     *
     * @return array<string, mixed>
     */
    public function share(Request $request): array
    {
        return [
            ...parent::share($request),
            'auth' => fn (): array => [
                'user' => $this->resolveSharedUser($request),
            ],
            'flash' => fn (): array => [
                'success' => $request->session()->get('success'),
                'info' => $request->session()->get('info'),
                'error' => $request->session()->get('error'),
                'import_summary' => $request->session()->get('import_summary'),
            ],
            'kelurahan' => fn (): array => config('services.kelurahan', []),
            'ziggy' => fn (): array => [
                ...(new Ziggy)->toArray(),
                'location' => $request->url(),
            ],
        ];
    }

    /**
     * Build the minimal authenticated user payload shared with Inertia pages.
     *
     * @return array<string, mixed>|null
     */
    private function resolveSharedUser(Request $request): ?array
    {
        $user = $request->user();

        if ($user === null) {
            return null;
        }

        return [
            ...$user->only(['id', 'uuid', 'name', 'email', 'email_verified_at']),
            'has_nik' => filled($user->nik),
            'roles' => $user->getRoleNames()->all(),
            'unread_notifications_count' => $user->unread_notifications_count,
            'notifications' => $user->notifications()
                ->select(['id', 'type', 'title', 'message', 'data', 'read_at', 'created_at'])
                ->limit(10)
                ->get()
                ->map(fn ($notification): array => [
                    'id' => $notification->id,
                    'type' => $notification->type,
                    'title' => $notification->title,
                    'message' => $notification->message,
                    'read_at' => $notification->read_at,
                    'created_at' => $notification->created_at,
                    'data' => [
                        'pengajuan_id' => $notification->data['pengajuan_id'] ?? null,
                        'jenis_surat' => $notification->data['jenis_surat'] ?? null,
                        'old_status' => $notification->data['old_status'] ?? null,
                        'new_status' => $notification->data['new_status'] ?? null,
                    ],
                ])
                ->all(),
        ];
    }
}
