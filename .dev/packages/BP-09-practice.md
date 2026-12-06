# BP-09: Practice Workspace

## Goal
The practice stage with a paged viewer for the fictional sample document and the scoring criteria shown up front.

## Depends On
- BP-08 Guided Lesson Flow

## Involvement Mode
guided

## Deliverables
- [x] `src/app/learn/[course]/[lesson]/practice/page.tsx` — practice stage
- [x] `src/components/lesson/DocumentViewer.tsx` — paged viewer for sample documents
- [x] `src/components/lesson/Rubric.tsx` — criteria shown before the attempt
- [x] `src/lib/attempts.ts` — stores attempts and pass state
- [x] `supabase/migrations/0003_attempts.sql` — attempts table with RLS
- [x] `tests/e2e/practice.spec.ts` — viewer and attempt storage

## Tasks
1. [x] Set up the branch and confirm dependencies are complete
2. [x] Create `src/app/learn/[course]/[lesson]/practice/page.tsx`: practice stage
3. [x] Create `src/components/lesson/DocumentViewer.tsx`: paged viewer for sample documents
4. [x] Create `src/components/lesson/Rubric.tsx`: criteria shown before the attempt
5. [x] Create `src/lib/attempts.ts`: stores attempts and pass state
6. [x] Create `supabase/migrations/0003_attempts.sql`: attempts table with RLS
7. [x] Create `tests/e2e/practice.spec.ts`: viewer and attempt storage
8. [x] Run tests and confirm every acceptance criterion

## Acceptance Criteria
- [x] The sample document can be paged through and is labelled fictional
- [x] Criteria are visible before the learner writes anything
- [x] Each attempt is stored with its result
- [x] The takeaway stage unlocks only after a passed attempt

## Out of Scope
- AI scoring
- Learner document uploads

## Status
- **State:** review
- **Progress:** 8/8 tasks
- **Branch:** bp-09-practice
- **Started:** 2026-11-22
- **Completed:** 2026-11-22

## Notes
- Finished 2026-11-22. Each practice attempt is scored on the server and, for a signed-in learner, stored with its result. A pass completes the lesson, adds the tool to the toolkit and unlocks the takeaway, in one database transaction (`record_attempt`).
- Learners cannot write progress themselves: `lesson_progress` and `toolkit` are read-only to them, and `record_attempt` can be called only by the server. This is tested in `tests/db/rls.test.ts`.
- Attempt text is stored (up to 4,000 characters). The practice panel tells learners never to enter real customer or member information. Mention attempt storage in the privacy policy.
- Tests: `tests/e2e/practice.spec.ts` (viewer, criteria, length limit) and `tests/account/practice.spec.ts` (stored attempts, unlock, hub update).
- Scoring is still the keyword check here; the AI coach is BP-10.
- Changed `0001_accounts.sql` policies before it had been applied anywhere.
