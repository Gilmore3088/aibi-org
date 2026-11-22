# BP-18: Team Seats and Manager View

## Goal
Multi-seat purchase and a progress view for managers. Post-MVP.

## Depends On
- BP-16 Integration Test

## Involvement Mode
pair

## Deliverables
- [ ] `supabase/migrations/0010_teams.sql` — teams, seats and invitations with RLS
- [ ] `src/app/api/checkout/team/route.ts` — seat-quantity checkout
- [ ] `src/app/team/page.tsx` — manager view of seats and progress
- [ ] `src/app/team/invite/page.tsx` — seat invitations
- [ ] `src/lib/teams.ts` — seat assignment
- [ ] `src/lib/email/invite.tsx` — invitation email
- [ ] `tests/e2e/team.spec.ts` — buy seats, invite, track
- [ ] `docs/team-privacy.md` — what a manager can and cannot see

## Tasks
1. [ ] Set up the branch and confirm dependencies are complete
2. [ ] Create `supabase/migrations/0010_teams.sql`: teams, seats and invitations with RLS
3. [ ] Create `src/app/api/checkout/team/route.ts`: seat-quantity checkout
4. [ ] Create `src/app/team/page.tsx`: manager view of seats and progress
5. [ ] Create `src/app/team/invite/page.tsx`: seat invitations
6. [ ] Create `src/lib/teams.ts`: seat assignment
7. [ ] Create `src/lib/email/invite.tsx`: invitation email
8. [ ] Create `tests/e2e/team.spec.ts`: buy seats, invite, track
9. [ ] Create `docs/team-privacy.md`: what a manager can and cannot see
10. [ ] Run tests and confirm every acceptance criterion

## Acceptance Criteria
- [ ] A buyer can purchase several seats and invite learners
- [ ] A manager sees completion and time saved for their team only
- [ ] A manager cannot read a learner's coach conversations

## Out of Scope
- Single sign-on
- Invoicing outside Stripe

## Status
- **State:** not_started
- **Progress:** 0/10 tasks
- **Branch:** —
- **Started:** —
- **Completed:** —
