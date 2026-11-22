# BP-19: Cohort Leadership Course

## Goal
Scheduled cohorts with live-session support for the high-priced tier. Post-MVP.

## Depends On
- BP-18 Team Seats and Manager View

## Involvement Mode
guided

## Deliverables
- [ ] `supabase/migrations/0011_cohorts.sql` — cohorts and sessions
- [ ] `src/app/cohorts/[id]/page.tsx` — cohort home with schedule
- [ ] `src/lib/cohorts.ts` — enrollment and scheduling
- [ ] `src/lib/email/cohort.tsx` — reminders
- [ ] `src/app/cohorts/[id]/capstone/page.tsx` — capstone submission
- [ ] `src/content/courses.ts` — leadership course definition
- [ ] `tests/e2e/cohort.spec.ts` — enroll and attend

## Tasks
1. [ ] Set up the branch and confirm dependencies are complete
2. [ ] Create `supabase/migrations/0011_cohorts.sql`: cohorts and sessions
3. [ ] Create `src/app/cohorts/[id]/page.tsx`: cohort home with schedule
4. [ ] Create `src/lib/cohorts.ts`: enrollment and scheduling
5. [ ] Create `src/lib/email/cohort.tsx`: reminders
6. [ ] Create `src/app/cohorts/[id]/capstone/page.tsx`: capstone submission
7. [ ] Create `src/content/courses.ts`: leadership course definition
8. [ ] Create `tests/e2e/cohort.spec.ts`: enroll and attend
9. [ ] Run tests and confirm every acceptance criterion

## Acceptance Criteria
- [ ] A learner can enroll in a dated cohort and see its schedule
- [ ] Reminders are sent before each live session
- [ ] A capstone can be submitted and reviewed

## Out of Scope
- Built-in video conferencing

## Status
- **State:** not_started
- **Progress:** 0/9 tasks
- **Branch:** —
- **Started:** —
- **Completed:** —
