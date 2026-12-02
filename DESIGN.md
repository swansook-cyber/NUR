# NUR design system

## Identity
Premium Islamic editorial: restrained, spacious, legible, with an emerald masthead and ivory reading surfaces. The visible NUR text wordmark is temporary until approved Logo Design 02 is supplied.

## Tokens
Emerald `#123B32`; gold `#C4A46B`; ivory `#F5F1E8`; charcoal `#18201E`. CSS variables in `src/styles/global.css` are the implementation source. Body uses Noto Sans Thai; Arabic uses Amiri. Display uses a restrained serif fallback.

Font licenses were checked against the Google Fonts source metadata: [Noto Sans Thai](https://github.com/google/fonts/blob/main/ofl/notosansthai/METADATA.pb) and [Amiri](https://github.com/google/fonts/blob/main/ofl/amiri/METADATA.pb) are OFL. The site loads them from Google Fonts CSS; no font binary is committed.

## Layout and interaction
Mobile first. A 1180px maximum reading container; 75ch maximum article measure. Navigation switches to a compact menu on narrow screens and remains keyboard accessible. Search and filters use native controls. Video embeds load only after an explicit click. No autoplay or decorative animation.

## V1.1 mobile editorial system
At widths through 850px, the header uses an accessible native `details` menu and a 44px search action; desktop navigation remains visible above that breakpoint. At 600px and below, the hero has a shorter reading rhythm, filters form a two-column grid, and the footer keeps navigation in two columns. Primary touch targets are at least 44px.

The abstract arch, series cover, and video placeholder SVGs in `public/` were authored specifically for NUR V1.1 as decorative artwork. They contain no religious text or representations and are not the approved Logo Design 02. Series and video cards accept future approved covers and thumbnails while the original abstract artwork is the fallback.
