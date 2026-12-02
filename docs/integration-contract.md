# Future integration contract

NUR currently reads versioned Markdown/MDX at build time. A future Content Manager or Knowledge Base can export one record per stable `contentId` with schema aligned to `src/content.config.ts`, UTF-8 text, ISO dates, category and tag arrays, reference records, rights, review evidence, and correction history. Imports must reject duplicate IDs/slugs and unknown taxonomy IDs.

An Evidence Package or Release Kit should carry source and edition identifiers, rights, reviewer identity/date, correction history, and media provenance. YouTube Data API, SQLite/FTS5, Gemini, Verified RAG, and Vela Studio Educational Video Mode are future producers or validation aids only. None may bypass human religious review or automatically set `published`.
