# Connecting payments (Stripe)

Until these steps are done, "Buy" on a paid course explains that payments are not connected. Accounts (`docs/accounts-setup.md`) must be connected first: a purchase is granted to a signed-in learner.

## 1. Create the product and price

In Stripe, in **test mode** first: Products, add product "AI Foundations for Bankers", one-time price. Copy the price ID (starts `price_`).

## 2. Set the environment variables

| Variable | Value |
|---|---|
| `STRIPE_SECRET_KEY` | Developers, API keys, secret key (`sk_test_...` until launch) |
| `STRIPE_PRICE_FOUNDATIONS` | The price ID from step 1 |
| `STRIPE_WEBHOOK_SECRET` | From step 3 |

Also set the displayed price: in `src/content/courses.ts`, replace `[PRICE]` on the course with the same amount, for example `$199`. Stripe charges whatever the Stripe price says; the site only displays this text, so keep them the same.

## 3. Add the webhook

Developers, Webhooks, add endpoint:

- **URL:** `https://[DOMAIN]/api/stripe/webhook`
- **Events:** `checkout.session.completed` and `checkout.session.async_payment_succeeded`

Copy the signing secret (`whsec_...`) into `STRIPE_WEBHOOK_SECRET` and redeploy.

For local work: `stripe listen --forward-to localhost:3000/api/stripe/webhook` prints a signing secret to use in `.env.local`.

## 4. Check in test mode

1. Sign up, choose the paid course, and pay with Stripe's test card `4242 4242 4242 4242`, any future date, any CVC.
2. You land on "AI Foundations for Bankers is yours." and lesson 2 opens.
3. A receipt email arrives (needs Resend connected).
4. In Stripe, Developers, Webhooks, the event shows a 200 response. Use "Resend" on it: the response is still 200 and no second receipt arrives.
5. In Supabase, `enrollments` has exactly one row for you.

## 5. Go live

Repeat steps 1 to 3 in live mode and replace the three variables with live values.

## How it behaves

- Access is granted by the webhook. If the webhook is slow, the return page asks Stripe directly, so the learner is not left waiting.
- The same payment can be reported any number of times; the course is granted once and one receipt is sent.
- A webhook without a valid signature, or older than five minutes, is refused.
- Refunds are made in the Stripe dashboard. A refund does not remove access automatically; delete the learner's row in `enrollments` if access should end.
- Promotion codes created in Stripe can be entered at checkout.

## What has and has not been tested

Tested automatically against a stand-in for Stripe (`tests/account/purchase.spec.ts`, `src/lib/stripe.test.ts`): everything under "How it behaves" except refunds. Not tested: Stripe itself. Step 4 above is the real test and must be run before launch.
