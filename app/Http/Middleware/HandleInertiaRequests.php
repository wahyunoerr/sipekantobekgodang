<?php

namespace App\Http\Middleware;

use Illuminate\Http\Request;
use Inertia\Middleware;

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
     *
     * @return string|null
     */
    public function version(Request $request)
    {
        return parent::version($request);
    }

    /**
     * Define the props that are shared by default.
     *
     * @return array
     */
    public function share(Request $request)
    {
        $user = $request->user();

        $sharedAuth = $user
            ? array_merge(
                $user->only(['id', 'uuid', 'name', 'email']),
                [
                    'roles' => $user->getRoleNames()->all(),
                    'unread_notifications_count' => $user->unread_notifications_count,
                    'notifications' => $user->notifications()->limit(10)->get()->toArray(),
                ],
            )
            : null;

        return array_merge(parent::share($request), [
            'auth' => [
                'user' => $sharedAuth,
            ],
            'flash' => function () use ($request) {
                return [
                    'success' => $request->session()->get('success'),
                    'info' => $request->session()->get('info'),
                ];
            },
            'showingMobileMenu' => false,
        ]);
    }
}
