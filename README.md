# Seasonal Spirit for Laravel

Dependency-free, non-intrusive Christmas UI effects for Laravel Blade applications.

> **Fixed date rule:** Decorations are active **only December 10–26 inclusive**, calculated in the configured IANA timezone (default `Asia/Colombo`). They turn on at December 10, 00:00 and turn off at December 27, 00:00.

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

Set in `.env` if needed:

```env
SEASONAL_SPIRIT_ENABLED=true
SEASONAL_SPIRIT_TIMEZONE=Asia/Colombo
```

Or edit `config/seasonal-spirit.php` after publishing.

## License

MIT
