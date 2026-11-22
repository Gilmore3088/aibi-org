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
- [ ] `tests/e2e/journey.spec.ts` — visit, sign up, buy, complete a lesson, earn a tool
- [ ] `tests/e2e/certificate.spec.ts` — complete a course and verify the certificate
- [ ] `tests/e2e/playbooks.spec.ts` — lead capture and delivery
- [ ] `docs/launch-checklist.md` — keys, domain, prices and legal pages to confirm
- [ ] `docs/runbook.md` — what to check when something fails

## Tasks
1. [ ] Set up the branch and confirm dependencies are complete
2. [ ] Create `tests/e2e/journey.spec.ts`: visit, sign up, buy, complete a lesson, earn a tool
3. [ ] Create `tests/e2e/certificate.spec.ts`: complete a course and verify the certificate
4. [ ] Create `tests/e2e/playbooks.spec.ts`: lead capture and delivery
5. [ ] Create `docs/launch-checklist.md`: keys, domain, prices and legal pages to confirm
6. [ ] Create `docs/runbook.md`: what to check when something fails
7. [ ] Run tests and confirm every acceptance criterion

## Acceptance Criteria
- [ ] The full journey test passes in CI
- [ ] Every item on the launch checklist is confirmed or assigned
- [ ] No environment variable is missing in production
- [ ] Stripe is in live mode with the real price

## Out of Scope
- Load testing

## Status
- **State:** not_started
- **Progress:** 0/7 tasks
- **Branch:** —
- **Started:** —
- **Completed:** —
