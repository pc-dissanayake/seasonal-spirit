{{-- Place this component once per page layout. The tiny root stores configuration only. --}}
@once
    <link rel="stylesheet" href="{{ asset('vendor/seasonal-spirit/seasonal-spirit.css') }}">
    <script type="module" src="{{ asset('vendor/seasonal-spirit/browser.js') }}"></script>
@endonce
<div data-seasonal-spirit data-seasonal-config="{{ $configurationJson }}" hidden></div>
