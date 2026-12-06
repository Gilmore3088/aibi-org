# BP-06: Playbook Lead Capture

## Goal
One email field that sends all playbooks and stores the lead, so free content produces a contact list.

## Depends On
- BP-05 Public Site and Task Search

## Involvement Mode
autopilot

## Deliverables
- [x] `src/app/api/playbooks/route.ts` — validates email, stores lead, triggers delivery
- [x] `supabase/migrations/0002_leads.sql` — leads table
- [x] `src/lib/email/playbooks.tsx` — delivery email template
- [x] `src/lib/mailerlite.ts` — adds the lead to the MailerLite list
- [x] `src/components/PlaybookForm.tsx` — email form with success and error states

## Tasks
1. [x] Set up the branch and confirm dependencies are complete
2. [x] Create `src/app/api/playbooks/route.ts`: validates email, stores lead, triggers delivery
3. [x] Create `supabase/migrations/0002_leads.sql`: leads table
4. [x] Create `src/lib/email/playbooks.tsx`: delivery email template
5. [x] Create `src/lib/mailerlite.ts`: adds the lead to the MailerLite list
6. [x] Create `src/components/PlaybookForm.tsx`: email form with success and error states
7. [x] Run tests and confirm every acceptance criterion

## Acceptance Criteria
- [x] Submitting a valid email sends one message containing all playbook files
- [x] The lead is stored and added to the MailerLite list
- [x] An invalid email shows an error and sends nothing
- [x] Submitting the same email twice does not create a duplicate lead

## Out of Scope
- Nurture sequences
- Gating individual playbooks

## Status
- **State:** review
- **Progress:** 7/7 tasks
- **Branch:** bp-06-playbook-capture
- **Started:** 2026-11-22
- **Completed:** 2026-11-22

## Notes
- Finished 2026-11-22. One email field stores the lead, sends one email linking all three files, and adds the contact to the MailerLite group. Each service is optional and independent; with none connected the form says so and offers the downloads.
- The email links to the files rather than attaching them. Bank mail filters often hold attachments, and links arrive reliably.
- The email template is in `src/lib/email/templates.ts` (`playbooksEmail`), not a separate `playbooks.tsx`. The orchestration is `src/lib/leads.ts`.
- A repeat request within ten minutes is acknowledged without a second email. A hidden field filters automated form-fillers. There is no per-visitor rate limit; add one at the hosting layer if abuse appears.
- Proved in tests against stand-ins for the database, Resend and MailerLite. Not proved against the real services: needs `RESEND_API_KEY`, `EMAIL_FROM`, `MAILERLITE_API_KEY` and the Supabase keys.
- The MailerLite follow-up sequence (group trigger) is still a disabled draft; see `docs/email-sequence.md`.
