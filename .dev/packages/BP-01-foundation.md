# BP-01: Foundation

## Goal
A Next.js project deployed on Vercel with Tailwind, Supabase connection, environment configuration and test tooling, so every later package has a working base.

## Depends On
- None

## Involvement Mode
autopilot

## Deliverables
- [ ] `package.json` — dependencies and scripts
- [ ] `src/app/layout.tsx` — root layout with fonts and metadata
- [ ] `src/lib/env.ts` — typed environment variable access
- [ ] `src/lib/supabase/client.ts` — browser and server Supabase clients
- [ ] `vitest.config.ts` — unit test configuration
- [ ] `playwright.config.ts` — end-to-end test configuration
- [ ] `.env.example` — every required variable, documented
- [ ] `.github/workflows/ci.yml` — lint, typecheck, test and build on push

## Tasks
1. [ ] Set up the branch and confirm dependencies are complete
2. [ ] Create `package.json`: dependencies and scripts
3. [ ] Create `src/app/layout.tsx`: root layout with fonts and metadata
4. [ ] Create `src/lib/env.ts`: typed environment variable access
5. [ ] Create `src/lib/supabase/client.ts`: browser and server Supabase clients
6. [ ] Create `vitest.config.ts`: unit test configuration
7. [ ] Create `playwright.config.ts`: end-to-end test configuration
8. [ ] Create `.env.example`: every required variable, documented
9. [ ] Create `.github/workflows/ci.yml`: lint, typecheck, test and build on push
10. [ ] Run tests and confirm every acceptance criterion

## Acceptance Criteria
- [ ] `npm run build` completes with no errors
- [ ] `npm run test` runs and passes at least one unit test
- [ ] The app starts with no environment variables set and shows the home page in demo mode
- [ ] CI runs lint, typecheck, tests and build

## Out of Scope
- Any product feature
- Production domain setup

## Status
- **State:** not_started
- **Progress:** 0/10 tasks
- **Branch:** —
- **Started:** —
- **Completed:** —
