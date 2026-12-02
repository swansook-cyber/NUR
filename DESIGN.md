# NUR design system

## Identity
Premium Islamic editorial: restrained, spacious, legible, with an emerald masthead and ivory reading surfaces. V1.2 uses the supplied NUR Master Assets V1.0 for private UAT only. Final Arabic review remains pending; the artwork is used without alteration and is not cleared for production.

## Tokens
Emerald `#123B32`; gold `#C4A46B`; ivory `#F5F1E8`; charcoal `#18201E`. CSS variables in `src/styles/global.css` are the implementation source. Body uses Noto Sans Thai; Arabic uses Amiri. Display uses a restrained serif fallback.

Font licenses were checked against the Google Fonts source metadata: [Noto Sans Thai](https://github.com/google/fonts/blob/main/ofl/notosansthai/METADATA.pb) and [Amiri](https://github.com/google/fonts/blob/main/ofl/amiri/METADATA.pb) are OFL. The site loads them from Google Fonts CSS; no font binary is committed.

## Layout and interaction
Mobile first. A 1180px maximum reading container; 75ch maximum article measure. Navigation switches to a compact menu on narrow screens and remains keyboard accessible. Search and filters use native controls. Video embeds load only after an explicit click. No autoplay or decorative animation.

## V1.1 mobile editorial system
At widths through 850px, the header uses an accessible native `details` menu and a 44px search action; desktop navigation remains visible above that breakpoint. At 600px and below, the hero has a shorter reading rhythm, filters form a two-column grid, and the footer keeps navigation in two columns. Primary touch targets are at least 44px.

The abstract arch, series cover, and video placeholder SVGs in `public/` were authored specifically for NUR V1.1 as decorative artwork. They contain no religious text or representations and are not the approved Logo Design 02. Series and video cards accept future approved covers and thumbnails while the original abstract artwork is the fallback.

## V1.2 brand placement
The desktop header uses `public/brand/nur-horizontal.svg` at its intrinsic 1200:360 ratio on an ivory surface for contrast against the emerald masthead. At 850px and below, `nur-icon.svg` occupies the existing 44px header slot. The footer uses the light `nur-dark.svg` against charcoal; About NUR uses `nur-main.svg` on an ivory surface. `brand/favicon.ico` is the favicon, and `brand/facebook-cover.png` is the 1640×624 Open Graph/Twitter preview. All assets are the supplied originals. No logo geometry or Arabic lettering was edited. Social crop remains subject to platform preview and final Arabic approval.

## V1.2.1 brand polish
The header now pairs the supplied `nur-icon.svg` symbol with separate, visible “NUR” and “แสงแห่งความรู้” text at every viewport. The icon artwork and Arabic lettering remain untouched. The homepage About panel uses the supplied light `nur-dark.svg` against the existing emerald surface. The footer logo and the separate About page logo remain unchanged. Final Arabic review is still pending; these assets remain private-UAT-only.
