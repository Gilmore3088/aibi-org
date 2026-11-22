# BP-06: Playbook Lead Capture

## Goal
One email field that sends all playbooks and stores the lead, so free content produces a contact list.

## Depends On
- BP-05 Public Site and Task Search

## Involvement Mode
autopilot

## Deliverables
- [ ] `src/app/api/playbooks/route.ts` — validates email, stores lead, triggers delivery
- [ ] `supabase/migrations/0002_leads.sql` — leads table
- [ ] `src/lib/email/playbooks.tsx` — delivery email template
- [ ] `src/lib/mailerlite.ts` — adds the lead to the MailerLite list
- [ ] `src/components/PlaybookForm.tsx` — email form with success and error states

## Tasks
1. [ ] Set up the branch and confirm dependencies are complete
2. [ ] Create `src/app/api/playbooks/route.ts`: validates email, stores lead, triggers delivery
3. [ ] Create `supabase/migrations/0002_leads.sql`: leads table
4. [ ] Create `src/lib/email/playbooks.tsx`: delivery email template
5. [ ] Create `src/lib/mailerlite.ts`: adds the lead to the MailerLite list
6. [ ] Create `src/components/PlaybookForm.tsx`: email form with success and error states
7. [ ] Run tests and confirm every acceptance criterion

## Acceptance Criteria
- [ ] Submitting a valid email sends one message containing all playbook files
- [ ] The lead is stored and added to the MailerLite list
- [ ] An invalid email shows an error and sends nothing
- [ ] Submitting the same email twice does not create a duplicate lead

## Out of Scope
- Nurture sequences
- Gating individual playbooks

## Status
- **State:** not_started
- **Progress:** 0/7 tasks
- **Branch:** —
- **Started:** —
- **Completed:** —
