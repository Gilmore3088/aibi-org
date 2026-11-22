# BP-17: Role Course Library

## Goal
Additional role-specific courses and catalog filtering by role. Post-MVP.

## Depends On
- BP-16 Integration Test

## Involvement Mode
narrator

## Deliverables
- [ ] `src/content/courses.ts` — role course definitions
- [ ] `src/content/lessons/` — role lessons
- [ ] `src/app/courses/page.tsx` — catalog with filters
- [ ] `src/lib/recommend.ts` — next-course recommendation
- [ ] `public/samples/` — role sample documents
- [ ] `tests/e2e/catalog.spec.ts` — filtering

## Tasks
1. [ ] Set up the branch and confirm dependencies are complete
2. [ ] Create `src/content/courses.ts`: role course definitions
3. [ ] Create `src/content/lessons/`: role lessons
4. [ ] Create `src/app/courses/page.tsx`: catalog with filters
5. [ ] Create `src/lib/recommend.ts`: next-course recommendation
6. [ ] Create `public/samples/`: role sample documents
7. [ ] Create `tests/e2e/catalog.spec.ts`: filtering
8. [ ] Run tests and confirm every acceptance criterion

## Acceptance Criteria
- [ ] At least one role course passes the content check
- [ ] The catalog filters by role
- [ ] A finished learner is recommended a relevant next course

## Out of Scope
- Team features

## Status
- **State:** not_started
- **Progress:** 0/8 tasks
- **Branch:** —
- **Started:** —
- **Completed:** —
