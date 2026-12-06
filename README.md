# AI Banking Institute Learning Hub

A learning hub that teaches banking professionals to use AI in daily work. Each lesson shows a task done the wrong way and the right way, has the learner practise with a coach that scores against fixed criteria, and ends with a tool the learner keeps and the time it saves them.

## State

Built and tested end to end. Not ready to sell: outside services are not connected, no video is recorded, and the lesson content is unreviewed AI draft. **`docs/launch-checklist.md` is the list of what remains, in order.**

## Run it

```bash
npm install
npm run dev            # http://localhost:3000
```

With no environment variables the site runs as a demo with a sample learner, and a banner says which services are not connected. Each service switches on when its variables are set (`.env.example`).

## Checks

```bash
npm test               # unit tests, and database access rules run on a real Postgres in memory
npm run build && npm run test:e2e      # demo-mode browser tests, desktop and phone, with accessibility scans
npm run test:account   # accounts, payments, email and certificates against stand-ins for each service
npm run check:content  # every lesson is complete; add -- --launch to require videos and price
npm run check:register # regulatory sources link to agency sites and are reviewed
npm run check:citations# regulatory wording cites a source
npm run check:launch   # which settings are still missing for production
```

## Where things are

| Path | What |
|---|---|
| `src/content/` | Courses, lessons, tools, playbooks, regulatory sources. Edit content here only (`docs/authoring.md`). |
| `src/app/` | Pages and server routes |
| `src/lib/` | Logic: learner model, coach, payments, certificates, checks |
| `supabase/migrations/` | Database tables and access rules (applied to the `aibi-learning-hub` project) |
| `tests/` | `e2e` (demo), `account` (with stand-in services), `db` (access rules), `fake-supabase` (the stand-in) |
| `.dev/` | Product spec, build packages, decisions, status |
| `docs/` | Setup guides, launch checklist, runbook, design system, accessibility, review sheet, recording scripts, legal drafts |

## Setup guides

`docs/accounts-setup.md`, `docs/payments-setup.md`, `docs/coach-setup.md`, `docs/recording-guide.md`, `docs/register-review.md`.

## What "tested" means here

Sign-in, payment, email, the mailing list and AI scoring are tested against small stand-in servers and a stand-in model, using the same client code that will talk to the real services. The database tables and access rules were also confirmed on the real Supabase project. Nothing else has been run against a real service. Each setup guide ends with the real-world check to do once its keys are set.
