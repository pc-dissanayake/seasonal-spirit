# Seasonal Spirit for Laravel

Dependency-free, non-intrusive Christmas UI effects for Laravel Blade applications.

> **Default date rule:** Decorations default to **December 10–26 inclusive** (`12-10` to `12-26`), calculated in the configured IANA timezone (default `Asia/Colombo`). You can customize the timezone and start/end dates or times via `.env`.

## Installation

```bash
composer require pc-dissanayake/seasonal-spirit
php artisan vendor:publish --tag=seasonal-spirit-config
php artisan vendor:publish --tag=seasonal-spirit-assets
```

## Usage

Place **one** `<x-seasonal-spirit />` component in each Blade layout:

```blade
{{-- Main public layout --}}
<x-seasonal-spirit preset="public" />

{{-- Employee dashboards --}}
<x-seasonal-spirit preset="dashboard" />

{{-- Administrative areas --}}
<x-seasonal-spirit preset="admin" />
```

Optional anchor attributes on your HTML elements:

```html
<header data-seasonal-anchor="header">
  <span data-seasonal-anchor="logo">My App</span>
</header>
```

## Configuration

Set in your Laravel `.env` (see `.env.example`):

```env
SEASONAL_SPIRIT_ENABLED=true
SEASONAL_SPIRIT_TIMEZONE=Asia/Colombo
# Format: MM-DD or "MM-DD HH:mm" (24-hour, in the configured timezone)
SEASONAL_SPIRIT_START=12-10
SEASONAL_SPIRIT_END=12-26
```

Or edit `config/seasonal-spirit.php` after publishing.

### Effects

Individual effects can be toggled under `defaults.effects` (or overridden per preset in `presets.<name>.effects`):

| Key | Description |
| --- | --- |
| `santaHat` | Santa hat anchored to `[data-seasonal-anchor="logo"]` |
| `snowfall` | Multi-glyph, multi-size falling snowflakes with depth and drift |
| `festiveLights` | Scalloped garland of color-changing, glowing LED lights along `[data-seasonal-anchor="header"]` |
| `reindeerPeek` | Peeking reindeer at the bottom-left; click to toggle Rudolph's glowing red nose |
| `snowGlobe` | Bottom-left snow globe; click to shake the page with a frosty vignette and snowfall burst |
| `sleigh` | Animated 3-reindeer flying sleigh with waving Santa & stardust at random intervals; click once to pause and show `"Ho Ho Ho!"` |
| `sleighTrigger` | Optional top-right test button to launch the flying sleigh on demand |
| `treeLights` | Compact corner Christmas tree; click to open a 15–20s full-page starry night tree showcase (dismissible via `×` or `Esc`) |
| `hiddenGift` | Bottom-left gift button (or `[data-seasonal-anchor="gift"]`) that opens a holiday greeting |
| `cornerOrnament` | Hanging ornament in the top-right corner |
| `starSparkle` | Bottom-right star button that sparkles and opens the greeting |
| `christmasCountdown` | Top-right `"X days until Christmas"` pill |
| `secretSequence` | Typing `jingle` triggers the greeting and a snowfall burst |

### Rate Limits

Interactive gimmicks include configurable per-effect cooldowns (in milliseconds) under `defaults.rateLimits` in `config/seasonal-spirit.php` (set any value to `0` to disable):

```php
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
```

### Custom Texts

Customize the sleigh speech bubble and full-page tree showcase texts under `defaults.texts` in `config/seasonal-spirit.php`:

```php
'texts' => [
    'sleighSpeech' => 'Ho Ho Ho!',
    'treeTitle' => 'Merry Christmas',
    'treeCaption' => '', // Falls back to greeting / locale default when empty
],
```

## License

MIT
