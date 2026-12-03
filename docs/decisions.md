# Decisions — ISHIKEN EMOTIONAL OBSERVATION

## 2026-12-03 — Static Next.js Export + CSS Variable 4-Skin System
- **Decision**: Use CSS custom properties keyed on `html[data-skin]` (`gallery`, `journal`, `observatory`, `playful`) initialized via an inline `<head>` script, rather than separate CSS bundles or dark-only toggle.
- **Why**: Enables instant zero-reload switching across 4 distinct visual moods while keeping static export compatibility and avoiding hydration mismatch.
- **Reconsider when**: Skin-specific layouts diverge enough to require dedicated route templates.

## 2026-12-03 — Client-Side Drafts + TS Export for Extensibility
- **Decision**: Provide an in-app Markdown Import Studio that parses ChatGPT-style emotion logs, checks for private tokens, saves temporary drafts to `localStorage`, and generates TypeScript objects for `src/data/observations.ts`.
- **Why**: Preserves static GitHub Pages simplicity with zero server/auth overhead while letting the owner test new logs on Mac/any browser and promote them cleanly via Git.
- **Reconsider when**: Automated Drive-to-GitHub sync via a private backend or GitHub App is desired.
