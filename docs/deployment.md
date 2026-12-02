# Deployment guide

Target: Cloudflare Pages static output. Build command `npm ci && npm run build`; output directory `dist`; Node.js 22+. `npm run check` and `npm test` are preflight gates. Keep `nur.velalab.net`, DNS, and production Pages inactive until a separately authorized deployment.

Before a future production release: confirm branch, HEAD, CI, content review records, `dist/` leak scan, page links, Pagefind, sitemap, RSS, and rollback plan. Only the deployment owner may configure Cloudflare. This guide does not authorize deployment.
