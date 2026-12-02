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
