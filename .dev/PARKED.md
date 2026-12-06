# Parked Items

Ideas, requests, and deferred features mentioned during planning or building
that aren't in a build package yet. PM maintains this list.

## Items

- **Free-course credit in the paid course.** Three free lessons are the same as paid lessons 1, 2 and 4 (see D-009). When accounts exist, mark those complete in the paid course for learners who finished the free one.
- **Real imagery.** Course and lesson covers are designed placeholders. Replace with photography or video stills when available.
- **Team purchase enquiry.** The course page has a "Buying for a team?" contact link with a placeholder address. Wire it to a form or inbox, or remove it.
- **Share certificate with a manager.** Designed on the canvas; not in an MVP package.
- **Source register page design.** Built as a plain table; never designed on the canvas.
- **Legal pages.** Terms, privacy and refund policy are not in any package and are needed before launch.
- **Continuing-education credit.** Mentioned as a future option; needs research into accrediting bodies.
- **Content review.** Every lesson, tool and playbook was drafted by AI. A banker and a compliance reviewer should read each one before it is sold.
- **Rubric wording for real AI scoring.** The demo rubric uses keyword signals. BP-10 should replace signals with scoring guidance for the model.

## Added 2026-11-22
- Legal pages on the site: build `/terms`, `/privacy`, `/refunds` and footer links once a lawyer has reviewed the drafts in `docs/legal/`.
- Refunds removing access automatically (Stripe `charge.refunded` webhook).
- Per-visitor rate limit on the playbook form and sign-in, at the hosting layer.
- Moving learners from the existing site's database, if wanted. Nothing was migrated.
- Real photography or video stills for covers.
- A screen reader pass and real-device testing by a person.
