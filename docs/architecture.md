# Architecture — ISHIKEN EMOTIONAL OBSERVATION

## Stack
- Framework: Next.js 16 (`output: "export"`, `trailingSlash: true`, optional `NEXT_PUBLIC_BASE_PATH`)
- UI: React 19, Tailwind CSS v4 (`@tailwindcss/turbopack`), `lucide-react`
- Fonts: `Inter`, `Noto Sans JP`, `Newsreader`, `JetBrains Mono`, `Shippori Mincho`, `DotGothic16` via `next/font/google`
- Hosting: GitHub Pages via `.github/workflows/deploy.yml`

## Application Structure
- `src/types/observation.ts`: Core domain types (`SkinId`, `EmotionStream`, `ObservationChapter`, `ObservationScene`, `ReflectionPattern`, `CharterPrinciple`)
- `src/data/charter.ts`: Observation principles, 4 skin metadata, 6 emotion stream metadata, timeline period buckets
- `src/data/chapters.ts`: 5 chronological chapters (`CH-01`..`CH-05`)
- `src/data/observations.ts`: 22 anonymized observation scenes (`OB-01`..`OB-22`)
- `src/data/patterns.ts`: 4 structural reflection insights (`INSIGHT 01`..`04`)
- `src/components/`: `ObservationApp`, `Header`, `HeroSection`, `AhaInsightsSection`, `CoexistenceTimeline`, `ObservationCard`, `ObservationDetailModal`, `SerendipityMirror`, `LogImportStudioModal`
- `scripts/privacy-audit.mjs`: Static/build-output scanner blocking private identifiers

## Data Flow & Persistence
- Published scenes are statically bundled from `src/data/*.ts`.
- Active skin (`emotional-observation-skin`) and user-imported local draft scenes (`emotional-observation-drafts`) are stored client-side in `localStorage`.
- No backend APIs or external runtime calls are used.
