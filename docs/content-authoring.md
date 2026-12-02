# Content authoring

Create one Markdown or MDX entry in `src/content/entries/` per content item. Use one stable `contentId`, a unique `slug`, `contentType` (`article`, `knowledge`, or `video`), one or more category IDs from `src/lib/taxonomy.ts`, and any number of tags. A single entry can belong to multiple categories; do not duplicate it. Set `reviewStatus: draft` during writing.

Common fields include `title`, `description`, `author`, `language`, dates, optional `seriesId` and `episodeNumber`, reviewer and review dates, `references`, related content IDs, and `correctionHistory`. The build schema enforces type specific fields. For a video supply ownership type, owner, source URL, YouTube ID, format, orientation, embed status, and attribution. Selected videos also require original channel. Only embed with verified availability and rights; never re-upload third party videos.

For knowledge records, preserve separate `originalArabic`, `thaiTranslation`, `translationEdition`, `explanation`, and `aiAssistedText` fields. Supply verified source, reference details, license/usage rights, and evidence notes as applicable. Do not write Arabic scripture, translations, or religious claims from memory or AI output. Candidate references remain internal until verified.

Use `npm run check` and `npm run build`. Inspect `dist/` for unpublished IDs, slugs, titles, and excerpts. Search, sitemap, RSS, and related content must only use `publicEntries()`.
