# BP-02: Design System

## Goal
Design tokens and shared components taken from the approved canvas screens, so every screen is built from the same parts.

## Depends On
- BP-01 Foundation

## Involvement Mode
guided

## Deliverables
- [x] `src/app/globals.css` — color, type and spacing tokens as Tailwind theme values
- [x] `src/components/ui/Button.tsx` — primary, secondary and link buttons
- [x] `src/components/ui/Icon.tsx` — stroke icon set
- [x] `src/components/ui/Thumb.tsx` — course and lesson cover
- [x] `src/components/ui/DocThumb.tsx` — document thumbnail and sheet
- [x] `src/components/TopBar.tsx` — site header, signed-in and signed-out
- [x] `src/components/Footer.tsx` — site footer
- [x] `src/components/ui/Progress.tsx` — progress bar and step tracker
- [x] `docs/design-system.md` — tokens and component usage

## Tasks
1. [x] Set up the branch and confirm dependencies are complete
2. [x] Create `src/app/globals.css`: color, type and spacing tokens as Tailwind theme values
3. [x] Create `src/components/ui/Button.tsx`: primary, secondary and link buttons
4. [x] Create `src/components/ui/Icon.tsx`: stroke icon set
5. [x] Create `src/components/ui/Thumb.tsx`: course and lesson cover
6. [x] Create `src/components/ui/DocThumb.tsx`: document thumbnail and sheet
7. [x] Create `src/components/TopBar.tsx`: site header, signed-in and signed-out
8. [x] Create `src/components/Footer.tsx`: site footer
9. [x] Create `src/components/ui/Progress.tsx`: progress bar and step tracker
10. [x] Create `docs/design-system.md`: tokens and component usage
11. [x] Run tests and confirm every acceptance criterion

## Acceptance Criteria
- [x] Every color in components comes from a token
- [x] Text contrast is at least 4.5:1 on all token pairings used
- [x] All interactive components are reachable by keyboard and at least 44px tall (buttons, inputs and chips; inline text links are checked in BP-15)
- [x] Components match the approved direction (D-011 replaced the canvas screens as the reference)

## Out of Scope
- Page layouts
- Dark mode

## Status
- **State:** review
- **Progress:** 11/11 tasks
- **Branch:** bp-02-design-system
- **Started:** 2026-11-21
- **Completed:** 2026-11-22

## Notes
- Direction changed on 2026-11-21 at the owner's request: fewer words, more visuals, a cleaner look (see D-011). The design canvas now shows the previous direction and is out of date.
- Done so far: tokens in `src/app/globals.css`, buttons and icons in `src/components/ui.tsx`, illustrated covers and document sheets in `src/components/Thumb.tsx`, header and footer. Applied to home, the lesson flow, takeaway and learner hub.
- Finished 2026-11-22: the cleaner direction now covers all eleven pages (course, join, welcome, tool, certificate, search and sources added). Shared components split into `src/components/ui/`. Cover colors moved into tokens. `docs/design-system.md` written.
- Page layouts were listed as out of scope, but the owner asked for the redesign across the pages, so they were done here with the components.
- Checks: type check, lint, 70 unit tests, 10 end-to-end tests, automated accessibility checks on 14 routes at desktop and phone width.
- Left open: real imagery (drawn covers stand in); the design canvas is retired, not updated.
- Build note: after changing `globals.css`, delete `.next` before `npm run build`; a cached build served the old stylesheet once.
