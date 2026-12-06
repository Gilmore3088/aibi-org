# Connecting accounts (Supabase)

Until steps 3 to 5 are done the site runs with a sample learner and saves nothing. The project and tables exist; what remains is copying three keys and four dashboard settings, which only the account owner can do.

## 1 and 2. The project and its tables (done 2026-11-22)

A project named **aibi-learning-hub** exists in the AI Banking Institute organization, region us-west-1, address `https://xkectldanmuwrbncozzy.supabase.co`. It is separate from the existing site's project and holds no data.

All five files in `supabase/migrations/` have been applied to it. A check run on the project itself confirmed that one learner cannot see or change another's rows, cannot mark a lesson passed, grant themselves a course or issue a certificate, and that visitors see nothing except a certificate they hold the ID for. The check left no rows behind.

Supabase's security advisor reports three items, all intended:

- `leads` and `coach_usage` have row-level security and no policies. That is how server-only tables are made: nobody but the server can read or write them.
- `verify_certificate` can be called without signing in. That is the public certificate check; it returns a row only for an exact certificate ID.

If the tables ever need rebuilding in another project, run the migration files in order in the SQL editor or with `supabase db push`.

## 3. Set the environment variables

In Vercel (and in `.env.local` for local work):

| Variable | Where to find it |
|---|---|
| `NEXT_PUBLIC_SUPABASE_URL` | Project Settings, API |
| `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` | Project Settings, API keys, publishable key |
| `SUPABASE_SERVICE_ROLE_KEY` | Project Settings, API keys, secret key. Server only. Never expose it in the browser. |
| `NEXT_PUBLIC_SITE_URL` | The site's public address, such as `https://[DOMAIN]` |

The public variables are read when the site is built, so redeploy after setting them.

## 4. Configure sign-in

Authentication, URL Configuration:

- **Site URL:** the site's public address.
- **Redirect URLs:** add `https://[DOMAIN]/auth/callback**` (and `http://localhost:3000/auth/callback**` for local work).

Authentication, Email Templates, **Magic Link** and **Confirm signup**: set the link in both to

```
{{ .RedirectTo }}&token_hash={{ .TokenHash }}&type=email
```

This form of link works when the learner opens the email on a different device from the one they signed up on. The default template also works, but only in the same browser. Suggested subject and wording are in `src/lib/email/templates.ts` (`signIn`).

Authentication, Providers, Email: keep email sign-in on. Password sign-in is not used.

## 5. Send sign-in email through Resend

Supabase's built-in email is rate-limited and meant for testing. In Authentication, SMTP Settings, enter Resend's SMTP details (host `smtp.resend.com`, port 465, user `resend`, password: a Resend API key) and a sender on your verified domain.

## 6. Check

1. Open `/join`, create an account with your own email, and follow the link.
2. Answer the two questions. In the Supabase table editor, `profiles` has your row with your answers.
3. Open `/hub` in a private window: you are sent to `/sign-in`.
4. In the dashboard, open Advisors, Security, and confirm there are no row-level security warnings.

## What has and has not been tested

Tested automatically (`npm test`, `npm run test:account`):

- The migrations run on Postgres, and the row-level security rules stop one learner reading or changing another's rows.
- Sign-up, the emailed link, setup answers, sign-in, sign-out, single-use links and page protection, using the real Supabase client library against a stand-in server in `tests/fake-supabase/`.

Tested on the real project: the tables and the access rules (section 1 and 2).

Not tested until the keys are set and the steps below are done:

- Sign-in against Supabase itself: its email delivery, rate limits and token expiry.
- The email template and redirect settings in section 4.
