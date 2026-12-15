/**
 * Seasonal Spirit — dependency-free, framework-neutral seasonal UI enhancements.
 * The Christmas theme is intentionally static, silent and respectful by default.
 * Copyright (c) 2026 Seasonal Spirit contributors. MIT License.
 */
export const CHRISTMAS_WINDOW = Object.freeze({ start: '12-10', end: '12-26' });
const EFFECTS = [
    'santaHat', 'snowfall', 'hiddenGift', 'reindeerPeek', 'festiveLights',
    'cornerOrnament', 'starSparkle', 'snowGlobe', 'christmasCountdown',
    'sleigh', 'sleighTrigger', 'treeLights', 'secretSequence'
];
export const PRESETS = {
    minimal: {
        santaHat: false, snowfall: false, hiddenGift: true, reindeerPeek: false,
        festiveLights: false, cornerOrnament: true, starSparkle: false,
        snowGlobe: false, christmasCountdown: false, sleigh: false, sleighTrigger: false,
        treeLights: false, secretSequence: false
    },
    dashboard: {
        santaHat: true, snowfall: false, hiddenGift: true, reindeerPeek: false,
        festiveLights: false, cornerOrnament: false, starSparkle: false,
        snowGlobe: false, christmasCountdown: false, sleigh: false, sleighTrigger: false,
        treeLights: false, secretSequence: false
    },
    admin: {
        santaHat: false, snowfall: false, hiddenGift: true, reindeerPeek: false,
        festiveLights: false, cornerOrnament: false, starSparkle: false,
        snowGlobe: false, christmasCountdown: false, sleigh: false, sleighTrigger: false,
        treeLights: false, secretSequence: false
    },
    public: {
        santaHat: true, snowfall: true, hiddenGift: true, reindeerPeek: true,
        festiveLights: true, cornerOrnament: true, starSparkle: true,
        snowGlobe: false, christmasCountdown: true, sleigh: false, sleighTrigger: false,
        treeLights: false, secretSequence: true
    },
    festive: {
        santaHat: true, snowfall: true, hiddenGift: true, reindeerPeek: true,
        festiveLights: true, cornerOrnament: true, starSparkle: true,
        snowGlobe: true, christmasCountdown: true, sleigh: true, sleighTrigger: false,
        treeLights: true, secretSequence: true
    }
};
const DEFAULTS = {
    enabled: true,
    schedule: { ...CHRISTMAS_WINDOW, timezone: 'Asia/Colombo' },
    intensity: 'low',
    locale: 'en',
    greeting: '',
    zIndex: 40,
    anchors: {
        logo: '[data-seasonal-anchor="logo"]',
        header: '[data-seasonal-anchor="header"]',
        gift: '[data-seasonal-anchor="gift"]'
    },
    includeRoutes: [],
    excludeRoutes: ['/payments/*', '/patients/*', '/applications/*'],
    accessibility: { respectReducedMotion: true, allowUserDisable: true },
    preferences: { storage: 'local', key: 'seasonal-spirit:enabled' },
    secret: { sequence: 'jingle' },
    texts: {
        sleighSpeech: 'Ho Ho Ho!',
        treeTitle: 'Merry Christmas',
        treeCaption: ''
    },
    rateLimits: {
        toggle: 300,
        hiddenGift: 500,
        reindeerPeek: 400,
        starSparkle: 800,
        snowGlobe: 2500,
        sleigh: 6500,
        treeLights: 400,
        secretSequence: 4000
    }
};
const MESSAGES = {
    en: { greeting: 'Wishing you a peaceful and joyful holiday season!',
        gift: 'A little seasonal surprise', close: 'Close greeting',
        hide: 'Hide seasonal decorations', show: 'Show seasonal decorations',
        star: 'Discover a Christmas surprise', globe: 'Shake the snow globe',
        tree: 'Toggle Christmas tree lights', sleigh: 'Send Santa on his way',
        days: (n) => `${n} ${n === 1 ? 'day' : 'days'} until Christmas`,
        today: 'Merry Christmas!', later: 'Season’s greetings!' },
    si: { greeting: 'ඔබට සාමය සහ සතුට පිරි සුබ නත්තලක් වේවා!',
        gift: 'පුංචි නත්තල් තෑග්ගක්', close: 'පණිවිඩය වසන්න',
        hide: 'සැරසිලි සඟවන්න', show: 'සැරසිලි පෙන්වන්න',
        star: 'නත්තල් පුදුමයක්', globe: 'හිම ගෝලය සොලවන්න',
        tree: 'නත්තල් ගසේ විදුලි පහන්', sleigh: 'සැන්ටා යවන්න',
        days: (n) => `නත්තලට තව දින ${n}යි`,
        today: 'සුබ නත්තලක්!', later: 'සුබ පැතුම්!' },
    ta: { greeting: 'உங்களுக்கு அமைதியும் மகிழ்ச்சியும் நிறைந்த கிறிஸ்துமஸ் வாழ்த்துகள்!',
        gift: 'ஒரு சிறிய பண்டிகைப் பரிசு', close: 'வாழ்த்தை மூடு',
        hide: 'அலங்காரங்களை மறை', show: 'அலங்காரங்களை காட்டு',
        star: 'கிறிஸ்துமஸ் ஆச்சரியம்', globe: 'பனிக் கோளத்தை அசை',
        tree: 'கிறிஸ்துமஸ் விளக்குகள்', sleigh: 'சாண்டாவை அனுப்பு',
        days: (n) => `கிறிஸ்துமஸுக்கு இன்னும் ${n} நாட்கள்`,
        today: 'இனிய கிறிஸ்துமஸ்!', later: 'பண்டிகை நல்வாழ்த்துகள்!' }
};
/** All day-of-year comparisons use the visitor-configured IANA timezone. */
export function calendarDay(now, timezone) {
    const parts = new Intl.DateTimeFormat('en-US', {
        timeZone: timezone, month: '2-digit', day: '2-digit'
    }).formatToParts(now);
    const month = parts.find((p) => p.type === 'month')?.value ?? '01';
    const day = parts.find((p) => p.type === 'day')?.value ?? '01';
    return `${month}-${day}`;
}
/** Current local month-day and 24-hour time (`MM-DD HH:mm`) in a given IANA timezone. */
function calendarMinute(now, timezone) {
    const parts = new Intl.DateTimeFormat('en-US', {
        timeZone: timezone, month: '2-digit', day: '2-digit',
        hour: '2-digit', minute: '2-digit', hourCycle: 'h23'
    }).formatToParts(now);
    const get = (type, fallback) => parts.find((p) => p.type === type)?.value ?? fallback;
    return `${get('month', '01')}-${get('day', '01')} ${get('hour', '00')}:${get('minute', '00')}`;
}
const SCHEDULE_RE = /^\d{2}-\d{2}(?: \d{2}:\d{2})?$/;
function normalizeBound(value, boundaryTime) {
    const trimmed = value.trim();
    if (!SCHEDULE_RE.test(trimmed))
        return null;
    return trimmed.length === 5 ? `${trimmed} ${boundaryTime}` : trimmed;
}
/** Evaluates whether `now` falls within the configured `MM-DD` / `MM-DD HH:mm` window. */
export function isWithinSchedule(schedule, now = new Date()) {
    if (!schedule)
        return false;
    const start = normalizeBound(schedule.start ?? CHRISTMAS_WINDOW.start, '00:00');
    const end = normalizeBound(schedule.end ?? CHRISTMAS_WINDOW.end, '23:59');
    if (!start || !end)
        return false;
    let current;
    try {
        current = calendarMinute(now, schedule.timezone ?? 'Asia/Colombo');
    }
    catch {
        return false;
    } // Invalid IANA timezone: fail closed.
    return start <= end
        ? current >= start && current <= end
        : current >= start || current <= end;
}
/** Find the next midnight in a given IANA timezone, including DST transitions. */
export function millisecondsUntilNextLocalDay(now, timezone) {
    const today = calendarDay(now, timezone);
    let lo = 0;
    let hi = 36 * 60 * 60 * 1000; // A local calendar day is never this long in practice.
    while (hi - lo > 1) {
        const mid = Math.floor((lo + hi) / 2);
        if (calendarDay(new Date(now.getTime() + mid), timezone) === today)
            lo = mid;
        else
            hi = mid;
    }
    return Math.max(1, hi);
}
function matchesPath(pattern, path) {
    const escaped = pattern.replace(/[|\\{}()[\]^$+?.]/g, '\\$&').replace(/\*/g, '.*');
    return new RegExp(`^${escaped}$`).test(path);
}
export function isRouteAllowed(path, include = [], exclude = []) {
    if (exclude.some((pattern) => matchesPath(pattern, path)))
        return false;
    return include.length === 0 || include.some((pattern) => matchesPath(pattern, path));
}
export function resolveOptions(options = {}) {
    const preset = options.preset && Object.prototype.hasOwnProperty.call(PRESETS, options.preset)
        ? options.preset : 'minimal';
    const locale = options.locale && Object.prototype.hasOwnProperty.call(MESSAGES, options.locale)
        ? options.locale : 'en';
    const effects = { ...PRESETS[preset] };
    for (const key of EFFECTS) {
        if (typeof options.effects?.[key] === 'boolean')
            effects[key] = options.effects[key];
    }
    const schedule = {
        start: typeof options.schedule?.start === 'string' && options.schedule.start.trim()
            ? options.schedule.start.trim()
            : CHRISTMAS_WINDOW.start,
        end: typeof options.schedule?.end === 'string' && options.schedule.end.trim()
            ? options.schedule.end.trim()
            : CHRISTMAS_WINDOW.end,
        timezone: options.timezone ?? options.schedule?.timezone ?? DEFAULTS.schedule.timezone
    };
    return {
        ...DEFAULTS,
        ...options,
        schedule,
        preset,
        locale,
        effects,
        anchors: { ...DEFAULTS.anchors, ...options.anchors },
        accessibility: { ...DEFAULTS.accessibility, ...options.accessibility },
        preferences: { ...DEFAULTS.preferences, ...options.preferences },
        secret: { ...DEFAULTS.secret, ...options.secret },
        texts: { ...DEFAULTS.texts, ...options.texts },
        rateLimits: { ...DEFAULTS.rateLimits, ...options.rateLimits },
        includeRoutes: options.includeRoutes ?? [...DEFAULTS.includeRoutes],
        excludeRoutes: options.excludeRoutes ?? [...DEFAULTS.excludeRoutes]
    };
}
// Original, self-contained SVG artwork; no fonts, images or third-party calls required.
const SVG = {
    hat: `<svg viewBox="0 0 64 58" aria-hidden="true"><path d="M12 41c8-22 17-31 32-35 7 9 8 17 6 29" fill="#c73543"/><path d="M45 7c-1 11-9 14-19 16" fill="none" stroke="#a91c2d" stroke-width="3"/><path d="M9 38c14-3 29-4 44-2 6 1 6 9 0 11-16-2-31-1-43 2-7 1-8-9-1-11Z" fill="#fff5e9" stroke="#e8e5e0" stroke-width="2"/><circle cx="49" cy="35" r="8" fill="#fff5e9" stroke="#e8e5e0" stroke-width="2"/></svg>`,
    gift: `<svg viewBox="0 0 64 64" aria-hidden="true"><rect x="9" y="26" width="46" height="29" rx="5" fill="#b93242"/><rect x="6" y="21" width="52" height="11" rx="3" fill="#db4957"/><path d="M28 21v34h9V21" fill="#e5b453"/><path d="M32 21c-9-3-15-8-12-13 4-7 13 0 12 13Zm1 0c9-3 15-8 12-13-4-7-13 0-12 13Z" fill="none" stroke="#e5b453" stroke-width="5" stroke-linejoin="round"/></svg>`,
    ornament: `<svg viewBox="0 0 64 92" aria-hidden="true"><path d="M32 0v21" stroke="#d6b47b" stroke-width="2"/><rect x="26" y="19" width="12" height="10" rx="2" fill="#b89559"/><circle cx="32" cy="54" r="25" fill="#a72e3c"/><path d="M16 44c3-8 9-13 16-15" stroke="#e88e92" stroke-width="5" opacity=".7" stroke-linecap="round" fill="none"/><path d="M18 67c10 8 21 10 32 0" stroke="#d8aa63" stroke-width="2" fill="none" opacity=".7"/></svg>`,
    snowflake: `<svg viewBox="0 0 36 36" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M18 3v30M3 18h30M7.4 7.4l21.2 21.2M28.6 7.4 7.4 28.6"/><path d="m13 8 5 4 5-4m-10 20 5-4 5 4M8 13l4 5-4 5m16-10-4 5 4 5"/></svg>`,
    star: `<svg viewBox="0 0 64 64" aria-hidden="true"><path d="m32 4 8 18 20 2-15 14 4 20-17-10-17 10 4-20L4 24l20-2Z" fill="#e0ad4d" stroke="#b88230" stroke-width="2"/><path d="M32 13v30" stroke="#f8de9b" stroke-width="2"/></svg>`,
    reindeer: `<svg viewBox="0 0 90 100" aria-hidden="true"><path d="M27 42 12 16M27 34 6 27M61 42l15-26M61 34l21-7" stroke="#9c673f" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M24 38c6-7 36-7 42 0 4 4 8 11 7 23 0 20-13 31-28 31s-28-11-28-31c-1-12 3-19 7-23Z" fill="#b98255"/><path d="m22 48-13-7c-3 14 2 21 14 20m44-13 13-7c3 14-2 21-14 20" fill="#a86f46"/><ellipse class="ss-reindeer-nose" cx="45" cy="71" rx="9" ry="7" fill="#c83a45"/><circle class="ss-reindeer-nose-shine" cx="42" cy="69" r="2.2" fill="#ffd6dc" opacity=".45"/><circle cx="34" cy="57" r="3" fill="#332921"/><circle cx="56" cy="57" r="3" fill="#332921"/></svg>`,
    globe: `<svg viewBox="0 0 64 74" aria-hidden="true"><circle cx="32" cy="30" r="27" fill="#e7f4fa" stroke="#8ab8c8" stroke-width="3"/><path d="M8 40 23 25l10 12 9-7 15 12" stroke="#92c0be" stroke-width="4" fill="none"/><circle cx="19" cy="20" r="3" fill="#fff"/><circle cx="43" cy="17" r="3" fill="#fff"/><circle cx="38" cy="44" r="2.5" fill="#fff"/><path d="M15 57h34l5 13H10Z" fill="#a12d40"/><path d="M12 67h40" stroke="#d5b061" stroke-width="3"/></svg>`,
    tree: `<svg viewBox="0 0 120 156" aria-hidden="true"><ellipse cx="60" cy="147" rx="44" ry="6" fill="rgba(34,58,54,.14)"/><rect x="53" y="118" width="14" height="24" rx="2" fill="#7d4e2d"/><path d="M60 22 42 52h10L31 82h11L20 112h13L12 134h96L87 112h13L78 82h11L68 52h10Z" fill="#1b6b49"/><path d="M60 24 46 50h9L36 80h10L26 110h12L19 131h82L82 110h12L74 80h10L65 50h9Z" fill="#238256"/><path d="M46 47q14 7 28 0M36 73q24 10 48 0M26 102q34 12 68 0M19 124q41 12 82 0" fill="none" stroke="#e5b85c" stroke-width="2" stroke-linecap="round" opacity=".85"/><g fill="#d13242"><path d="M60 21c-6-5-12-4-12 2 0 4 6 5 12 1 6 4 12 3 12-1 0-6-6-7-12-2Z"/><path d="M57 24l-5 9 4-1 4-8Zm6 0l5 9-4-1-4-8Z"/><circle cx="60" cy="22" r="3" fill="#ff5468"/></g><g fill="#d93848"><circle cx="48" cy="59" r="3.5"/><circle cx="75" cy="65" r="3.5"/><circle cx="38" cy="92" r="4"/><circle cx="83" cy="95" r="4"/><circle cx="54" cy="115" r="4"/><circle cx="29" cy="121" r="3.5"/></g><g fill="#3b82f6"><circle cx="67" cy="54" r="3.2"/><circle cx="52" cy="84" r="3.8"/><circle cx="72" cy="109" r="3.8"/><circle cx="91" cy="122" r="3.5"/></g><g fill="#a855f7"><circle cx="43" cy="70" r="3.2"/><circle cx="65" cy="94" r="3.6"/><circle cx="42" cy="119" r="3.6"/></g><g class="ss-tree-lights"><circle class="ss-tree-light" style="--ss-td:0s" cx="56" cy="40" r="2.8" fill="#ffe066"/><circle class="ss-tree-light" style="--ss-td:.35s" cx="65" cy="44" r="2.8" fill="#ff5c77"/><circle class="ss-tree-light" style="--ss-td:.7s" cx="44" cy="56" r="2.8" fill="#6ee7b7"/><circle class="ss-tree-light" style="--ss-td:1.05s" cx="60" cy="63" r="3" fill="#ffe066"/><circle class="ss-tree-light" style="--ss-td:1.4s" cx="78" cy="74" r="2.8" fill="#7dd3fc"/><circle class="ss-tree-light" style="--ss-td:.2s" cx="35" cy="82" r="3" fill="#ff5c77"/><circle class="ss-tree-light" style="--ss-td:.55s" cx="58" cy="88" r="3" fill="#ffe066"/><circle class="ss-tree-light" style="--ss-td:.9s" cx="76" cy="99" r="3" fill="#6ee7b7"/><circle class="ss-tree-light" style="--ss-td:1.25s" cx="45" cy="104" r="3" fill="#7dd3fc"/><circle class="ss-tree-light" style="--ss-td:.45s" cx="63" cy="117" r="3" fill="#ff5c77"/><circle class="ss-tree-light" style="--ss-td:.8s" cx="85" cy="118" r="3" fill="#ffe066"/><circle class="ss-tree-light" style="--ss-td:1.15s" cx="25" cy="126" r="2.8" fill="#7dd3fc"/><circle class="ss-tree-light" style="--ss-td:1.5s" cx="52" cy="127" r="3" fill="#6ee7b7"/><circle class="ss-tree-light" style="--ss-td:.65s" cx="74" cy="127" r="3" fill="#ff5c77"/></g><g class="ss-tree-star"><path d="m60 2 3.5 7.5 8.2 1.1-6 5.7 1.5 8.2L60 20.6l-7.2 3.9 1.5-8.2-6-5.7 8.2-1.1Z" fill="#ffd447" stroke="#c98e1e" stroke-width="1.3"/></g><g><rect x="14" y="128" width="15" height="16" rx="2" fill="#9333ea"/><path d="M21.5 128v16M14 136h15" stroke="#f5d0fe" stroke-width="2"/><rect x="24" y="131" width="18" height="16" rx="2" fill="#dc2626"/><path d="M33 131v16M24 139h18" stroke="#fde047" stroke-width="2.2"/><rect x="40" y="134" width="22" height="14" rx="2" fill="#eab308"/><path d="M51 134v14M40 141h22" stroke="#dc2626" stroke-width="2.2"/><path d="M68 129h14v13c0 4-3 6-8 6h-5c-3 0-4-2-4-4s2-4 5-4h2v-11Z" fill="#dc2626"/><rect x="66" y="126" width="18" height="5" rx="2" fill="#f8fafc"/><rect x="85" y="130" width="17" height="16" rx="2" fill="#2563eb"/><path d="M93.5 130v16M85 138h17" stroke="#93c5fd" stroke-width="2"/></g></svg>`,
    sleigh: `<svg viewBox="0 0 130 68" aria-hidden="true"><path d="M16 55h82c8 0 13-4 15-11" fill="none" stroke="#d8b15c" stroke-width="3.5" stroke-linecap="round"/><path d="M13 59h88c10 0 16-5 17-13" fill="none" stroke="#c89e47" stroke-width="2.5" stroke-linecap="round"/><path d="M35 48v7M62 48v7M88 48v7" stroke="#d8b15c" stroke-width="3" stroke-linecap="round"/><rect x="29" y="21" width="15" height="16" rx="2" fill="#237a58"/><path d="M36 21v16M29 29h15" stroke="#dfb85f" stroke-width="2"/><rect x="42" y="24" width="12" height="13" rx="2" fill="#dfb85f"/><path d="M24 34c4 12 12 16 26 16h38c10 0 18-5 21-15-6 3-13 4-20 4H52c-10 0-18-3-28-5Z" fill="#bd3647"/><path d="M24 34c10 2 18 5 28 5h37c7 0 14-1 20-4" fill="none" stroke="#d8b15c" stroke-width="2.5" stroke-linecap="round"/><path d="M68 38c0-9 5-14 13-14s13 5 13 14Z" fill="#c43b4d"/><circle cx="81" cy="19" r="7" fill="#f3e1cb"/><path d="M74 21c1 6 5 8 7 8s6-2 7-8c-2 2-5 3-7 3s-5-1-7-3Z" fill="#f8f1e3"/><path d="M74 16c1-6 6-10 11-11l5 7-16 4Z" fill="#c43b4d"/><rect x="73" y="14" width="16" height="3.5" rx="1.7" fill="#f8f1e3"/><circle cx="91" cy="12" r="3" fill="#f8f1e3"/></svg>`,
    sleighFlying: `<svg viewBox="0 0 360 110" aria-hidden="true"><g class="ss-stardust"><circle class="ss-dust-dot" style="--ss-dd:0s" cx="10" cy="84" r="2.4" fill="#ffd447"/><circle class="ss-dust-dot" style="--ss-dd:.25s" cx="22" cy="75" r="1.8" fill="#fff"/><circle class="ss-dust-dot" style="--ss-dd:.5s" cx="32" cy="88" r="2.6" fill="#ffd447"/><circle class="ss-dust-dot" style="--ss-dd:.75s" cx="42" cy="78" r="1.8" fill="#bae6fd"/><circle class="ss-dust-dot" style="--ss-dd:.35s" cx="18" cy="92" r="1.5" fill="#fff"/><circle class="ss-dust-dot" style="--ss-dd:.65s" cx="28" cy="70" r="1.6" fill="#ffd447"/></g><g class="ss-sleigh-body"><path d="M36 92h72c10 0 16-6 18-16" fill="none" stroke="#d8b15c" stroke-width="3.5" stroke-linecap="round"/><path d="M33 96h78c12 0 18-6 20-18" fill="none" stroke="#c89e47" stroke-width="2.5" stroke-linecap="round"/><path d="M52 84v8M78 84v8M100 84v8" stroke="#d8b15c" stroke-width="3" stroke-linecap="round"/><rect x="74" y="48" width="16" height="17" rx="2.5" fill="#237a58"/><path d="M82 48v17M74 56.5h16" stroke="#ffd447" stroke-width="2"/><rect x="88" y="51" width="14" height="14" rx="2.5" fill="#eab308"/><rect x="64" y="53" width="12" height="12" rx="2" fill="#9333ea"/><path d="M38 64c4 14 13 19 28 19h40c11 0 20-6 23-18-7 4-14 5-22 5H68c-11 0-20-3-30-6Z" fill="#c82838"/><path d="M38 64c11 3 19 6 30 6h39c8 0 15-1 22-5" fill="none" stroke="#ffd447" stroke-width="2.5" stroke-linecap="round"/><g fill="#f8d8dc" opacity=".75"><circle cx="58" cy="74" r="1.5"/><circle cx="72" cy="76" r="1.5"/><circle cx="88" cy="75" r="1.5"/><circle cx="104" cy="73" r="1.5"/></g><path d="M48 67c0-10 5-16 13-16s13 6 13 16Z" fill="#c82838"/><g class="ss-santa-arm"><path d="M68 56l11-12" stroke="#c82838" stroke-width="5" stroke-linecap="round"/><circle cx="80" cy="43" r="3.5" fill="#ffd447"/></g><circle cx="61" cy="46" r="7" fill="#f3e1cb"/><path d="M54 48c1 6 5 9 7 9s6-3 7-9c-2 2-5 3-7 3s-5-1-7-3Z" fill="#fff"/><path d="M54 43c1-6 6-10 11-11l5 7-16 4Z" fill="#c82838"/><rect x="53" y="41" width="16" height="3.5" rx="1.7" fill="#fff"/><circle cx="71" cy="39" r="3" fill="#fff"/></g><path class="ss-reins" d="M80 44q52 15 110-4M196 36q42 6 66-10M268 22q40 4 64-9" fill="none" stroke="#f5dc72" stroke-width="1.4" stroke-dasharray="3 2" opacity=".9"/><g transform="translate(152,32)"><g class="ss-reindeer-run" style="--ss-rd:0s"><ellipse cx="26" cy="24" rx="16" ry="7.5" fill="#8c5a37"/><ellipse cx="27" cy="28" rx="11" ry="3.2" fill="#e6ccb2"/><path d="M13 27l-9 13M19 29l-5 14M36 27l11 9M39 24l13 5" stroke="#8c5a37" stroke-width="3.2" stroke-linecap="round"/><path d="M35 20l8-13 6 3-5 12Z" fill="#8c5a37"/><ellipse cx="46" cy="9" rx="7" ry="4.8" fill="#8c5a37"/><path d="M43 5l-5-10m5 10 3-9m-3 6-6-2m12 6-2-9m2 9 5-7" stroke="#5c381f" stroke-width="2" stroke-linecap="round" fill="none"/><path d="M34 21l7 4" stroke="#d93848" stroke-width="3" stroke-linecap="round"/><circle cx="10" cy="22" r="2.5" fill="#e6ccb2"/></g></g><g transform="translate(220,18)"><g class="ss-reindeer-run" style="--ss-rd:.18s"><ellipse cx="26" cy="24" rx="16" ry="7.5" fill="#8c5a37"/><ellipse cx="27" cy="28" rx="11" ry="3.2" fill="#e6ccb2"/><path d="M13 27l-9 13M19 29l-5 14M36 27l11 9M39 24l13 5" stroke="#8c5a37" stroke-width="3.2" stroke-linecap="round"/><path d="M35 20l8-13 6 3-5 12Z" fill="#8c5a37"/><ellipse cx="46" cy="9" rx="7" ry="4.8" fill="#8c5a37"/><path d="M43 5l-5-10m5 10 3-9m-3 6-6-2m12 6-2-9m2 9 5-7" stroke="#5c381f" stroke-width="2" stroke-linecap="round" fill="none"/><path d="M34 21l7 4" stroke="#d93848" stroke-width="3" stroke-linecap="round"/><circle cx="10" cy="22" r="2.5" fill="#e6ccb2"/></g></g><g transform="translate(288,4)"><g class="ss-reindeer-run" style="--ss-rd:.36s"><ellipse cx="26" cy="24" rx="16" ry="7.5" fill="#8c5a37"/><ellipse cx="27" cy="28" rx="11" ry="3.2" fill="#e6ccb2"/><path d="M13 27l-9 13M19 29l-5 14M36 27l11 9M39 24l13 5" stroke="#8c5a37" stroke-width="3.2" stroke-linecap="round"/><path d="M35 20l8-13 6 3-5 12Z" fill="#8c5a37"/><ellipse cx="46" cy="9" rx="7" ry="4.8" fill="#8c5a37"/><path d="M43 5l-5-10m5 10 3-9m-3 6-6-2m12 6-2-9m2 9 5-7" stroke="#5c381f" stroke-width="2" stroke-linecap="round" fill="none"/><path d="M34 21l7 4" stroke="#d93848" stroke-width="3" stroke-linecap="round"/><circle cx="10" cy="22" r="2.5" fill="#e6ccb2"/><circle class="ss-lead-nose" cx="53" cy="9" r="3" fill="#ff2442"/></g></g></svg>`
};
function icon(name) {
    const element = document.createElement('span');
    element.className = `ss-art ss-art-${name}`;
    element.innerHTML = SVG[name]; // Trusted constant artwork only, never user-supplied markup.
    return element;
}
function el(tag, className) {
    const result = document.createElement(tag);
    result.className = className;
    return result;
}
function button(label, className, artwork) {
    const result = el('button', className);
    result.type = 'button';
    result.setAttribute('aria-label', label);
    result.title = label;
    result.append(icon(artwork));
    return result;
}
function nearestTextInput(target) {
    return target instanceof Element && !!target.closest('input,textarea,select,[contenteditable="true"],[role="textbox"]');
}
function dayUntilChristmas(now, timezone) {
    const formatter = new Intl.DateTimeFormat('en-US', {
        timeZone: timezone, year: 'numeric', month: '2-digit', day: '2-digit'
    });
    const parts = formatter.formatToParts(now);
    const year = Number(parts.find((p) => p.type === 'year')?.value);
    const month = Number(parts.find((p) => p.type === 'month')?.value);
    const day = Number(parts.find((p) => p.type === 'day')?.value);
    return Math.round((Date.UTC(year, 11, 25) - Date.UTC(year, month - 1, day)) / 86400000);
}
/** API does not touch application data, change inputs or make network requests. */
export class SeasonalSpirit {
    constructor(options = {}) {
        this.layer = null;
        this.cleanups = [];
        this.media = null;
        this.userEnabled = null;
        this.mounted = false;
        this.greetingCleanup = null;
        this.seasonTimer = null;
        this.lastTriggered = new Map();
        this.reRender = () => { this.render(); };
        this.onVisibilityChange = () => {
            if (!document.hidden)
                this.render();
        };
        this.source = options;
        this.options = resolveOptions(options);
    }
    getConfig() { return resolveOptions(this.source); }
    getEnabled() { return this.userEnabled ?? this.options.enabled; }
    canTrigger(key) {
        const cooldown = Number(this.options.rateLimits?.[key] ?? 0);
        if (cooldown <= 0)
            return true;
        const now = Date.now();
        const last = this.lastTriggered.get(key) ?? -Infinity;
        if (now - last < cooldown)
            return false;
        this.lastTriggered.set(key, now);
        return true;
    }
    mount() {
        if (this.mounted || typeof window === 'undefined' || typeof document === 'undefined')
            return this;
        this.mounted = true;
        this.userEnabled = this.readPreference();
        this.layer = el('div', 'ss-layer');
        this.layer.dataset.seasonalSpiritLayer = 'true';
        this.layer.style.setProperty('--ss-z', String(this.options.zIndex));
        document.body.append(this.layer);
        if (typeof window.matchMedia === 'function') {
            this.media = window.matchMedia('(prefers-reduced-motion: reduce)');
            this.media.addEventListener?.('change', this.reRender);
        }
        window.addEventListener('popstate', this.reRender);
        window.addEventListener('focus', this.reRender);
        document.addEventListener('visibilitychange', this.onVisibilityChange);
        this.render();
        return this;
    }
    planNextDateCheck() {
        if (this.seasonTimer !== null)
            window.clearTimeout(this.seasonTimer);
        try {
            const remaining = millisecondsUntilNextLocalDay(new Date(), this.options.schedule.timezone);
            this.seasonTimer = window.setTimeout(() => this.render(), remaining);
        }
        catch {
            // Unknown timezone: no effects are displayed, but retry when foregrounded.
            this.seasonTimer = null;
        }
    }
    update(options) {
        this.source = {
            ...this.source, ...options,
            effects: { ...this.source.effects, ...options.effects },
            anchors: { ...this.source.anchors, ...options.anchors },
            accessibility: { ...this.source.accessibility, ...options.accessibility },
            preferences: { ...this.source.preferences, ...options.preferences },
            secret: { ...this.source.secret, ...options.secret }
        };
        this.options = resolveOptions(this.source);
        this.layer?.style.setProperty('--ss-z', String(this.options.zIndex));
        this.render();
        return this;
    }
    setEnabled(enabled, persist = true) {
        this.userEnabled = enabled;
        if (persist)
            this.storePreference(enabled);
        this.emit('toggle', { enabled });
        this.render();
        return this;
    }
    enable() { return this.setEnabled(true); }
    disable() { return this.setEnabled(false); }
    destroy() {
        if (!this.mounted)
            return;
        this.clear();
        this.media?.removeEventListener?.('change', this.reRender);
        window.removeEventListener('popstate', this.reRender);
        window.removeEventListener('focus', this.reRender);
        document.removeEventListener('visibilitychange', this.onVisibilityChange);
        if (this.seasonTimer !== null)
            window.clearTimeout(this.seasonTimer);
        this.seasonTimer = null;
        this.media = null;
        this.layer?.remove();
        this.layer = null;
        this.mounted = false;
    }
    storage() {
        try {
            if (typeof window === 'undefined')
                return null;
            const mode = this.options.preferences.storage;
            if (mode === 'local')
                return window.localStorage;
            if (mode === 'session')
                return window.sessionStorage;
        }
        catch { /* Storage may be forbidden by browser policy. */ }
        return null;
    }
    readPreference() {
        try {
            const value = this.storage()?.getItem(this.options.preferences.key);
            return value === 'false' ? false : value === 'true' ? true : null;
        }
        catch {
            return null;
        }
    }
    storePreference(enabled) {
        try {
            this.storage()?.setItem(this.options.preferences.key, String(enabled));
        }
        catch { /* Gracefully fall back to per-page preference. */ }
    }
    cleanup(action) { this.cleanups.push(action); }
    clear() {
        this.greetingCleanup?.();
        this.greetingCleanup = null;
        for (const fn of this.cleanups.splice(0).reverse())
            fn();
        this.layer?.replaceChildren();
    }
    reducedMotion() {
        return this.options.accessibility.respectReducedMotion && !!this.media?.matches;
    }
    emit(name, detail = {}) {
        document.dispatchEvent(new CustomEvent(`seasonal-spirit:${name}`, { detail }));
    }
    append(node) {
        this.layer?.append(node);
        return node;
    }
    anchor(selector) {
        try {
            return document.querySelector(selector);
        }
        catch {
            return null;
        } // Invalid selectors disable only their own effect.
    }
    positionAt(selector, node, offsetX = 0, offsetY = 0) {
        const target = this.anchor(selector);
        if (!target)
            return false;
        const place = () => {
            const rect = target.getBoundingClientRect();
            const visible = rect.width > 0 && rect.height > 0 && rect.bottom > 0 && rect.top < window.innerHeight;
            node.hidden = !visible;
            if (!visible)
                return;
            node.style.left = `${Math.max(0, rect.right + offsetX)}px`;
            node.style.top = `${Math.max(0, rect.top + offsetY)}px`;
        };
        place();
        window.addEventListener('scroll', place, true);
        window.addEventListener('resize', place);
        this.cleanup(() => {
            window.removeEventListener('scroll', place, true);
            window.removeEventListener('resize', place);
        });
        return true;
    }
    render() {
        if (!this.layer)
            return;
        this.planNextDateCheck();
        this.clear();
        const options = this.options;
        const onPage = isRouteAllowed(window.location.pathname, options.includeRoutes, options.excludeRoutes);
        const inSeason = isWithinSchedule(options.schedule);
        if (!onPage || !inSeason)
            return;
        const enabled = this.getEnabled();
        const messages = MESSAGES[options.locale];
        this.layer.dataset.intensity = options.intensity;
        this.layer.dataset.motion = this.reducedMotion() ? 'reduced' : 'normal';
        if (options.accessibility.allowUserDisable) {
            const toggle = button(enabled ? messages.hide : messages.show, 'ss-toggle ss-fixed', 'snowflake');
            toggle.setAttribute('aria-pressed', String(enabled));
            toggle.addEventListener('click', () => {
                if (!this.canTrigger('toggle'))
                    return;
                this.setEnabled(!this.getEnabled());
            });
            this.append(toggle);
        }
        if (!enabled)
            return;
        const effects = options.effects;
        if (effects.santaHat)
            this.santaHat();
        if (effects.snowfall && !this.reducedMotion())
            this.snowfall();
        if (effects.hiddenGift)
            this.hiddenGift();
        if (effects.reindeerPeek && !this.reducedMotion())
            this.reindeerPeek();
        if (effects.festiveLights)
            this.festiveLights();
        if (effects.cornerOrnament)
            this.cornerOrnament();
        if (effects.starSparkle)
            this.starSparkle();
        if (effects.snowGlobe)
            this.snowGlobe();
        if (effects.christmasCountdown)
            this.christmasCountdown();
        if (effects.sleigh)
            this.sleigh();
        if (effects.treeLights)
            this.treeLights();
        if (effects.secretSequence)
            this.secretSequence();
    }
    santaHat() {
        const art = el('span', 'ss-hat ss-fixed');
        art.append(icon('hat'));
        this.append(art);
        if (!this.positionAt(this.options.anchors.logo, art, -23, -16))
            art.remove();
    }
    snowfall(burst = false, burstCount = 24) {
        const layer = this.append(el('div', `ss-snow ${burst ? 'ss-snow-burst' : ''}`));
        layer.setAttribute('aria-hidden', 'true');
        const glyphs = ['❄', '❅', '❆', '✻', '✼', '✧', '•'];
        const sizes = [
            { px: 7, cls: 'ss-flake-xs', drift: 14, durOffset: 5 },
            { px: 10, cls: 'ss-flake-sm', drift: -18, durOffset: 3 },
            { px: 14, cls: 'ss-flake-md', drift: 26, durOffset: 1 },
            { px: 19, cls: 'ss-flake-lg', drift: -32, durOffset: -1 },
            { px: 24, cls: 'ss-flake-xl', drift: 38, durOffset: -3 },
        ];
        const count = burst ? burstCount : ({ low: 14, medium: 24, high: 36 }[this.options.intensity]);
        for (let i = 0; i < count; i++) {
            const tier = sizes[(i * 3 + (i >> 1)) % sizes.length];
            const flake = el('span', `ss-flake ${tier.cls}`);
            flake.textContent = glyphs[(i * 5 + (i % 3)) % glyphs.length];
            flake.style.left = `${(i * 37 + 13) % 97}%`;
            flake.style.animationDelay = burst ? `${((i % 20) * 0.06).toFixed(2)}s` : `${-((i * 3.7) % 17)}s`;
            const baseDur = burst ? (2.2 + (i % 4) * 0.45).toFixed(2) : Math.max(8, 13 + (i % 6) * 2 + tier.durOffset);
            flake.style.animationDuration = `${baseDur}s`;
            flake.style.fontSize = `${tier.px + (i % 3)}px`;
            flake.style.setProperty('--ss-drift', `${tier.drift}px`);
            layer.append(flake);
        }
        if (burst) {
            const timer = window.setTimeout(() => layer.remove(), 5000);
            this.cleanup(() => clearTimeout(timer));
        }
    }
    showGreeting(origin) {
        if (!this.layer)
            return;
        this.greetingCleanup?.();
        this.greetingCleanup = null;
        this.layer.querySelector('.ss-greeting')?.remove();
        const messages = MESSAGES[this.options.locale];
        const panel = el('div', 'ss-greeting');
        panel.setAttribute('role', 'dialog');
        panel.setAttribute('aria-label', messages.gift);
        const title = el('strong', 'ss-greeting-title');
        title.textContent = `✦  ${messages.later}`;
        const body = el('p', 'ss-greeting-message');
        body.textContent = this.options.greeting || messages.greeting;
        const close = el('button', 'ss-greeting-close');
        close.type = 'button';
        close.textContent = '×';
        close.setAttribute('aria-label', messages.close);
        const closePanel = () => {
            panel.remove();
            document.removeEventListener('keydown', onEscape);
            this.greetingCleanup = null;
            origin?.focus();
        };
        const onEscape = (event) => {
            if (event.key === 'Escape')
                closePanel();
        };
        close.addEventListener('click', closePanel);
        panel.append(close, title, body);
        this.append(panel);
        document.addEventListener('keydown', onEscape);
        this.greetingCleanup = () => document.removeEventListener('keydown', onEscape);
        close.focus();
        this.emit('gift-opened');
    }
    hiddenGift() {
        const gift = button(MESSAGES[this.options.locale].gift, 'ss-gift ss-fixed', 'gift');
        gift.addEventListener('click', () => {
            if (!this.canTrigger('hiddenGift'))
                return;
            this.showGreeting(gift);
        });
        this.append(gift);
        const target = this.anchor(this.options.anchors.gift);
        if (target) {
            gift.classList.add('ss-gift-anchored');
            this.positionAt(this.options.anchors.gift, gift, -12, -10);
        }
    }
    reindeerPeek() {
        const deer = button('Toggle Rudolph red nose', 'ss-reindeer', 'reindeer');
        deer.setAttribute('aria-pressed', 'false');
        deer.addEventListener('click', () => {
            if (!this.canTrigger('reindeerPeek'))
                return;
            const lit = deer.classList.toggle('ss-reindeer-lit');
            deer.setAttribute('aria-pressed', String(lit));
            this.emit('easter-egg', { effect: 'reindeerPeek', lit });
        });
        this.append(deer);
    }
    festiveLights() {
        const anchor = this.anchor(this.options.anchors.header);
        if (!anchor)
            return;
        const lights = this.append(el('span', 'ss-lights ss-fixed'));
        lights.setAttribute('aria-hidden', 'true');
        const count = 26;
        for (let n = 0; n < count; n++) {
            const bulb = el('i', 'ss-bulb');
            const drop = Math.round(Math.sin(((n % 6) / 5) * Math.PI) * 7);
            bulb.style.setProperty('--ss-drop', `${drop}px`);
            bulb.style.animationDelay = `${-((n * 0.42) % 3.6).toFixed(2)}s`;
            lights.append(bulb);
        }
        const place = () => {
            const rect = anchor.getBoundingClientRect();
            lights.hidden = rect.width < 100 || rect.bottom < 0 || rect.top > innerHeight;
            lights.style.left = `${Math.max(0, rect.left)}px`;
            lights.style.top = `${Math.max(0, rect.bottom - 7)}px`;
            lights.style.width = `${Math.max(0, rect.width)}px`;
        };
        place();
        window.addEventListener('scroll', place, true);
        window.addEventListener('resize', place);
        this.cleanup(() => { window.removeEventListener('scroll', place, true); window.removeEventListener('resize', place); });
    }
    cornerOrnament() {
        const ornament = this.append(el('span', 'ss-ornament'));
        ornament.setAttribute('aria-hidden', 'true');
        ornament.append(icon('ornament'));
    }
    starSparkle() {
        const star = button(MESSAGES[this.options.locale].star, 'ss-star ss-fixed', 'star');
        star.addEventListener('click', () => {
            if (!this.canTrigger('starSparkle'))
                return;
            if (!this.reducedMotion()) {
                star.classList.remove('ss-activated');
                // Force restart for successive intentional clicks, without layout shifts.
                void star.offsetWidth;
                star.classList.add('ss-activated');
            }
            this.showGreeting(star);
            this.emit('easter-egg', { effect: 'starSparkle' });
        });
        this.append(star);
    }
    snowGlobe() {
        const globe = button(MESSAGES[this.options.locale].globe, 'ss-globe ss-fixed', 'globe');
        let siteTimer = null;
        globe.addEventListener('click', () => {
            if (!this.canTrigger('snowGlobe'))
                return;
            if (!this.reducedMotion()) {
                globe.classList.remove('ss-shake');
                void globe.offsetWidth;
                globe.classList.add('ss-shake');

                const target = document.getElementById('app') || document.body;
                target.classList.remove('ss-site-shake');
                void target.offsetWidth;
                target.classList.add('ss-site-shake');

                const veil = this.append(el('div', 'ss-globe-veil'));
                veil.setAttribute('aria-hidden', 'true');

                this.snowfall(true, 70);

                if (siteTimer)
                    clearTimeout(siteTimer);
                siteTimer = window.setTimeout(() => {
                    target.classList.remove('ss-site-shake');
                    veil.remove();
                    siteTimer = null;
                }, 1600);
                this.cleanup(() => {
                    target.classList.remove('ss-site-shake');
                    veil.remove();
                    if (siteTimer)
                        clearTimeout(siteTimer);
                });
            }
            this.emit('easter-egg', { effect: 'snowGlobe' });
        });
        this.append(globe);
    }
    christmasCountdown() {
        const countdown = this.append(el('div', 'ss-countdown'));
        const n = dayUntilChristmas(new Date(), this.options.schedule.timezone);
        const messages = MESSAGES[this.options.locale];
        countdown.textContent = n > 0 ? messages.days(n) : n === 0 ? messages.today : messages.later;
    }
    sleigh() {
        if (this.reducedMotion())
            return;
        let nextTimer = null;
        let activeSleigh = null;
        const launch = () => {
            if (!this.layer || this.reducedMotion() || activeSleigh)
                return;
            const sleigh = button(MESSAGES[this.options.locale].sleigh, 'ss-flying-sleigh', 'sleighFlying');
            sleigh.style.top = `${58 + Math.round(Math.random() * 90)}px`;
            let bubbleTimer = null;
            let spoken = false;
            let removeTimer = null;
            const scheduleRemove = (ms) => {
                if (removeTimer)
                    clearTimeout(removeTimer);
                removeTimer = window.setTimeout(() => {
                    if (bubbleTimer)
                        clearTimeout(bubbleTimer);
                    sleigh.remove();
                    if (activeSleigh === sleigh)
                        activeSleigh = null;
                }, ms);
            };
            const launchedAt = Date.now();
            const onSpeak = () => {
                if (spoken || !this.canTrigger('sleigh'))
                    return;
                spoken = true;
                sleigh.disabled = true;
                sleigh.classList.add('ss-sleigh-paused', 'ss-sleigh-spoken');
                const speech = this.options.texts?.sleighSpeech || 'Ho Ho Ho!';
                const bubble = el('span', 'ss-sleigh-bubble');
                bubble.textContent = speech;
                sleigh.append(bubble);
                const elapsed = Date.now() - launchedAt;
                const remaining = Math.max(0, 9000 - elapsed);
                scheduleRemove(remaining + 2200);
                bubbleTimer = window.setTimeout(() => {
                    bubble.remove();
                    sleigh.classList.remove('ss-sleigh-paused');
                }, 2200);
                this.emit('easter-egg', { effect: 'sleigh', speech });
            };
            sleigh.addEventListener('pointerdown', onSpeak);
            sleigh.addEventListener('click', onSpeak);
            activeSleigh = this.append(sleigh);
            scheduleRemove(9000);
            this.cleanup(() => {
                if (removeTimer)
                    clearTimeout(removeTimer);
                if (bubbleTimer)
                    clearTimeout(bubbleTimer);
            });
        };
        const scheduleNext = (delay) => {
            nextTimer = window.setTimeout(() => {
                launch();
                scheduleNext(16000 + Math.round(Math.random() * 14000));
            }, delay);
        };
        scheduleNext(2200 + Math.round(Math.random() * 2500));
        if (this.options.effects.sleighTrigger) {
            const trigger = button(MESSAGES[this.options.locale].sleigh, 'ss-sleigh-trigger ss-fixed', 'sleigh');
            trigger.addEventListener('click', () => {
                if (!this.canTrigger('sleigh'))
                    return;
                launch();
            });
            this.append(trigger);
        }
        this.cleanup(() => {
            if (nextTimer)
                clearTimeout(nextTimer);
        });
    }
    treeLights() {
        const tree = button(MESSAGES[this.options.locale].tree, 'ss-tree ss-fixed', 'tree');
        tree.setAttribute('aria-pressed', 'false');
        let activeStage = null;
        let hideTimer = null;

        const closeStage = () => {
            if (hideTimer) {
                clearTimeout(hideTimer);
                hideTimer = null;
            }
            if (activeStage) {
                activeStage.remove();
                activeStage = null;
            }
            tree.classList.remove('ss-tree-on');
            tree.setAttribute('aria-pressed', 'false');
        };

        const openStage = () => {
            if (!this.layer || this.reducedMotion() || activeStage)
                return;
            const stage = el('div', 'ss-tree-stage');
            stage.setAttribute('role', 'dialog');
            stage.setAttribute('aria-label', MESSAGES[this.options.locale].tree);

            const close = el('button', 'ss-tree-stage-close');
            close.type = 'button';
            close.textContent = '×';
            close.setAttribute('aria-label', MESSAGES[this.options.locale].close);
            close.addEventListener('click', closeStage);

            const stars = el('div', 'ss-tree-stage-stars');
            stars.setAttribute('aria-hidden', 'true');
            for (let i = 0; i < 28; i++) {
                const s = el('span', 'ss-tree-stage-star');
                s.style.left = `${(i * 31 + 7) % 98}%`;
                s.style.top = `${(i * 23 + 5) % 85}%`;
                s.style.animationDelay = `${-((i * 0.45) % 2.4).toFixed(2)}s`;
                stars.append(s);
            }

            const hero = el('div', 'ss-tree-stage-hero');
            hero.append(icon('tree'));

            const title = el('h2', 'ss-tree-stage-title');
            title.textContent = this.options.texts?.treeTitle || 'Merry Christmas';

            const caption = el('p', 'ss-tree-stage-caption');
            caption.textContent = this.options.texts?.treeCaption || this.options.greeting || MESSAGES[this.options.locale].greeting;

            stage.append(stars, close, hero, title, caption);
            const onKey = (event) => {
                if (event.key === 'Escape')
                    closeStage();
            };
            document.addEventListener('keydown', onKey);
            activeStage = this.append(stage);
            tree.classList.add('ss-tree-on');
            tree.setAttribute('aria-pressed', 'true');

            const duration = 15000 + Math.round(Math.random() * 5000);
            hideTimer = window.setTimeout(() => {
                document.removeEventListener('keydown', onKey);
                closeStage();
            }, duration);
            this.cleanup(() => {
                document.removeEventListener('keydown', onKey);
                closeStage();
            });
            this.emit('easter-egg', { effect: 'treeLights', active: true, duration });
        };

        tree.addEventListener('click', () => {
            if (!this.canTrigger('treeLights'))
                return;
            if (activeStage) {
                closeStage();
                return;
            }
            openStage();
        });

        this.cleanup(() => {
            closeStage();
        });
        this.append(tree);
    }
    secretSequence() {
        const sequence = this.options.secret.sequence.toLowerCase().slice(0, 32);
        if (!sequence)
            return;
        let pressed = '';
        const onKey = (event) => {
            if (event.ctrlKey || event.altKey || event.metaKey || nearestTextInput(event.target))
                return;
            if (event.key.length !== 1)
                return;
            pressed = (pressed + event.key.toLowerCase()).slice(-sequence.length);
            if (pressed === sequence) {
                pressed = '';
                if (!this.canTrigger('secretSequence'))
                    return;
                this.showGreeting();
                if (!this.reducedMotion())
                    this.snowfall(true, 70);
                this.emit('easter-egg', { effect: 'secretSequence' });
            }
        };
        document.addEventListener('keydown', onKey);
        this.cleanup(() => document.removeEventListener('keydown', onKey));
    }
}
export function createSeasonalSpirit(options = {}) {
    return new SeasonalSpirit(options);
}
//# sourceMappingURL=index.js.map