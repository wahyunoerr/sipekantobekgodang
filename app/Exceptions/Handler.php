<?php

namespace App\Exceptions;

use Illuminate\Foundation\Exceptions\Handler as ExceptionHandler;
use Illuminate\Http\Exceptions\PostTooLargeException;
use Illuminate\Http\Request;
use Symfony\Component\HttpKernel\Exception\HttpExceptionInterface;
use Throwable;

class Handler extends ExceptionHandler
{
    /**
     * The list of the inputs that are never flashed to the session on validation exceptions.
     *
     * @var array<int, string>
     */
    protected $dontFlash = [
        'current_password',
        'password',
        'password_confirmation',
        'nik',
        'nokk',
        'data_pemohon.nik',
        'data_pemohon.nokk',
    ];

    /**
     * Register the exception handling callbacks for the application.
     */
    public function register(): void
    {
        $this->renderable(function (PostTooLargeException $exception, Request $request) {
            $message = 'Ukuran berkas yang diunggah terlalu besar.';

            if ($request->expectsJson() && ! $request->header('X-Inertia')) {
                return response()->json(['message' => $message], 413);
            }

            return response()->view('errors.413', [], 413);
        });

        $this->renderable(function (HttpExceptionInterface $exception, Request $request) {
            if ($exception->getStatusCode() !== 419) {
                return null;
            }

            $message = 'Sesi Anda telah berakhir. Silakan muat ulang halaman dan coba lagi.';

            if ($request->expectsJson() && ! $request->header('X-Inertia')) {
                return response()->json(['message' => $message], 419);
            }

            if ($request->header('X-Inertia') || (! $request->isMethod('get') && $this->hasSameOriginReferer($request))) {
                return redirect()->back()->with('error', $message);
            }

            return response()->view('errors.419', [], 419);
        });

        $this->reportable(function (Throwable $e) {
            //
        });
    }

    /**
     * Check whether the Referer header points to the same origin as the current request.
     */
    private function hasSameOriginReferer(Request $request): bool
    {
        $referer = $request->headers->get('referer');

        if (! is_string($referer) || trim($referer) === '') {
            return false;
        }

        $parts = parse_url($referer);

        if (! is_array($parts) || empty($parts['scheme']) || empty($parts['host'])) {
            return false;
        }

        $refererOrigin = strtolower($parts['scheme']).'://'.strtolower($parts['host'])
            .(isset($parts['port']) ? ':'.$parts['port'] : '');

        return $refererOrigin === strtolower($request->getSchemeAndHttpHost());
    }
}
