# Plan — ISHIKEN EMOTIONAL OBSERVATION

## Goal
Build and publish a static Next.js web application (`emotional-observation`) on GitHub Pages under `kentaro-oishi-c3creators`, allowing the owner to revisit and reflect on emotional observation logs without scoring or binary day labeling, with 4 switchable visual skins and markdown-to-entry extensibility.

## Input Specification
- Source logs: 5 markdown observation files + 1 README charter from personal observation archive (2026-09 through 2026-12-03).
- Reference architecture & aesthetic: `ishiken-lexicon` (Next.js 16 static export + Tailwind CSS v4 + GitHub Actions Pages deploy + automated privacy audit).

## Must Build
- Non-scoring 3-layer scene representation (Verbatim Voice / Observation & Nuance / AI Companion Lens).
- 4 switchable design skins (`gallery`, `journal`, `observatory`, `playful`) persisted in `localStorage`.
- 3 browsing modes: Coexistence Timeline, Observation Cards, Chapter View, plus "あ、なるほどな" Pattern Insights and Serendipity Mirror.
- Extensible Markdown Import & Privacy Scan Studio (`localStorage` draft preview + TypeScript snippet export).
- Automated `scripts/privacy-audit.mjs` guarding `src`, `public`, `docs`, `README.md`, and `out`.

## Must Not Build
- Backend database, server auth, or automatic cloud sync to Google Drive.
- Numerical mood scores, sentiment ratings, or forced improvement action items.

## Must Preserve
- Exact anonymization boundaries (no employer names, exact transition dates, community names, emails, or Drive URLs).
- Authentic verbatim tone, emojis, and non-judgmental caveats.

## Acceptance Criteria
1. `npm run lint`, `npm run audit:privacy`, and `NEXT_PUBLIC_BASE_PATH=/emotional-observation npm run build` all pass with exit code 0.
2. Post-build `npm run audit:privacy` passes across `out/`.
3. Public site is deployed via GitHub Actions and verified live at `https://kentaro-oishi-c3creators.github.io/emotional-observation/`.
