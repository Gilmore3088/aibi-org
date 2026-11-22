# BP-07: Stripe Purchasing

## Goal
One-time payment per course through Stripe Checkout, with access granted automatically on payment.

## Depends On
- BP-04 Accounts
- BP-05 Public Site and Task Search

## Involvement Mode
pair

## Deliverables
- [ ] `src/app/api/checkout/route.ts` — creates a Checkout session for a course
- [ ] `src/app/api/stripe/webhook/route.ts` — verifies the event and grants access
- [ ] `src/lib/stripe.ts` — Stripe client and price lookup
- [ ] `src/lib/entitlements.ts` — checks whether a learner owns a course
- [ ] `src/lib/email/receipt.tsx` — receipt email
- [ ] `tests/e2e/purchase.spec.ts` — purchase in Stripe test mode

## Tasks
1. [ ] Set up the branch and confirm dependencies are complete
2. [ ] Create `src/app/api/checkout/route.ts`: creates a Checkout session for a course
3. [ ] Create `src/app/api/stripe/webhook/route.ts`: verifies the event and grants access
4. [ ] Create `src/lib/stripe.ts`: Stripe client and price lookup
5. [ ] Create `src/lib/entitlements.ts`: checks whether a learner owns a course
6. [ ] Create `src/lib/email/receipt.tsx`: receipt email
7. [ ] Create `tests/e2e/purchase.spec.ts`: purchase in Stripe test mode
8. [ ] Run tests and confirm every acceptance criterion

## Acceptance Criteria
- [ ] A test-mode purchase grants access to the course within seconds
- [ ] A replayed webhook does not grant access twice
- [ ] A learner without access cannot open paid lessons
- [ ] A receipt email is sent after payment

## Out of Scope
- Subscriptions
- Team purchases
- Refund handling beyond Stripe's dashboard

## Status
- **State:** not_started
- **Progress:** 0/8 tasks
- **Branch:** —
- **Started:** —
- **Completed:** —
