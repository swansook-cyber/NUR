# NUR design system

## Identity
Premium Islamic editorial: restrained, spacious, legible, with an emerald masthead and ivory reading surfaces. The visible NUR text wordmark is temporary until approved Logo Design 02 is supplied.

## Tokens
Emerald `#123B32`; gold `#C4A46B`; ivory `#F5F1E8`; charcoal `#18201E`. CSS variables in `src/styles/global.css` are the implementation source. Body uses Noto Sans Thai; Arabic uses Amiri. Display uses a restrained serif fallback.

Font licenses were checked against the Google Fonts source metadata: [Noto Sans Thai](https://github.com/google/fonts/blob/main/ofl/notosansthai/METADATA.pb) and [Amiri](https://github.com/google/fonts/blob/main/ofl/amiri/METADATA.pb) are OFL. The site loads them from Google Fonts CSS; no font binary is committed.

## Layout and interaction
Mobile first. A 1180px maximum reading container; 75ch maximum article measure. Navigation wraps on narrow screens and remains keyboard accessible. Search and filters use native controls. Video embeds load only after an explicit click. No autoplay or decorative animation.
