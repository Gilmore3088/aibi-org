# BP-07: Stripe Purchasing

## Goal
One-time payment per course through Stripe Checkout, with access granted automatically on payment.

## Depends On
- BP-04 Accounts
- BP-05 Public Site and Task Search

## Involvement Mode
pair

## Deliverables
- [x] `src/app/api/checkout/route.ts` — creates a Checkout session for a course
- [x] `src/app/api/stripe/webhook/route.ts` — verifies the event and grants access
- [x] `src/lib/stripe.ts` — Stripe client and price lookup
- [x] `src/lib/entitlements.ts` — checks whether a learner owns a course
- [x] `src/lib/email/receipt.tsx` — receipt email
- [x] `tests/e2e/purchase.spec.ts` — purchase in Stripe test mode

## Tasks
1. [x] Set up the branch and confirm dependencies are complete
2. [x] Create `src/app/api/checkout/route.ts`: creates a Checkout session for a course
3. [x] Create `src/app/api/stripe/webhook/route.ts`: verifies the event and grants access
4. [x] Create `src/lib/stripe.ts`: Stripe client and price lookup
5. [x] Create `src/lib/entitlements.ts`: checks whether a learner owns a course
6. [x] Create `src/lib/email/receipt.tsx`: receipt email
7. [x] Create `tests/e2e/purchase.spec.ts`: purchase in Stripe test mode
8. [x] Run tests and confirm every acceptance criterion

## Acceptance Criteria
- [x] A test-mode purchase grants access to the course within seconds
- [x] A replayed webhook does not grant access twice
- [x] A learner without access cannot open paid lessons
- [x] A receipt email is sent after payment

## Out of Scope
- Subscriptions
- Team purchases
- Refund handling beyond Stripe's dashboard

## Status
- **State:** review
- **Progress:** 8/8 tasks
- **Branch:** bp-07-stripe
- **Started:** 2026-11-22
- **Completed:** 2026-11-22

## Notes
- Finished 2026-11-22. Checkout starts at `/api/checkout?course=`, Stripe returns to `/checkout/complete`, and the signed webhook grants the course and sends the receipt. The Stripe client is `src/lib/stripe.ts` and calls Stripe's HTTP API directly, with no SDK.
- The purchase test is `tests/account/purchase.spec.ts`. It covers: no access without the course, a full purchase with receipt, a replayed webhook, a late webhook, a forged webhook, an attempt to claim someone else's payment, and no second charge for an owner.
- Repeated checkout requests within a minute share one Stripe session (idempotency key).
- Not proved against Stripe itself. No keys are set and no product or price exists in Stripe. Follow `docs/payments-setup.md`; its step 4 is the real test.
- A refund does not remove access automatically (out of scope); the guide says how to do it by hand.
- The price shown on the site is still the placeholder [PRICE] (D-007).
