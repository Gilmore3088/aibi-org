# Accessibility and phone use

Target: WCAG 2.1 level AA, and every screen usable on a phone 390px wide.

## What is checked automatically

`npm run test:e2e` runs these on every change, at desktop width and at phone width:

| Check | Where | Result on 2026-11-22 |
|---|---|---|
| axe scan (WCAG 2.0 and 2.1, A and AA rules) on 21 routes | `tests/e2e/a11y.spec.ts` | No violations |
| axe scan with the coach showing a scored attempt, and with a form error showing | same | No violations |
| One `h1`, one `main`, a page title and `lang` on every route | same | Pass |
| Practice flow with the keyboard alone; visible focus ring | same | Pass |
| No sideways scrolling at 390px on 22 routes | `tests/e2e/mobile.spec.ts` | Pass |
| Buttons, fields and pill links at least 44px tall | same | Pass |
| A lesson completed at 390px using the coach sheet | same | Pass |
| Sign-up, payment, lesson and takeaway at 390px with accounts on | `tests/account/mobile.spec.ts` | Pass (against stand-in services) |

## How the phone layout works

- The course outline collapses to a progress bar and a link to the full lesson list.
- On the practice stage the coach is a sheet opened from a bar fixed to the bottom of the screen, so the sample document and the coach are each one tap away. While the sheet is open the page behind it cannot be reached by keyboard or screen reader, Escape and a Close button close it, and focus returns to the bar.
- Tables in sample documents scroll inside their own region, which is reachable by keyboard.

## What automated checks cannot tell you

Automated scanning finds roughly a third of accessibility problems. These were not tested and need a person:

- **A screen reader pass** with VoiceOver (iPhone and Mac) and NVDA (Windows): the lesson flow, the coach's results, and the checkout.
- **Video captions and transcripts.** No video is recorded yet. Each lesson shows its full text in the meantime. When videos are recorded, review Mux's generated captions for accuracy and enter the transcript (`docs/recording-guide.md`). This is a launch blocker for the "captions and transcript" requirement.
- **Stripe's checkout page** is Stripe's own and outside these tests.
- **Zoom to 200% and text spacing overrides** were not tested by hand.
- **Real phones.** Tests run in a desktop browser set to phone size, not on iOS Safari or Android Chrome.

## Known limits

- Inline text links inside sentences are not 44px tall; WCAG 2.1 AA does not require it (target size is a AAA criterion in 2.1), and they have normal line spacing around them.
- There are no animations. The sheet appears without a transition.
- Colour is never the only signal: met and missing criteria use a tick and a cross as well as colour.

## Design rules that keep it this way

See `docs/design-system.md`: token contrast ratios, the 44px control height, real `button`, `a` and `input` elements with labels.
