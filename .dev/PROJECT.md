# Product Spec: AI Banking Institute Learning Hub

## What This Is

A learning hub that teaches banking professionals to use AI tools in their daily work, sold per course under the working name AI Banking Institute. Lessons are short and mixed-format, pair video with an AI practice coach, and each one ends with a tool the learner keeps and can use that day. Free playbooks and a free course bring people in; a paid course is bought through Stripe. Every regulatory statement in the content is tied to a maintained register of current guidance.

## Who It's For

- **The working banker (primary):** staff at community banks and credit unions in lending, operations, compliance, marketing, finance or leadership. They have little time, are wary of doing something an examiner would question, and want help with tasks they already do.
- **The site owner (secondary):** publishes courses and playbooks, maintains the regulatory register, and sells the product.

## The Core Problem

Banking professionals are expected to use AI but have nowhere to learn it in terms of their own jobs and their own rules. General AI training ignores bank regulation and produces nothing they can use at their desk. Long courses do not fit a workday. The result is that people either avoid AI or use it in ways that create risk.

## The Solution

1. A visitor searches by the task they want done faster, or picks a role, and sees what they will make.
2. They take a free lesson or request the free playbooks with one email address.
3. They create an account with an emailed sign-in link, pay once through Stripe, and answer two setup questions that set their lesson order and time-saved baseline.
4. Each lesson has three stages. Watch: a task done the wrong way, then the right way. Practice: the learner writes their own attempt against a fictional sample document while an AI coach scores it on stated criteria. Takeaway: the tool is saved to their toolkit and a value receipt shows time saved from their own numbers.
5. The learner hub shows the next lesson, total time saved and the toolkit. Finishing a course issues a certificate.

## Core Capabilities

1. **Public site.** Home with task search, role filters and a how-it-works strip; catalog; course pages with a free sample lesson; playbook library.
2. **Task search.** Search lessons, tools and playbooks by the task a banker wants done.
3. **Playbook lead capture.** One email address sends all playbooks; no account needed. The lead is stored and added to the marketing list.
4. **Accounts.** Sign-up and sign-in by emailed link; purchases, progress and toolkit are tied to the account. Two setup questions after purchase.
5. **Purchasing.** One-time payment per course through Stripe Checkout; access unlocks automatically on payment.
6. **Guided lesson flow.** Three stages (watch, practice, takeaway) with a five-step tracker, a next-step bar and a course outline. Video has captions and a transcript.
7. **Practice workspace.** A paged viewer for the fictional sample document, with the scoring criteria shown before the learner starts.
8. **AI coach.** A persistent chat panel that scores each attempt against the lesson rubric, allows repeat attempts and marks practice as passed. It answers questions about the lesson from lesson content and the source register only. It runs on the owner's API key with per-learner limits.
9. **Takeaways and toolkit.** Every lesson and playbook produces a saved tool (prompt, template, checklist or workflow) the learner can open, copy and download.
10. **Value receipt.** The learner enters time before, time after and frequency; the hub shows hours saved per tool and in total, beside what they paid.
11. **Regulatory source register.** Guidance documents with issuer, date, status, link and last-reviewed date. Lessons cite entries; an uncited regulatory claim fails the build; entries past review are flagged.
12. **Progress and certificate.** Completion tracking, a resume point, an up-next handoff after each lesson, and a verifiable certificate when a course is finished.
13. **Content authoring.** Courses, lessons, rubrics, sample documents, tools, playbooks and register entries are structured files in the codebase.
14. **Launch content.** One free course of four lessons and one paid course of ten.
15. **Phone layout.** Every screen works on a phone, including the lesson flow with the coach.

## Technical Architecture

- **Language and framework:** TypeScript, Next.js (App Router), deployed on Vercel.
- **Styling:** Tailwind CSS with design tokens from the approved canvas.
- **Database and accounts:** Supabase (Postgres, Supabase Auth with emailed links, row-level security, Storage for files).
- **Search:** Postgres full-text search in Supabase; an in-memory index over content files in demo mode.
- **Payments:** Stripe Checkout with a webhook that grants course access.
- **Content:** typed TypeScript content files validated with Zod at build time.
- **AI coach:** Vercel AI SDK as the gateway with swappable providers; Claude as the starting provider; server routes only; per-learner rate limits.
- **Video:** Mux for hosting, signed playback, captions and transcripts.
- **Documents:** react-pdf for the sample document viewer; docx and @react-pdf/renderer for tool and certificate downloads.
- **Email:** Resend for product email; MailerLite for the lead list.
- **Testing:** Vitest for unit tests, Playwright for end-to-end flows.

## What This Does NOT Do

- No team seats, manager dashboards or institution licensing.
- No cohorts, live sessions or community features.
- No readiness assessment.
- No subscriptions; purchases are one-time per course.
- No admin interface for editing content.
- No real customer or bank data in practice; fictional data only, and learners cannot upload documents.
- No legal or compliance advice; the register cites guidance and the coach declines questions outside the lesson and register.
- No reuse of the previous site's code, design, content or frameworks.

## Future (v2+)

- Additional role courses and higher-priced tiers.
- Team purchasing with a manager view.
- Cohort-based leadership course with live sessions.
- Assessment as a lead-in to course recommendations.
- Content admin screens.
- Continuing-education credit.
