# Launch checklist

Everything between the current build and taking a real customer's money. Each item has an owner. "James" means only the account owner can do it: it needs a login, a key, a recording, a judgement or a lawyer.

Run `npm run check:launch` at any time to see which settings are still missing.

## State on 2026-11-22

The product is built and tested end to end against stand-ins for every outside service. No outside service except the database has been connected, no video is recorded, and no content has been reviewed by a person. It is not ready to sell.

## 1. Put the code on GitHub and deploy it (James, 15 minutes)

- [x] Create a private GitHub repository named `aibi-learning-hub` and push the code to it. (Done 2026-11-22: Gilmore3088/aibi-learning-hub, pull request #1.)
- [ ] Confirm the CI run is green. It has never run. It runs the unit and database tests, the three content checks, and both browser suites.
- [x] Import the repository into Vercel. With no environment variables it deploys as the demo. (Done 2026-11-22: the preview of pull request #1 built successfully.)
- [ ] Merge pull request #1. It brings every package onto `main`, and Vercel's production deployment follows `main`. Until then the production address has only the project plan, not the app.

## 2. Connect accounts (James, 20 minutes) — `docs/accounts-setup.md`

The Supabase project `aibi-learning-hub` exists with all tables applied and its access rules confirmed.

- [ ] Copy the project URL, publishable key and secret key into Vercel.
- [ ] Set the site URL and redirect URLs in Supabase.
- [ ] Set the two email templates to the one-time-token link.
- [ ] Point Supabase's email at Resend (SMTP).
- [ ] Sign up with your own email and reach the hub. This is the first real test of sign-in.

## 3. Connect email and the mailing list (James, 15 minutes)

- [ ] Verify your sending domain in Resend; set `RESEND_API_KEY` and `EMAIL_FROM`.
- [ ] Set `MAILERLITE_API_KEY`. The group ID is already in `.env.example`.
- [ ] Request the playbooks with your own email: one email arrives with three links, and you appear in the MailerLite group "Learning Hub · Playbook Leads".
- [ ] Decide what to do with the nine older AiBI automations still active in MailerLite, then fill in [LINK] and [PRICE] in the draft follow-up sequence and switch it on (`docs/email-sequence.md`).

## 4. Connect payments (James, 30 minutes) — `docs/payments-setup.md`

- [ ] Decide the price (D-007). Set it in Stripe and replace `[PRICE]` in `src/content/courses.ts`.
- [ ] Test-mode keys, price ID and webhook; buy the course with the test card; confirm access, the receipt and that a resent webhook changes nothing.
- [ ] Switch to live keys only after everything below is done.

## 5. Connect the AI coach (James, 10 minutes; then a judgement call) — `docs/coach-setup.md`

- [ ] Set `AI_GATEWAY_API_KEY`.
- [ ] Run `npx tsx --env-file=.env.local scripts/eval-coach.ts`. Read every line. This is the first time a real model scores these rubrics; expect to sharpen some hints.
- [ ] Try to talk the coach into passing a bad attempt on two or three lessons.

## 6. Review and record the lessons (James, the largest item) — `docs/content-review.md`

- [ ] Review all ten distinct lessons and their tools. They are AI drafts.
- [ ] Have someone with compliance experience read the acceptable-use policy template and the two lessons that cite regulatory sources.
- [ ] Record ten videos, upload to Mux, enter playback IDs and transcripts. Set the Mux signing key.
- [ ] `npm run check:content -- --launch` passes.

## 7. Legal and trust (James, with a lawyer)

- [ ] Terms, privacy policy and refund policy: drafts are in `docs/legal/`. They are not published on the site and must be reviewed by a lawyer. The privacy policy must say that practice attempts are stored.
- [ ] Add the reviewed pages to the site and link them from the footer and the join page. (Not built: there is nothing reviewed to publish.)
- [ ] Replace `[CONTACT EMAIL]` on the course page with a real address.
- [ ] Re-review the regulatory source register on launch day (`docs/register-review.md`).

## 8. Checks a script cannot do (James)

- [ ] A screen reader pass and a pass on a real iPhone and Android phone (`docs/accessibility.md`).
- [ ] Replace the drawn covers with photography or video stills, if you want them (D-011).
- [ ] Choose the domain (D-008), point it at Vercel, and set `NEXT_PUBLIC_SITE_URL`.
- [ ] Decide whether learners of the existing site move to this one. The existing site's database (23 profiles, 31 enrollments) was not touched and nothing was migrated.

## 9. Go live

- [ ] `npm run check:launch` shows every line ready, with Stripe in live mode.
- [ ] Make one real purchase with a real card and refund it in Stripe.
- [ ] Keep `docs/runbook.md` to hand.

## Not in this build

Team seats and a manager view, the role course library, and the cohort leadership course are planned as later packages (BP-17 to BP-19). Refunds do not remove access automatically.
