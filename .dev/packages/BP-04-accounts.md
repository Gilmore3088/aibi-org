# BP-04: Accounts

## Goal
Sign-up and sign-in by emailed link, with database tables and row-level security so each learner sees only their own data.

## Depends On
- BP-01 Foundation

## Involvement Mode
pair

## Deliverables
- [ ] `supabase/migrations/0001_accounts.sql` — profiles, enrollments, progress, toolkit, receipts tables with RLS
- [ ] `src/app/join/page.tsx` — account creation form
- [ ] `src/app/auth/callback/route.ts` — sign-in link handler
- [ ] `src/lib/auth.ts` — session helpers and route guards
- [ ] `src/middleware.ts` — protects signed-in routes
- [ ] `src/app/welcome/page.tsx` — two-question setup
- [ ] `tests/e2e/auth.spec.ts` — sign-up and sign-in flow

## Tasks
1. [ ] Set up the branch and confirm dependencies are complete
2. [ ] Create `supabase/migrations/0001_accounts.sql`: profiles, enrollments, progress, toolkit, receipts tables with RLS
3. [ ] Create `src/app/join/page.tsx`: account creation form
4. [ ] Create `src/app/auth/callback/route.ts`: sign-in link handler
5. [ ] Create `src/lib/auth.ts`: session helpers and route guards
6. [ ] Create `src/middleware.ts`: protects signed-in routes
7. [ ] Create `src/app/welcome/page.tsx`: two-question setup
8. [ ] Create `tests/e2e/auth.spec.ts`: sign-up and sign-in flow
9. [ ] Run tests and confirm every acceptance criterion

## Acceptance Criteria
- [ ] A new learner can sign up and sign in with an emailed link
- [ ] One learner cannot read another learner's rows, verified by a test
- [ ] Signed-in routes redirect signed-out visitors to sign-in
- [ ] Setup answers are saved to the learner's profile

## Out of Scope
- Password sign-in
- Single sign-on

## Status
- **State:** not_started
- **Progress:** 0/9 tasks
- **Branch:** —
- **Started:** —
- **Completed:** —
