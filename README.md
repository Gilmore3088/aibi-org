# AI Banking Institute Learning Hub

A learning hub that teaches banking professionals to use AI in daily work. Short lessons pair video with an AI practice coach, and each one ends with a tool the learner keeps.

The plan lives in `.dev/`: the product spec (`PROJECT.md`), 19 build packages (`packages/`), decisions, standards and status. The approved screen designs are on the design canvas titled "AI Banking Institute — Learning Hub Concept".

## Run it

```bash
npm install
npm run dev        # http://localhost:3000
npm run test       # unit tests
npm run build      # production build
```

No environment variables are needed. The app runs in demo mode.

## What works today (demo mode)

- Every approved screen as a real route, built from shared components and typed content files.
- All 14 lessons (10 paid, 4 free) with the full watch, practice and takeaway flow. Three free lessons share content with paid lessons 1, 2 and 4.
- Practice scoring against each lesson's three criteria, a model answer after two failed attempts, and three answered questions per lesson.
- 14 tools and 3 playbooks, each downloadable as Word and PDF. Regenerate with `npm run assets`.
- Certificate PDF at `/certificate/<course>/pdf`.
- Task search, role filter, playbook email form, time-saved calculator, source register.
- Content checks at build time and 66 unit tests, including one that proves every lesson's model answer passes its rubric and its wrong-way prompt does not.

## Written and waiting for you

| File | What it is |
|---|---|
| `docs/video-scripts/` | A recording script for every lesson |
| `docs/recording-guide.md` | How to record and upload the videos |
| `docs/email-sequence.md` | Five follow-up emails from playbooks to the paid course |
| `src/lib/email/templates.ts` | Sign-in, playbook, receipt and certificate emails |
| `docs/legal/` | Draft terms, privacy policy and refund policy, for a lawyer to review |
| `supabase/migrations/0001_accounts.sql` | Untested draft of the accounts database |

## What is not connected

| Area | State | Package |
|---|---|---|
| Accounts and sign-in | None. Signed-in screens show a fixed sample learner from `src/lib/demo.ts`. | BP-04 |
| Payments | None. "Continue to payment" goes straight to the welcome screen. | BP-07 |
| Video | A poster stands in for the player. No video is recorded. | BP-08, BP-14 |
| AI coach | Scoring is a keyword check in `src/lib/coach-demo.ts`, not AI. It answers only each lesson's three suggested questions. | BP-10 |
| Email | Nothing is sent. The playbook form shows download links instead. | BP-06 |
| Lesson content review | All lesson and tool content was drafted by AI and has not been reviewed by a banker or compliance officer. | BP-14 |
| Regulatory register | Four entries confirmed on agency websites on November 21, 2026 (title, issuer, date, link). No legal review. | BP-13 |

## Where things are

- `src/content/` courses, lessons, tools, playbooks, register entries, and their schemas
- `src/components/` shared components; `src/components/lesson/` the lesson flow
- `src/lib/` content loaders, search, time-saved calculation, demo learner state
- `src/app/` routes
