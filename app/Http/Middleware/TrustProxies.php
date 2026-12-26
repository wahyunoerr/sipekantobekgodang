<?php

namespace App\Http\Middleware;

use Illuminate\Http\Middleware\TrustProxies as Middleware;
use Illuminate\Http\Request;

class TrustProxies extends Middleware
{
    /**
     * The trusted proxies for this application.
     *
     * @var array<int, string>|string|null
     */
    protected $proxies;

    /**
     * The headers that should be used to detect proxies.
     *
     * @var int
     */
    protected $headers =
        Request::HEADER_X_FORWARDED_FOR |
        Request::HEADER_X_FORWARDED_HOST |
        Request::HEADER_X_FORWARDED_PORT |
        Request::HEADER_X_FORWARDED_PROTO;

    /**
     * Resolve trusted proxy addresses safely per request for Octane compatibility.
     *
     * @return array<int, string>|string|null
     */
    protected function proxies(): array|string|null
    {
        $raw = config('trustedproxy.proxies');

        if (is_array($raw)) {
            $valid = array_values(array_filter(
                array_map(fn ($value): string => is_string($value) ? trim($value) : '', $raw),
                fn (string $value): bool => $this->isValidProxyEntry($value),
            ));

            return $valid !== [] ? $valid : null;
        }

        if (! is_string($raw)) {
            return null;
        }

        $trimmed = trim($raw);

        if ($trimmed === '') {
            return null;
        }

        if ($trimmed === '*') {
            return '*';
        }

        $valid = array_values(array_filter(
            array_map('trim', explode(',', $trimmed)),
            fn (string $value): bool => $this->isValidProxyEntry($value),
        ));

        return $valid !== [] ? $valid : null;
    }

    private function isValidProxyEntry(string $entry): bool
    {
        if ($entry === '') {
            return false;
        }

        if (filter_var($entry, FILTER_VALIDATE_IP) !== false) {
            return true;
        }

        if (! str_contains($entry, '/')) {
            return false;
        }

        [$ip, $prefix] = explode('/', $entry, 2);

        if (! ctype_digit($prefix)) {
            return false;
        }

        $prefixLength = (int) $prefix;

        if (filter_var($ip, FILTER_VALIDATE_IP, FILTER_FLAG_IPV4) !== false) {
            return $prefixLength >= 0 && $prefixLength <= 32;
        }

        if (filter_var($ip, FILTER_VALIDATE_IP, FILTER_FLAG_IPV6) !== false) {
            return $prefixLength >= 0 && $prefixLength <= 128;
        }

        return false;
    }
}
