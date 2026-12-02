# NUR status — 2026-12-02

Phase: Website development and UAT. Production deployment: **not authorized**.

Repository: `https://github.com/swansook-cyber/NUR`; initialized from an empty GitHub repository in the existing workspace. Development branch: `development/nur-website-v1`. Production branch remains untouched. Commit and CI status are recorded in GitHub after push.

Implemented: static Astro pages, design tokens, taxonomy, series, content schema, published-only routing, Pagefind, sitemap, RSS, click-to-load video component, and editorial documentation.

Content: no approved or published religious content. EP.001 is a draft pending religious review. Logo Design 02 asset and official social/contact channels are pending.

Validation: Astro type check 0 errors/warnings/hints; production build 18 pages; Pagefind index 18 pages; 7 static tests passed. Playwright checked 390px and 1440px layouts without horizontal overflow, Thai and Arabic search, internal navigation, and 0 final browser console errors. Synthetic QA fixtures verified category/type/tag/series/owner/format filters, series order, click-to-load player, portrait fallback, and Thai full-text search. The final build excludes synthetic fixtures and pilot draft. Details: `docs/qa-report.md`.

UAT: local static preview `http://127.0.0.1:4321/` and private Tailscale static preview `http://100.105.35.120:4322/` both returned HTTP 200 from this machine. iPhone Safari and access from another tailnet device have not been verified. Services are session processes and may stop when the session ends. Production remains unchanged.

Known limits: no approved religious content, approved Logo Design 02 file, official social links, or receiving contact address. Embedded third-party video removal cannot be detected from the cross-origin iframe; an external YouTube link remains available. Pagefind Thai word segmentation was validated on sample queries, not a full corpus. Browser fixture testing used synthetic entries only.
