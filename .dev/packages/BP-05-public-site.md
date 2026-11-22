# BP-05: Public Site and Task Search

## Goal
The public pages a visitor sees before buying, with search by task, so a banker can find a relevant lesson in one step.

## Depends On
- BP-02 Design System
- BP-03 Content Model

## Involvement Mode
narrator

## Deliverables
- [ ] `src/app/page.tsx` — home with task search, role filters, free lessons, courses, playbooks, sources
- [ ] `src/app/courses/[slug]/page.tsx` — course page with tools, lesson list and purchase card
- [ ] `src/app/search/page.tsx` — search results
- [ ] `src/lib/search.ts` — full-text search over lessons, tools and playbooks
- [ ] `src/app/sources/page.tsx` — regulatory source register page
- [ ] `src/components/CourseCard.tsx` — course and lesson cards
- [ ] `src/app/sitemap.ts` — sitemap
- [ ] `tests/e2e/public.spec.ts` — home to course page flow

## Tasks
1. [ ] Set up the branch and confirm dependencies are complete
2. [ ] Create `src/app/page.tsx`: home with task search, role filters, free lessons, courses, playbooks, sources
3. [ ] Create `src/app/courses/[slug]/page.tsx`: course page with tools, lesson list and purchase card
4. [ ] Create `src/app/search/page.tsx`: search results
5. [ ] Create `src/lib/search.ts`: full-text search over lessons, tools and playbooks
6. [ ] Create `src/app/sources/page.tsx`: regulatory source register page
7. [ ] Create `src/components/CourseCard.tsx`: course and lesson cards
8. [ ] Create `src/app/sitemap.ts`: sitemap
9. [ ] Create `tests/e2e/public.spec.ts`: home to course page flow
10. [ ] Run tests and confirm every acceptance criterion

## Acceptance Criteria
- [ ] Searching a task phrase returns matching lessons, tools and playbooks
- [ ] Role filters change which lessons and courses are listed
- [ ] The course page lists every lesson with duration and marks the free preview
- [ ] All public pages render with no account

## Out of Scope
- Checkout
- Blog or marketing pages beyond these

## Status
- **State:** not_started
- **Progress:** 0/10 tasks
- **Branch:** —
- **Started:** —
- **Completed:** —
