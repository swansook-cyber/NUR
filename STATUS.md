# NUR status — Website V1.2.1 Final Brand Polish, 2026-12-02

Phase: **Final Brand Polish UAT Ready**. Production deployment: **not authorized**. Brand assets are **Pending Final Arabic Review** and permitted for private UAT only.

Repository: `https://github.com/swansook-cyber/NUR`; initialized from an empty GitHub repository in the existing workspace. Development branch: `development/nur-website-v1`. Production branch remains untouched. Commit and CI status are recorded in GitHub after push.

Implemented: static Astro pages, design tokens, taxonomy, series, content schema, published-only routing, Pagefind, sitemap, RSS, click-to-load video component, and editorial documentation. V1.1 adds a compact mobile `details` menu and search action, shorter mobile hero, original abstract SVG artwork, reusable SVG icons, richer video and series cards, 2-column mobile filters, compact empty states and footer.

V1.2 brand: supplied master SVGs are used in the responsive header, dark footer, and About page. Supplied ICO is the favicon; supplied Facebook cover PNG is the OG/Twitter preview. The source artwork and Arabic lettering were not modified. No dependencies, content schema, or editorial workflow changed.

V1.2.1: the header now pairs the existing `nur-icon.svg` master symbol with visible NUR and “แสงแห่งความรู้” text on mobile and desktop. The homepage About panel uses the existing light `nur-dark.svg` on emerald. The footer master logo, series covers, page layout, schema, architecture, and editorial workflow remain as before.

Content: no approved or published religious content. EP.001 is a draft pending religious review. Official social/contact channels are pending.

Validation: Astro type check 0 errors/warnings/hints; static build 18 pages and Pagefind index 18 pages; 7 regression tests passed after build. Playwright checked About at 320, 375, 390, 430 and 1440px with no horizontal overflow or broken images. Home, About, and footer were visually reviewed at 390px; Home was reviewed at desktop width. Browser console showed 0 errors/warnings. All six referenced brand asset URLs returned HTTP 200 through the private Tailscale UAT. Metadata and favicon were inspected in built HTML. Final build excludes fixtures and pilot draft.

V1.2.1 validation: Astro type check 0 errors/warnings/hints; static build 18 pages and Pagefind index 18 pages; 7 regression tests passed including draft exclusion from public artifacts, RSS and sitemap. Playwright visually reviewed the header at 320, 390 and 1440px and the homepage About panel at desktop width; checked 320, 375, 390, 430, 850, 851 and 1440px for overflow and broken images, with none found. The mobile menu opened and browser console reported 0 errors/warnings.

UAT: local static preview `http://127.0.0.1:4321/` and private Tailscale static preview `http://100.105.35.120:4322/` both answered HTTP 200 with the V1.2.1 build. The owner reported the V1.2 iPhone Safari header finding that led to this polish; V1.2.1 iPhone recheck is pending. Services are session processes and may stop when the session ends. Production remains unchanged.

Known limits: final Arabic review of supplied brand assets remains pending; they are not approved for production. OG image points to the planned production domain, so external social crawlers cannot validate it before production hosting; social crop needs a platform preview. No approved religious content, official social links, or receiving contact address. Embedded third-party video removal cannot be detected from the cross-origin iframe; an external YouTube link remains available. Pagefind Thai word segmentation was validated on sample queries, not a full corpus. Browser card tests used synthetic entries only. Preexisting root-level asset duplicates and source ZIP are preserved locally and excluded from this commit.
