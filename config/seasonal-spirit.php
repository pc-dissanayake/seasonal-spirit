<?php

return [
    'defaults' => [
        'enabled' => env('SEASONAL_SPIRIT_ENABLED', true),
        'timezone' => env('SEASONAL_SPIRIT_TIMEZONE', 'Asia/Colombo'),
        'schedule' => [
            // Format: 'MM-DD' or 'MM-DD HH:mm' (24-hour, interpreted in the configured timezone).
            'start' => env('SEASONAL_SPIRIT_START', '12-10'),
            'end' => env('SEASONAL_SPIRIT_END', '12-26'),
        ],
        'locale' => 'en', // en, si, ta
        'intensity' => 'low',
        // Toggle individual decorations and interactions for the public preset.
        // Set any option to true or false without changing the preset in the view.
        'effects' => [
            'santaHat' => false,
            'snowfall' => true,
            'hiddenGift' => false,
            'reindeerPeek' => false,
            'festiveLights' => false,
            'cornerOrnament' => false,
            'starSparkle' => false,
            'snowGlobe' => false,
            'christmasCountdown' => false,
            'sleigh' => false,
            'sleighTrigger' => false,
            'treeLights' => false,
            'secretSequence' => true,
        ],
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
        // Cooldown in milliseconds per interactive gimmick (0 disables rate limiting).
        'rateLimits' => [
            'toggle' => 300,
            'hiddenGift' => 500,
            'reindeerPeek' => 400,
            'starSparkle' => 800,
            'snowGlobe' => 2500,
            'sleigh' => 6500,
            'treeLights' => 400,
            'secretSequence' => 4000,
        ],
        'texts' => [
            'sleighSpeech' => 'Ho Ho Ho!',
            'treeTitle' => 'Merry Christmas',
            'treeCaption' => 'Wishing you a peaceful and joyful holiday season!',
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
