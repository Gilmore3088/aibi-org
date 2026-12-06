# BP-04: Accounts

## Goal
Sign-up and sign-in by emailed link, with database tables and row-level security so each learner sees only their own data.

## Depends On
- BP-01 Foundation

## Involvement Mode
pair

## Deliverables
- [x] `supabase/migrations/0001_accounts.sql` — profiles, enrollments, progress, toolkit, receipts tables with RLS
- [x] `src/app/join/page.tsx` — account creation form
- [x] `src/app/auth/callback/route.ts` — sign-in link handler
- [x] `src/lib/auth.ts` — session helpers and route guards
- [x] `src/middleware.ts` — protects signed-in routes
- [x] `src/app/welcome/page.tsx` — two-question setup
- [x] `tests/e2e/auth.spec.ts` — sign-up and sign-in flow

## Tasks
1. [x] Set up the branch and confirm dependencies are complete
2. [x] Create `supabase/migrations/0001_accounts.sql`: profiles, enrollments, progress, toolkit, receipts tables with RLS
3. [x] Create `src/app/join/page.tsx`: account creation form
4. [x] Create `src/app/auth/callback/route.ts`: sign-in link handler
5. [x] Create `src/lib/auth.ts`: session helpers and route guards
6. [x] Create `src/middleware.ts`: protects signed-in routes
7. [x] Create `src/app/welcome/page.tsx`: two-question setup
8. [x] Create `tests/e2e/auth.spec.ts`: sign-up and sign-in flow
9. [x] Run tests and confirm every acceptance criterion

## Acceptance Criteria
- [x] A new learner can sign up and sign in with an emailed link
- [x] One learner cannot read another learner's rows, verified by a test
- [x] Signed-in routes redirect signed-out visitors to sign-in
- [x] Setup answers are saved to the learner's profile

## Out of Scope
- Password sign-in
- Single sign-on

## Status
- **State:** review
- **Progress:** 9/9 tasks
- **Branch:** bp-04-accounts
- **Started:** 2026-11-22
- **Completed:** 2026-11-22

## Notes
- Finished 2026-11-22. Accounts are built and switch on when the Supabase settings are present; with none set the site keeps running with the sample learner.
- The request guard is `src/proxy.ts` (this version of Next.js renamed middleware to proxy). The sign-in test is `tests/account/auth.spec.ts`, run with `npm run test:account`. Added `/sign-in`, `src/lib/learner.ts` (loads a learner) and `src/app/actions/account.ts`.
- Privacy between learners is proved twice: `tests/db/rls.test.ts` (database rules) and the account browser test.
- Not proved: the hosted Supabase service itself. No project exists (D-010, D-012). Follow `docs/accounts-setup.md` to connect one.
