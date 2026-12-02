# NUR Website V1.0 technical UAT — 2026-12-02

## Result
Local UAT ready. No production deploy or DNS change. Source commit `b142e2d` passed the first GitHub Actions verification run; follow-up UI filter/favicon changes require the next run after push.

## Executed checks

- `npm ci`: pass; npm audit during install reported 0 vulnerabilities.
- `npm run check`: pass, 0 errors, 0 warnings, 0 hints.
- `npm run build`: pass, 18 static pages and a Pagefind index; no AI API or server runtime.
- `npm test`: 7/7 pass, including route existence, 12 categories, draft/fixture exclusion, RSS/sitemap protection, Arabic RTL marker, and internal links.
- Playwright Chrome: 390px and 1440px home layouts had no horizontal overflow; navigation and Pagefind Thai/Arabic sample queries worked. Final library page console: 0 errors, 0 warnings.
- Playwright with synthetic entries in `tests/fixtures`: category, type, owner, format, tag, series and search filters; series order; 16:9/9:16 player layout; click-to-load privacy embed; unavailable embed fallback; no autoplay attribute. Final normal build excludes fixtures.
- Local `http://127.0.0.1:4321/` and private `http://100.105.35.120:4322/` returned HTTP 200 from this Windows machine.

## Limits

iPhone Safari and another tailnet device were not available for direct testing. The preview processes may end with this session. No approved religious content or real video was supplied, so third-party playback availability and real source rights remain untested. The pilot remains Draft and absent from public output. The approved Logo Design 02 file and official contact/social channels are pending. Google Fonts loading requires a network connection; fallback fonts remain available.

## V1.1 mobile UI refinement — 2026-12-02

- Playwright Chrome rendered the home page at 320, 375, 390, 430 and 1440px. `documentElement.scrollWidth` equaled viewport width at all five sizes. The mobile hero measured 359–366px high at 320–430px, compared with the taller V1.0 layout. Screenshots were reviewed before cleanup.
- The mobile hamburger opened by click and keyboard Enter. At 320px, search and menu controls measured 44px; the brand, filter selects and footer links measured at least 44px after refinement. Library filters formed two equal columns at 320px. Final browser console showed 0 errors and 0 warnings.
- Series cards rendered five original abstract fallback covers. With synthetic Published fixtures, the first series displayed 2 published episodes; with the normal build, all counts correctly read zero.
- Video cards rendered synthetic thumbnails, durations, original/selected ownership, channel attribution and portrait orientation at 320px without overflow. No real third-party video or source rights were tested.
- Key contrast ratios calculated from the implemented colors: ivory/emerald 10.98:1, gold/emerald 5.23:1, charcoal/ivory 14.74:1, muted/paper 6.4:1. This is a targeted check, not a complete accessibility audit.
- Owner reported that the V1.0 homepage opened on iPhone Safari. V1.1 still requires direct iPhone recheck through private Tailscale UAT.
