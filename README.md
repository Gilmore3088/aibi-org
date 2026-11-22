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
- Home with task search, role filter and playbook email form; course pages; search; source register.
- One complete lesson (`/learn/ai-foundations-for-bankers/summarize-and-verify`) with all three stages: watch, practice with the paged sample document, and takeaway with the time-saved calculator.
- Learner hub, tool page with copy-the-prompt, and certificate page.
- Content validation: a lesson that points at a missing tool or register entry fails the build.

## What is not connected

| Area | State | Package |
|---|---|---|
| Accounts and sign-in | None. Signed-in screens show a fixed sample learner from `src/lib/demo.ts`. | BP-04 |
| Payments | None. "Continue to payment" goes straight to the welcome screen. | BP-07 |
| Video | A poster stands in for the player. No video is recorded. | BP-08, BP-14 |
| AI coach | Scoring is a keyword check in `src/lib/coach-demo.ts`, not AI. It answers only the three suggested questions. | BP-10 |
| Email | The playbook form validates the address and sends nothing. | BP-06 |
| Downloads | Tool and certificate files are not generated. | BP-11, BP-12 |
| Lessons | 1 of 14 lessons has content. The others show a "not written yet" state. | BP-14 |
| Regulatory register | Four seed entries from secondary reporting, none yet checked against agency documents. | BP-13 |

## Where things are

- `src/content/` courses, lessons, tools, playbooks, register entries, and their schemas
- `src/components/` shared components; `src/components/lesson/` the lesson flow
- `src/lib/` content loaders, search, time-saved calculation, demo learner state
- `src/app/` routes
