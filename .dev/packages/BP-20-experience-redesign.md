# BP-20: Experience Redesign

## Goal
Rework the public pages so the site reads as an established, expert course provider rather than a starter template, while staying quick to use. Requested by the owner on 2026-11-22 after seeing the deployed preview: "still looks beginner-ish"; references were a Coursera course page, Skillshare and Udemy.

## Depends On
BP-02 Design System, BP-05 Public Site

## Involvement Mode
narrator

## Deliverables
- [x] `src/components/Cover.tsx` — covers that show the real lesson request or the real tool page
- [x] `src/app/courses/[slug]/page.tsx` — course page on marketplace anatomy
- [x] `src/app/page.tsx` — home page as a marketplace front page
- [x] `src/components/Cards.tsx` — bordered cards with provider, meta line and price
- [x] `src/components/Faq.tsx`, `src/content/faq.ts` — questions and answers
- [x] `src/components/Footer.tsx` — full footer
- [x] `src/content/schema.ts`, `courses.ts`, `register.ts` — course skills and audience, short source names

## Tasks
1. [x] Diagnose what reads as beginner and record the direction (D-014)
2. [x] Replace drawn covers with real-content covers
3. [x] Square up buttons, fields and radii; bring headlines down to product size
4. [x] Rebuild the course page: header band, purchase card, stats, outcomes, skills, lesson format, syllabus, tools, sources, FAQ
5. [x] Rebuild the home page: value statement with product still, sources strip, free lessons, featured course, role courses, lesson format, tools, playbooks, FAQ
6. [x] Carry covers and cards through hub, search, welcome, join and takeaway
7. [x] Update tests; run every suite and the accessibility scans
8. [ ] Owner reviews the result on the deployed preview
9. [ ] Second pass on lesson, hub and form pages if the direction is approved

## Acceptance Criteria
- [x] No drawn placeholder art remains on any page
- [x] The course page shows what the course contains before asking for money: outcomes, every lesson with its summary and tool, the tools, the sources
- [x] Nothing on the page is invented: no ratings, enrolment counts, testimonials or instructor credentials
- [x] All suites and accessibility scans pass
- [ ] The owner agrees it no longer looks beginner

## Out of Scope
- Photography, instructor profile and learner testimonials (need the owner; see Notes)
- Lesson player redesign

## Status
- **State:** in_progress
- **Progress:** 7/9 tasks
- **Branch:** bp-20-experience-redesign
- **Started:** 2026-11-22
- **Completed:** —

## Notes
- What was judged to read as beginner: line-drawing covers; very large centered headlines with one-line copy; bubble radii and pill buttons; pages that did not show what a course contains.
- The owner's Coursera link could not be opened from the build session (the fetch was refused). The course page follows the well-known anatomy of such pages from general knowledge, not from that page.
- Three things would add the most from here and all need the owner: a real instructor section (name, role, photograph, why they are qualified), real photographs or video stills, and real learner feedback once there are learners. None was invented.
- The sample learner is now "Alex Sample" instead of a bracketed placeholder.
- The paid course price still shows as [PRICE].
