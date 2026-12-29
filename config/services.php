<?php

return [

    'bootstrap_accounts' => [
        'admin' => [
            'email' => env('SEED_ADMIN_EMAIL'),
            'password' => env('SEED_ADMIN_PASSWORD'),
        ],
        'warga' => [
            'email' => env('SEED_WARGA_EMAIL'),
            'nik' => env('SEED_WARGA_NIK'),
            'password' => env('SEED_WARGA_PASSWORD'),
        ],
    ],

    'kelurahan' => [
        'address' => env('KELURAHAN_ADDRESS', 'Jalan Damai No. 22 – Jl. H.R. Soebrantas'),
        'postal_code' => env('KELURAHAN_POSTAL_CODE', '28297'),
        'hours' => env('KELURAHAN_HOURS'),
        'phone' => env('KELURAHAN_PHONE'),
        'email' => env('KELURAHAN_EMAIL'),
        'lurah_title' => env('KELURAHAN_LURAH_TITLE', 'Lurah Tobekgodang'),
        'lurah_name' => env('KELURAHAN_LURAH_NAME', ''),
    ],

    /*
    |--------------------------------------------------------------------------
    | Third Party Services
    |--------------------------------------------------------------------------
    |
    | This file is for storing the credentials for third party services such
    | as Mailgun, Postmark, AWS and more. This file provides the de facto
    | location for this type of information, allowing packages to have
    | a conventional file to locate the various service credentials.
    |
    */

    'mailgun' => [
        'domain' => env('MAILGUN_DOMAIN'),
        'secret' => env('MAILGUN_SECRET'),
        'endpoint' => env('MAILGUN_ENDPOINT', 'api.mailgun.net'),
        'scheme' => 'https',
    ],

    'postmark' => [
        'token' => env('POSTMARK_TOKEN'),
    ],

    'ses' => [
        'key' => env('AWS_ACCESS_KEY_ID'),
        'secret' => env('AWS_SECRET_ACCESS_KEY'),
        'region' => env('AWS_DEFAULT_REGION', 'us-east-1'),
    ],

];
