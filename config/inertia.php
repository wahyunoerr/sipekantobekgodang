<?php

return [

    /*
    |--------------------------------------------------------------------------
    | Inertia SSR mode
    |--------------------------------------------------------------------------
    |
    | Control whether Inertia responses should be returned from the server
    | side or client side. When true, Inertia will leverage Vue's SSR
    | rendering capabilities to generate HTML on the server.
    |
    */

    'ssr' => [
        'enabled' => true,
        'bundle' => base_path('bootstrap/ssr/entry-server.js'),

        /*
         * The entrypoint for your server-side rendering.
         */
        'entrypoint' => 'resources/js/entry-server.ts',

        /*
         * The path to the directory where Vite will output SSR assets.
         */
        'outputDirectory' => 'bootstrap/ssr',
    ],

    /*
    |--------------------------------------------------------------------------
    | Inertia View
    |--------------------------------------------------------------------------
    |
    | This is the Blade view that will be used to render Inertia responses.
    | You may customize this to fit your application's needs.
    |
    */

    'view' => 'inertia::layout',

];
