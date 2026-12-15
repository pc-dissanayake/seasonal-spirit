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

## License

MIT
