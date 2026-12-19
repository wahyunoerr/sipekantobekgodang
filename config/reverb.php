<?php

return [

    /*
    |--------------------------------------------------------------------------
    | Reverb Server Configuration
    |--------------------------------------------------------------------------
    |
    | This configuration defines the Reverb WebSocket server settings.
    | Reverb is a first-party WebSocket server for Laravel applications.
    |
    */

    'host' => env('REVERB_SERVER_HOST', '127.0.0.1'),

    'port' => env('REVERB_PORT', 8080),

    'scheme' => env('REVERB_SCHEME', 'http'),

    'ssl' => [
        'local_cert' => env('REVERB_SSL_LOCAL_CERT'),
        'local_pk' => env('REVERB_SSL_LOCAL_PK'),
        'passphrase' => env('REVERB_SSL_PASSPHRASE'),
        'verify_peer' => false,
    ],

    'app' => [
        'id' => env('REVERB_APP_ID'),
        'key' => env('REVERB_APP_KEY'),
        'secret' => env('REVERB_APP_SECRET'),
    ],

    'options' => [
        'stats' => env('REVERB_STATS', true),
        'debug' => env('REVERB_DEBUG', false),
        'cors' => [
            'allowed_origins' => explode(',', env('REVERB_CORS_ALLOWED_ORIGINS', '*')),
            'allowed_origin_patterns' => explode(',', env('REVERB_CORS_ALLOWED_ORIGIN_PATTERNS', '')),
            'allowed_headers' => ['*'],
            'allowed_methods' => ['*'],
        ],
    ],

];
