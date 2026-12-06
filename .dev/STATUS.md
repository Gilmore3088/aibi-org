# Project Status

## Active Package
- **Package:** BP-20 Experience Redesign (BP-14 and BP-16 also open, blocked on the owner)
- **Branch:** bp-20-experience-redesign
- **Status:** in_progress, waiting for the owner's review of the preview
- **Progress:** 7/9 tasks
- **Mode:** narrator

## Last Session
- **Date:** 2026-11-22
- **Summary:** Built BP-02 through BP-16 in one session. BP-01 to BP-13 and BP-15 are finished and in review. BP-14 (launch content) and BP-16 (integration test) are done as far as they can go without the owner. 194 unit and database tests, 94 demo browser tests (desktop and phone, with accessibility scans) and 28 account-mode browser tests pass locally. The Supabase project `aibi-learning-hub` exists with all five migrations applied and its access rules confirmed on the project itself.
- **Next:** The owner works through `docs/launch-checklist.md`: GitHub and CI, keys for each service, lesson review and video recording, price, legal review. Then close BP-14 and BP-16. Post-MVP packages BP-17 to BP-19 are untouched.
- **Update (later on 2026-11-22):** Code is on GitHub at Gilmore3088/aibi-learning-hub (private), all package branches pushed, pull request #1 open from `bp-16-integration-test` into `main`. Vercel is connected and built a preview of that branch successfully.
- **Blockers:** Everything remaining needs the owner. CI has not yet completed a run on GitHub. No keys set, so no service except the database has been exercised for real. No video. Content unreviewed. Price is a placeholder. Legal drafts unreviewed and unpublished.

## Package Overview

| Package | Name | State | Progress |
|---------|------|-------|----------|
| BP-01 | Foundation | review | 10/10 tasks |
| BP-02 | Design System | review | 11/11 tasks |
| BP-03 | Content Model | review | 10/10 tasks |
| BP-04 | Accounts | review | 9/9 tasks |
| BP-05 | Public Site and Task Search | review | 10/10 tasks |
| BP-06 | Playbook Lead Capture | review | 7/7 tasks |
| BP-07 | Stripe Purchasing | review | 8/8 tasks |
| BP-08 | Guided Lesson Flow | review | 11/11 tasks |
| BP-09 | Practice Workspace | review | 8/8 tasks |
| BP-10 | AI Coach | review | 8/8 tasks |
| BP-11 | Toolkit and Value Receipt | review | 8/8 tasks |
| BP-12 | Learner Hub and Certificate | review | 8/8 tasks |
| BP-13 | Regulatory Register | review | 7/7 tasks |
| BP-14 | Launch Content | in_progress | 10/11 tasks (blocked on owner) |
| BP-15 | Phone and Accessibility Pass | review | 7/7 tasks |
| BP-16 | Integration Test | in_progress | 6/7 tasks (blocked on owner) |
| BP-20 | Experience Redesign | in_progress | 7/9 tasks |
| BP-17 | Role Course Library (post-MVP) | not_started | 0/8 tasks |
| BP-18 | Team Seats and Manager View (post-MVP) | not_started | 0/10 tasks |
| BP-19 | Cohort Leadership Course (post-MVP) | not_started | 0/9 tasks |
