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
- [x] `src/components/lesson/MobileLesson.tsx` — phone lesson layout with coach sheet
- [x] `src/app/globals.css` — breakpoint adjustments
- [x] `tests/e2e/mobile.spec.ts` — core flow at phone width
- [x] `tests/e2e/a11y.spec.ts` — automated accessibility checks on every route
- [x] `docs/accessibility.md` — results and known limits

## Tasks
1. [x] Set up the branch and confirm dependencies are complete
2. [x] Create `src/components/lesson/MobileLesson.tsx`: phone lesson layout with coach sheet
3. [x] Create `src/app/globals.css`: breakpoint adjustments
4. [x] Create `tests/e2e/mobile.spec.ts`: core flow at phone width
5. [x] Create `tests/e2e/a11y.spec.ts`: automated accessibility checks on every route
6. [x] Create `docs/accessibility.md`: results and known limits
7. [x] Run tests and confirm every acceptance criterion

## Acceptance Criteria
- [x] The full purchase and lesson flow can be completed at 390px width
- [x] Automated checks report no serious or critical issues
- [x] Every control can be used by keyboard alone
- [ ] Video has captions and a transcript (BLOCKED: no video recorded; lessons show full text meanwhile)

## Out of Scope
- Native apps

## Status
- **State:** review
- **Progress:** 7/7 tasks
- **Branch:** bp-15-phone-a11y
- **Started:** 2026-11-22
- **Completed:** 2026-11-22

## Notes
- Finished 2026-11-22. On phones the practice coach is now a sheet opened from a bottom bar (`src/components/lesson/MobileLesson.tsx`). Automated accessibility scans pass on 21 routes at desktop and phone width, plus the coach and form-error states.
- Tests: `tests/e2e/a11y.spec.ts`, `tests/e2e/mobile.spec.ts`, `tests/account/mobile.spec.ts` (sign-up, payment, lesson and takeaway at 390px against stand-in services).
- Fixed along the way: the search field and coach text box were under 44px.
- Breakpoint changes were made with utility classes in components; `globals.css` needed none.
- NOT done, and listed in `docs/accessibility.md`: a screen reader pass by a person, testing on real phones, zoom and text-spacing checks. "Video has captions and a transcript" cannot be met until videos exist; lessons show their full text meanwhile.
