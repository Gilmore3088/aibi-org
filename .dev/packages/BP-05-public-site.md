# BP-05: Public Site and Task Search

## Goal
The public pages a visitor sees before buying, with search by task, so a banker can find a relevant lesson in one step.

## Depends On
- BP-02 Design System
- BP-03 Content Model

## Involvement Mode
narrator

## Deliverables
- [x] `src/app/page.tsx` — home with task search, role filters, free lessons, courses, playbooks, sources
- [x] `src/app/courses/[slug]/page.tsx` — course page with tools, lesson list and purchase card
- [x] `src/app/search/page.tsx` — search results
- [x] `src/lib/search.ts` — full-text search over lessons, tools and playbooks
- [x] `src/app/sources/page.tsx` — regulatory source register page
- [x] `src/components/CourseCard.tsx` — course and lesson cards
- [x] `src/app/sitemap.ts` — sitemap
- [x] `tests/e2e/public.spec.ts` — home to course page flow

## Tasks
1. [x] Set up the branch and confirm dependencies are complete
2. [x] Create `src/app/page.tsx`: home with task search, role filters, free lessons, courses, playbooks, sources
3. [x] Create `src/app/courses/[slug]/page.tsx`: course page with tools, lesson list and purchase card
4. [x] Create `src/app/search/page.tsx`: search results
5. [x] Create `src/lib/search.ts`: full-text search over lessons, tools and playbooks
6. [x] Create `src/app/sources/page.tsx`: regulatory source register page
7. [x] Create `src/components/CourseCard.tsx`: course and lesson cards
8. [x] Create `src/app/sitemap.ts`: sitemap
9. [x] Create `tests/e2e/public.spec.ts`: home to course page flow
10. [x] Run tests and confirm every acceptance criterion

## Acceptance Criteria
- [x] Searching a task phrase returns matching lessons, tools and playbooks
- [x] Role filters change which lessons and courses are listed
- [x] The course page lists every lesson with duration and marks the free preview
- [x] All public pages render with no account

## Out of Scope
- Checkout
- Blog or marketing pages beyond these

## Status
- **State:** review
- **Progress:** 10/10 tasks
- **Branch:** bp-05-public-site
- **Started:** 2026-11-22
- **Completed:** 2026-11-22

## Notes
- Finished 2026-11-22. The public pages existed from the demo build and BP-02; this package added the sitemap, a robots file, a designed not-found page, a notice when a learner is sent back from a locked lesson, and `tests/e2e/public.spec.ts`.
- Course and lesson cards are in `src/components/Cards.tsx` rather than `CourseCard.tsx`.
- Search runs over the content files in memory (`src/lib/search.ts`). Content is not stored in the database, so database full-text search is not needed at this size; revisit if the library passes a few hundred lessons.
- An unknown address shows the not-found page. Its status code can be 200 on first request because of how this framework version streams pages; search engines are told not to index through the page's own metadata.
