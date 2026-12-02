# NUR project rules

- Follow `D:\Project AI\AGENTS.md` and the project authorization. Develop on a development branch; never deploy or merge to production without approval.
- Publish only `reviewStatus: published` entries with reviewer, review date, publication date, and checked references. Never invent Arabic text, translations, hadith, scholarly claims, or source verification.
- Drafts and fixtures must not be emitted in public build output. Verify `dist/`, Pagefind, sitemap, and RSS after changes to content routing.
- Treat external video URLs and embeds as third party content. Preserve ownership, attribution, and usage rights.
- Build with `npm ci`, `npm run check`, `npm run build`, `npm test`. Use a static server for UAT. Keep production untouched.
