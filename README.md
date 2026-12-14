# SportStatistics

Swimming results, athlete rankings and competition tracking.

> **MVP status:** the interface currently uses clearly labelled demo data. No result is represented as an official result until an approved source import and verification workflow is connected.

## Features
- Dashboard for swimming competitions and results.
- Filters for course (25 m / 50 m), stroke and distance.
- Athlete performance history and ranking views.
- Explicit result provenance fields: source, source URL, event date, venue, course and verification status.
- Responsive interface for desktop and mobile.

## Stack
- Next.js App Router
- TypeScript
- Tailwind CSS
- Recharts

## Run locally
Requires Node.js 20.9+.

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Project structure
```
src/
  app/
    globals.css
    layout.tsx
    page.tsx
  components/
    dashboard.tsx
  lib/
    data.ts
```

## Data integrity
The demo dataset is illustrative only. For production imports:
1. Use official/publicly permitted FIN, World Aquatics or competition-provider sources.
2. Store the source and source URL for every imported result.
3. Preserve the original time, course, event date, venue and event identity.
4. Validate athlete/event identity and detect duplicates before publishing.
5. Keep unverified imports out of official rankings.

## Roadmap
- [ ] Official-source import adapters
- [ ] CSV/PDF ingestion with review queue
- [ ] Athlete profiles and verified performance history
- [ ] Top 10 / Top 100 / all-time rankings
- [ ] Start lists and finals
- [ ] Admin verification workflow
- [ ] Exportable social graphics
