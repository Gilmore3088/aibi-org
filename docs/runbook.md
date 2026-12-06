# Runbook: what to check when something fails

Start with the banner. If the site shows "Demo build. Not connected yet: ...", it names the service whose settings are missing in that deployment. `npm run check:launch` gives the same list with where to fix each.

| Symptom | Most likely cause | Check | Fix |
|---|---|---|---|
| Sign-in email never arrives | Supabase is still using its built-in email, which is rate-limited | Supabase, Authentication, Logs; Resend, Emails | Set Resend SMTP in Supabase (`docs/accounts-setup.md`, step 5) |
| Sign-in link says it expired | Opened twice, opened after an hour, or the default template opened on another device | Which template is set | Use the one-time-token template (step 4) |
| After the link, learner lands on sign-in again | Redirect URL not allowed, or `NEXT_PUBLIC_SITE_URL` differs from the real address | Supabase, URL Configuration | Add `https://[DOMAIN]/auth/callback**`; fix the variable and redeploy |
| Paid, but the course is locked | Webhook not reaching the site, or wrong signing secret | Stripe, Developers, Webhooks: the event's response | 400 means the secret is wrong; 500 means the database refused (check `SUPABASE_SERVICE_ROLE_KEY`); then press Resend on the event |
| Paid twice | Not possible from one checkout; two separate purchases | Stripe, Payments | Refund one in Stripe. Access is unaffected. |
| "Payments are not connected yet" on Buy | One of the three Stripe variables is missing | `npm run check:launch` | Set it and redeploy |
| Practice passes but nothing is saved; hub shows no progress | `SUPABASE_SERVICE_ROLE_KEY` missing or wrong | Vercel logs: "could not store attempt" | Set the secret key and redeploy |
| Coach says "Demo scoring: a keyword check" | No AI key, or the model call failed and it fell back | Vercel logs: "coach scoring failed" | Check `AI_GATEWAY_API_KEY`, `COACH_MODEL` and gateway credit |
| Coach says the daily limit is reached | The learner used 60 calls today (UTC) | Table `coach_usage` | Raise `COACH_DAILY_LIMIT`, or delete the learner's row for today |
| Coach passes poor attempts or fails good ones | Rubric hint too loose or too strict | `scripts/eval-coach.ts` | Edit the hint in `src/content/lessons.ts`; rerun the script |
| Video will not play on a paid lesson | Signing key missing, or the asset's playback ID is public/signed the wrong way round | Mux asset settings; `npm run check:launch` | Set `MUX_SIGNING_KEY_ID` and `MUX_SIGNING_PRIVATE_KEY`; free previews need public IDs, others signed |
| Playbook email not received | Resend not set, sender not verified, or caught by the bank's filter | Resend, Emails | Verify the domain. The files are also at `/downloads/playbooks/` |
| Lead not in MailerLite | Key or group ID wrong | Table `leads`: `list_synced_at` is empty | Fix the variables; the lead is safe in the table and can be imported |
| Certificate page says "Not earned yet" after finishing | A lesson's practice was never passed | Table `lesson_progress` for the learner | They finish that lesson; nothing to fix |
| Build fails with "Content references are broken" | A lesson cites a missing tool or source, or a model answer fails its own rubric | The message names the lesson | `docs/authoring.md` |
| CI fails on `check:register` | An entry lost its agency link or review date | The message names the entry | `docs/register-review.md` |
| A style change does not appear after a local build | Stale build cache | | Delete `.next` and build again |

## Giving or removing access by hand

In Supabase, table `enrollments`: insert a row with the learner's `user_id` (from Authentication, Users) and the course address, for example `ai-foundations-for-bankers`. Delete the row to remove access. Use this after a refund, or to give a colleague access.

## Where things are recorded

- A learner's progress: `lesson_progress`. Attempts and their scores: `attempts`. Tools earned: `toolkit`. Their time numbers: `value_receipts`. Certificates: `certificates`. Purchases: `enrollments` (with the Stripe session ID). Leads: `leads`.
- Errors: Vercel, the project's Logs tab.

## Running the tests

`npm test` (unit and database rules), `npm run test:e2e` (demo mode, needs `npm run build` first), `npm run test:account` (accounts, payments and email against stand-ins).
