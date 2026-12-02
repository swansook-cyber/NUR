# NUR status — Website V1.1, 2026-12-02

Phase: **UAT Ready**. Production deployment: **not authorized**.

Repository: `https://github.com/swansook-cyber/NUR`; initialized from an empty GitHub repository in the existing workspace. Development branch: `development/nur-website-v1`. Production branch remains untouched. Commit and CI status are recorded in GitHub after push.

Implemented: static Astro pages, design tokens, taxonomy, series, content schema, published-only routing, Pagefind, sitemap, RSS, click-to-load video component, and editorial documentation. V1.1 adds a compact mobile `details` menu and search action, shorter mobile hero, original abstract SVG artwork, reusable SVG icons, richer video and series cards, 2-column mobile filters, compact empty states and footer.

Content: no approved or published religious content. EP.001 is a draft pending religious review. Logo Design 02 asset and official social/contact channels are pending.

Validation: Astro type check 0 errors/warnings/hints; production build 18 pages; Pagefind index 18 pages; 7 static tests passed. Playwright checked 320, 375, 390, 430 and 1440px with no horizontal overflow. Mobile menu opened by touch and keyboard; search/menu, brand, filters and footer links measured at least 44px. Synthetic fixtures verified video thumbnail/duration/owner/channel/orientation and published series count. Final build excludes fixtures and pilot draft. Details: `docs/qa-report.md`.

UAT: local static preview `http://127.0.0.1:4321/` and private Tailscale static preview `http://100.105.35.120:4322/`. The owner confirmed V1.0 homepage access on iPhone Safari; V1.1 iPhone recheck remains pending. Services are session processes and may stop when the session ends. Production remains unchanged.

Known limits: no approved religious content, approved Logo Design 02 file, official social links, or receiving contact address. V1.1 decorative SVGs are original placeholders, not approved brand assets. Embedded third-party video removal cannot be detected from the cross-origin iframe; an external YouTube link remains available. Pagefind Thai word segmentation was validated on sample queries, not a full corpus. Browser card tests used synthetic entries only.
