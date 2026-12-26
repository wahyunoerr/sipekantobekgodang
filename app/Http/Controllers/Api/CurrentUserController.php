<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class CurrentUserController extends Controller
{
    public function __invoke(Request $request): JsonResponse
    {
        $user = $request->user();

        if ($user === null) {
            return response()->json(null);
        }

        return response()->json([
            ...$user->only(['id', 'uuid', 'name', 'email', 'email_verified_at']),
            'has_nik' => filled($user->nik),
            'roles' => $user->getRoleNames()->all(),
        ]);
    }
}
