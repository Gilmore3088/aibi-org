# BP-15: Phone and Accessibility Pass

## Goal
Every screen works on a phone and meets WCAG 2.1 AA, including the lesson flow with the coach.

## Depends On
- BP-05 Public Site and Task Search
- BP-06 Playbook Lead Capture
- BP-07 Stripe Purchasing
- BP-08 Guided Lesson Flow
- BP-09 Practice Workspace
- BP-10 AI Coach
- BP-11 Toolkit and Value Receipt
- BP-12 Learner Hub and Certificate

## Involvement Mode
narrator

## Deliverables
- [ ] `src/components/lesson/MobileLesson.tsx` — phone lesson layout with coach sheet
- [ ] `src/app/globals.css` — breakpoint adjustments
- [ ] `tests/e2e/mobile.spec.ts` — core flow at phone width
- [ ] `tests/e2e/a11y.spec.ts` — automated accessibility checks on every route
- [ ] `docs/accessibility.md` — results and known limits

## Tasks
1. [ ] Set up the branch and confirm dependencies are complete
2. [ ] Create `src/components/lesson/MobileLesson.tsx`: phone lesson layout with coach sheet
3. [ ] Create `src/app/globals.css`: breakpoint adjustments
4. [ ] Create `tests/e2e/mobile.spec.ts`: core flow at phone width
5. [ ] Create `tests/e2e/a11y.spec.ts`: automated accessibility checks on every route
6. [ ] Create `docs/accessibility.md`: results and known limits
7. [ ] Run tests and confirm every acceptance criterion

## Acceptance Criteria
- [ ] The full purchase and lesson flow can be completed at 390px width
- [ ] Automated checks report no serious or critical issues
- [ ] Every control can be used by keyboard alone
- [ ] Video has captions and a transcript

## Out of Scope
- Native apps

## Status
- **State:** not_started
- **Progress:** 0/7 tasks
- **Branch:** —
- **Started:** —
- **Completed:** —
