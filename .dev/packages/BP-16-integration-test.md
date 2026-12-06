# BP-16: Integration Test

## Goal
End-to-end checks from first visit through purchase, a full lesson and the certificate, run against a production-like environment.

## Depends On
- BP-01 Foundation
- BP-02 Design System
- BP-03 Content Model
- BP-04 Accounts
- BP-05 Public Site and Task Search
- BP-06 Playbook Lead Capture
- BP-07 Stripe Purchasing
- BP-08 Guided Lesson Flow
- BP-09 Practice Workspace
- BP-10 AI Coach
- BP-11 Toolkit and Value Receipt
- BP-12 Learner Hub and Certificate
- BP-13 Regulatory Register
- BP-14 Launch Content
- BP-15 Phone and Accessibility Pass

## Involvement Mode
narrator

## Deliverables
- [x] `tests/e2e/journey.spec.ts` — visit, sign up, buy, complete a lesson, earn a tool
- [x] `tests/e2e/certificate.spec.ts` — complete a course and verify the certificate
- [x] `tests/e2e/playbooks.spec.ts` — lead capture and delivery
- [x] `docs/launch-checklist.md` — keys, domain, prices and legal pages to confirm
- [x] `docs/runbook.md` — what to check when something fails

## Tasks
1. [x] Set up the branch and confirm dependencies are complete
2. [x] Create `tests/e2e/journey.spec.ts`: visit, sign up, buy, complete a lesson, earn a tool
3. [x] Create `tests/e2e/certificate.spec.ts`: complete a course and verify the certificate
4. [x] Create `tests/e2e/playbooks.spec.ts`: lead capture and delivery
5. [x] Create `docs/launch-checklist.md`: keys, domain, prices and legal pages to confirm
6. [x] Create `docs/runbook.md`: what to check when something fails
7. [ ] Run tests and confirm every acceptance criterion

## Acceptance Criteria
- [ ] The full journey test passes in CI (passes locally; BLOCKED: no GitHub repository, so CI has never run)
- [x] Every item on the launch checklist is confirmed or assigned
- [ ] No environment variable is missing in production (BLOCKED: no deployment; `npm run check:launch` reports 10 of 14 not ready)
- [ ] Stripe is in live mode with the real price (BLOCKED: owner decision and keys)

## Out of Scope
- Load testing

## Status
- **State:** in_progress
- **Progress:** 6/7 tasks
- **Branch:** bp-16-integration-test
- **Started:** 2026-11-22
- **Completed:** —

## Notes
- 2026-11-22: The tests and documents are written and pass locally. The package cannot close until the owner does the launch checklist.
- `tests/account/journey.spec.ts` holds both the full journey (visit, sign up, buy, lesson, tool, return another day) and a whole course completed through the screens with its certificate verified by a visitor. Lead capture is `tests/account/playbooks.spec.ts`. They run against stand-ins, not a production-like environment with real services.
- Found by the journey test and fixed: form fields on pages kept in memory shared ids with the page on screen, which garbled field labels for assistive technology. Every field now has a unique id, and `tests/e2e/a11y.spec.ts` covers it.
- `npm run check:launch` reports which production settings are missing. `docs/launch-checklist.md` assigns every remaining item; all of them are the owner's.
- `docs/runbook.md` covers the failures most likely in the first weeks.
