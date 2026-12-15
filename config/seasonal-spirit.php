<?php

return [
    'defaults' => [
        'enabled' => env('SEASONAL_SPIRIT_ENABLED', true),
        // Immutable Christmas-only dates in the TypeScript engine.
        // Only the IANA timezone is configurable.
        'timezone' => env('SEASONAL_SPIRIT_TIMEZONE', 'Asia/Colombo'),
        'locale' => 'en', // en, si, ta
        'intensity' => 'low',
        'excludeRoutes' => ['/payments/*', '/patients/*', '/applications/*'],
        'anchors' => [
            'logo' => '[data-seasonal-anchor="logo"]',
            'header' => '[data-seasonal-anchor="header"]',
            'gift' => '[data-seasonal-anchor="gift"]',
        ],
        'accessibility' => [
            'respectReducedMotion' => true,
            'allowUserDisable' => true,
        ],
        'preferences' => [
            'storage' => 'local',
            'key' => 'seasonal-spirit:enabled',
        ],
    ],
    'presets' => [
        'public' => [],
        'dashboard' => [],
        'minimal' => [],
        'admin' => [],
        'festive' => [],
    ],
];
