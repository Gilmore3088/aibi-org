# BP-09: Practice Workspace

## Goal
The practice stage with a paged viewer for the fictional sample document and the scoring criteria shown up front.

## Depends On
- BP-08 Guided Lesson Flow

## Involvement Mode
guided

## Deliverables
- [ ] `src/app/learn/[course]/[lesson]/practice/page.tsx` — practice stage
- [ ] `src/components/lesson/DocumentViewer.tsx` — paged viewer for sample documents
- [ ] `src/components/lesson/Rubric.tsx` — criteria shown before the attempt
- [ ] `src/lib/attempts.ts` — stores attempts and pass state
- [ ] `supabase/migrations/0003_attempts.sql` — attempts table with RLS
- [ ] `tests/e2e/practice.spec.ts` — viewer and attempt storage

## Tasks
1. [ ] Set up the branch and confirm dependencies are complete
2. [ ] Create `src/app/learn/[course]/[lesson]/practice/page.tsx`: practice stage
3. [ ] Create `src/components/lesson/DocumentViewer.tsx`: paged viewer for sample documents
4. [ ] Create `src/components/lesson/Rubric.tsx`: criteria shown before the attempt
5. [ ] Create `src/lib/attempts.ts`: stores attempts and pass state
6. [ ] Create `supabase/migrations/0003_attempts.sql`: attempts table with RLS
7. [ ] Create `tests/e2e/practice.spec.ts`: viewer and attempt storage
8. [ ] Run tests and confirm every acceptance criterion

## Acceptance Criteria
- [ ] The sample document can be paged through and is labelled fictional
- [ ] Criteria are visible before the learner writes anything
- [ ] Each attempt is stored with its result
- [ ] The takeaway stage unlocks only after a passed attempt

## Out of Scope
- AI scoring
- Learner document uploads

## Status
- **State:** not_started
- **Progress:** 0/8 tasks
- **Branch:** —
- **Started:** —
- **Completed:** —
