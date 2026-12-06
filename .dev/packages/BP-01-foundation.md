# BP-01: Foundation

## Goal
A Next.js project deployed on Vercel with Tailwind, Supabase connection, environment configuration and test tooling, so every later package has a working base.

## Depends On
- None

## Involvement Mode
autopilot

## Deliverables
- [x] `package.json` — dependencies and scripts
- [x] `src/app/layout.tsx` — root layout with fonts and metadata
- [x] `src/lib/env.ts` — typed environment variable access
- [x] `src/lib/supabase/client.ts` — browser and server Supabase clients
- [x] `vitest.config.ts` — unit test configuration
- [x] `playwright.config.ts` — end-to-end test configuration
- [x] `.env.example` — every required variable, documented
- [x] `.github/workflows/ci.yml` — lint, typecheck, test and build on push

## Tasks
1. [x] Set up the branch and confirm dependencies are complete
2. [x] Create `package.json`: dependencies and scripts
3. [x] Create `src/app/layout.tsx`: root layout with fonts and metadata
4. [x] Create `src/lib/env.ts`: typed environment variable access
5. [x] Create `src/lib/supabase/client.ts`: browser and server Supabase clients
6. [x] Create `vitest.config.ts`: unit test configuration
7. [x] Create `playwright.config.ts`: end-to-end test configuration
8. [x] Create `.env.example`: every required variable, documented
9. [x] Create `.github/workflows/ci.yml`: lint, typecheck, test and build on push
10. [x] Run tests and confirm every acceptance criterion

## Acceptance Criteria
- [x] `npm run build` completes with no errors
- [x] `npm run test` runs and passes at least one unit test
- [x] The app starts with no environment variables set and shows the home page in demo mode
- [ ] CI runs lint, typecheck, tests and build (workflow written; not yet run because the repository is not on GitHub)

## Out of Scope
- Any product feature
- Production domain setup

## Status
- **State:** review
- **Progress:** 10/10 tasks
- **Branch:** bp-01-foundation
- **Started:** 2026-11-21
- **Completed:** —

## Notes
- `src/lib/supabase/server.ts` was added beside the browser client.
- `package.json` and `src/app/layout.tsx` already existed from the demo build.
- Vercel deployment is not done: it needs the repository on GitHub or a Vercel login.
