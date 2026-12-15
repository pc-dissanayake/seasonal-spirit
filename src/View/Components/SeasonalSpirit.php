<?php

declare(strict_types=1);

namespace SeasonalSpirit\Laravel\View\Components;

use Illuminate\Contracts\View\View;
use Illuminate\View\Component;

final class SeasonalSpirit extends Component
{
    public function __construct(
        public string $preset = 'dashboard',
        public ?bool $enabled = null
    ) {}

    public function render(): View
    {
        $defaults = config('seasonal-spirit.defaults', []);
        $presets = config('seasonal-spirit.presets', []);
        $preset = array_key_exists($this->preset, $presets) ? $this->preset : 'minimal';

        $config = array_replace_recursive($defaults, $presets[$preset] ?? []);
        $config['preset'] = $preset;
        if ($this->enabled !== null) {
            $config['enabled'] = $this->enabled;
        }

        return view('seasonal-spirit::components.widget', [
            'configurationJson' => json_encode(
                $config,
                JSON_HEX_TAG | JSON_HEX_AMP | JSON_HEX_APOS | JSON_HEX_QUOT | JSON_THROW_ON_ERROR
            ),
        ]);
    }
}
