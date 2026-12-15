<?php

declare(strict_types=1);

namespace SeasonalSpirit\Laravel;

use Illuminate\Support\Facades\Blade;
use Illuminate\Support\ServiceProvider;
use SeasonalSpirit\Laravel\View\Components\SeasonalSpirit;

final class SeasonalSpiritServiceProvider extends ServiceProvider
{
    public function register(): void
    {
        $this->mergeConfigFrom(__DIR__ . '/../config/seasonal-spirit.php', 'seasonal-spirit');
    }

    public function boot(): void
    {
        $this->loadViewsFrom(__DIR__ . '/../resources/views', 'seasonal-spirit');
        Blade::component(SeasonalSpirit::class, 'seasonal-spirit');

        $this->publishes([
            __DIR__ . '/../config/seasonal-spirit.php' => config_path('seasonal-spirit.php'),
        ], 'seasonal-spirit-config');

        $this->publishes([
            __DIR__ . '/../resources/dist' => public_path('vendor/seasonal-spirit'),
        ], 'seasonal-spirit-assets');
    }
}
