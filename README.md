# SportStatistics

Swimming results, athlete rankings and competition tracking.

> **MVP status:** the UI still contains clearly labelled demo data. The PostgreSQL schema and read-only results API are now in place. Imported results default to **PENDING** and are excluded from public rankings until verified.

## Features
- Dashboard with filters for course (25 m / 50 m), stroke and distance.
- PostgreSQL data model for athletes, competitions, events, sources, import batches and results.
- Result provenance: source, source URL, race date, venue and verification status.
- Read-only results API; verified results are returned by default.
- Zod validation helpers and a CSV import template.
- Responsive Next.js interface.

## Stack
- Next.js App Router, React and TypeScript
- Tailwind CSS
- PostgreSQL + Prisma ORM
- Zod validation

## Run locally
Requires Node.js 20.9+ and a PostgreSQL database.

```bash
npm install
cp .env.example .env
# Edit .env and set DATABASE_URL to your PostgreSQL connection string.
npm run db:generate
npm run db:migrate
npm run dev
```

Open http://localhost:3000.

## Results API
`GET /api/results` returns verified results by default.

Optional query parameters:
- `course=SC_25` or `course=LC_50`
- `stroke=FREESTYLE|BACKSTROKE|BREASTSTROKE|BUTTERFLY|MEDLEY`
- `distance=50` (positive integer)
- `status=VERIFIED|PENDING|REJECTED|ALL`
- `limit=1..100`

Example:
```
GET /api/results?course=SC_25&stroke=FREESTYLE&distance=50
```

## Data integrity and imports
- The schema records the source for every result and supports source URLs and source record IDs.
- New results default to `PENDING`; only an authorized review process should change a result to `VERIFIED`.
- Do not publish unverified imports in official rankings.
- Keep short-course (25 m) and long-course (50 m) results separate.
- Validate athlete identity, event, date, round and source before inserting.
- Use only official or otherwise authorized data sources; respect provider terms and rate limits.

The CSV template is at `prisma/import-template.csv`. Validation helpers are in `src/lib/result-validation.ts`. This commit does not yet include a public CSV upload endpoint or an automatic scraper.

## Project structure
```
prisma/
  schema.prisma
  import-template.csv
src/
  app/api/results/route.ts
  app/globals.css
  app/layout.tsx
  app/page.tsx
  components/dashboard.tsx
  lib/data.ts
  lib/prisma.ts
  lib/result-validation.ts
```

## Roadmap
- [x] PostgreSQL schema and Prisma client
- [x] Read-only results API (verified by default)
- [x] CSV template and row validation helper
- [ ] Secure admin authentication and verification workflow
- [ ] Controlled CSV import with duplicate review
- [ ] Athlete profiles and verified performance history
- [ ] Top 10 / Top 100 / all-time rankings
- [ ] Start lists and finals
- [ ] Exportable social graphics
