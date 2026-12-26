<?php

return [
    /*
    |--------------------------------------------------------------------------
    | Trusted Proxy IP Addresses or CIDRs
    |--------------------------------------------------------------------------
    |
    | Comma-separated list of proxy IPs/CIDRs (e.g. Docker Caddy bridge subnet).
    | Leave empty when the application is not behind a reverse proxy.
    |
    */
    'proxies' => env('TRUSTED_PROXIES'),
];
