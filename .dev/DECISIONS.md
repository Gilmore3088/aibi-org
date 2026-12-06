# Decision Log

## D-001: AI provider for the coach
- **Date:** 2026-11-21
- **Package:** BP-10
- **Context:** The coach scores attempts against a rubric and answers from lesson content only.
- **Decision:** Call models through a gateway (Vercel AI SDK with swappable providers), with Claude as the starting provider.
- **Rationale:** Keeps the option to change or mix providers without rewriting.
- **Alternatives:** Anthropic API directly; OpenAI API directly.
- **Revisit when:** Scoring quality or cost becomes a problem.

## D-002: Video host
- **Date:** 2026-11-21
- **Package:** BP-08
- **Context:** Lessons need private playback, captions and transcripts.
- **Decision:** Mux.
- **Rationale:** Cheapest at launch scale on November 2026 list prices and includes signed playback and transcripts. Confirm the free plan's video cap on Mux's pricing page before sign-up.
- **Alternatives:** Cloudflare Stream; Vimeo; unlisted YouTube.
- **Revisit when:** Monthly delivered minutes pass the free allowance by a wide margin.

## D-003: Email providers
- **Date:** 2026-11-21
- **Package:** BP-06
- **Context:** Product email plus a marketable lead list.
- **Decision:** Resend for product email, MailerLite for the lead list and sequences, on the owner's existing accounts.
- **Rationale:** Already in use by the owner; each tool does the job it is good at.
- **Alternatives:** Resend only; MailerLite only.
- **Revisit when:** N/A

## D-004: Launch courses
- **Date:** 2026-11-21
- **Package:** BP-14
- **Context:** Version one ships one free and one paid course.
- **Decision:** Free: Your First Hour with AI at the Bank (4 lessons). Paid: AI Foundations for Bankers (10 lessons).
- **Rationale:** Works for every role; the free course leads naturally into the paid one. Chosen by the planner under the owner's delegation.
- **Alternatives:** Role sampler as the free course; AI for Lenders as the paid course.
- **Revisit when:** Launch data shows a single role dominates purchases.

## D-005: Sign-in method
- **Date:** 2026-11-21
- **Package:** BP-04
- **Context:** Learners at banks should not have another password to manage.
- **Decision:** Emailed sign-in link through Supabase Auth.
- **Rationale:** Fewer support requests and no password storage.
- **Alternatives:** Email and password; single sign-on.
- **Revisit when:** Institutions ask for single sign-on.

## D-006: Visual direction
- **Date:** 2026-11-21
- **Package:** BP-02
- **Context:** The first two design attempts were rejected; the third was approved.
- **Decision:** Product-style interface: Inter, white and warm off-white surfaces, deep green accent, rust for wrong-way marks, as on the approved canvas.
- **Rationale:** Approved by the owner on the design canvas.
- **Alternatives:** Editorial paper-and-serif direction (rejected); blue marketing-site direction (rejected).
- **Revisit when:** A rebrand.

## D-007: Price of the paid course
- **Date:** 2026-11-21
- **Package:** BP-07
- **Context:** Pricing strategy is out of scope for the build.
- **Decision:** Use a Stripe test price during the build. The owner sets the real price before launch.
- **Rationale:** Unblocks building without forcing a pricing decision.
- **Alternatives:** N/A
- **Revisit when:** Before BP-16.

## D-008: Domain
- **Date:** 2026-11-21
- **Package:** BP-01
- **Context:** No domain has been named.
- **Decision:** Open. Build on the Vercel preview domain until the owner chooses.
- **Rationale:** Only the owner can decide.
- **Alternatives:** N/A
- **Revisit when:** Before BP-16.

## D-009: Free course shares lessons with the paid course
- **Date:** 2026-11-21
- **Package:** BP-14
- **Context:** The free course and paid lessons 1, 2 and 4 covered the same topics.
- **Decision:** The three overlapping free lessons use the same content as the paid lessons. The fourth free lesson shares content with paid lesson 10.
- **Rationale:** One set of content and recordings to maintain; the free course is an honest sample of the paid one. Chosen by the planner under the owner's delegation.
- **Alternatives:** Shorter separate free lessons; restructuring the paid course to assume the free one.
- **Revisit when:** Free-course learners say the paid course repeats too much.

## D-010: Supabase project not created yet
- **Date:** 2026-11-21
- **Package:** BP-04
- **Context:** The owner's Supabase account is connected and the owner said to complete everything.
- **Decision:** Held. A draft migration is in the repository; no project was created.
- **Rationale:** A new project may be billable, and sign-in cannot be tested until email sending and a site address exist. Creating it now would leave untested infrastructure in the owner's account.
- **Alternatives:** Create the project immediately.
- **Revisit when:** The owner confirms which organization to use and BP-04 starts.
- **Update 2026-11-22:** The account has one organization, which already holds another product's project. Creating a new project from the build session was attempted once and refused by the session's permission check, so it was not created. The owner creates it by following `docs/accounts-setup.md`.
- **Update 2026-11-22 (later):** The owner connected the AI Banking Institute organization and asked for a new project. Created `aibi-learning-hub` (ref `xkectldanmuwrbncozzy`, us-west-1), applied migrations 0001 to 0005, and confirmed the access rules on the project itself. The existing site's project in the same organization was not touched. Keys are not set in the app; the owner copies them.

## D-011: Cleaner visual direction
- **Date:** 2026-11-21
- **Package:** BP-02
- **Context:** The owner asked for more visuals, less text and a cleaner design, in the manner of Apple's cleanliness with Coursera's content.
- **Decision:** Neutral white and light gray surfaces, large tightly tracked headings, pill buttons, large radii, almost no borders, one green accent. Covers are line drawings on soft color fields with no text. Supporting copy is cut to one short line or removed.
- **Rationale:** Owner direction. This supersedes the look described in D-006.
- **Alternatives:** The denser product-style look approved earlier on the canvas.
- **Revisit when:** Real photography or video stills are available to replace the drawn covers.
- **Update 2026-11-22:** Owner approved the direction. It is applied to every page. The design canvas is retired; the app and `docs/design-system.md` are the reference.

## D-012: Test accounts against a stand-in, not the hosted service
- **Date:** 2026-11-22
- **Package:** BP-04
- **Context:** No Supabase project exists for this product, and the build session is not permitted to create one. Account features still had to be built and checked.
- **Decision:** Tests run the real migrations and row-level security in an in-memory Postgres (PGlite), and the app's real Supabase client talks to a small stand-in server in `tests/fake-supabase/` for sign-in and data.
- **Rationale:** This proves the SQL, the access rules and the app's wiring. It does not prove Supabase's own email delivery, rate limits or dashboard settings.
- **Alternatives:** Wait for a real project; mock the client library (weaker, proves less).
- **Revisit when:** A real project is connected. Run `docs/accounts-setup.md` section 6 and the launch checklist against it.

## D-013: Emailed sign-in link carries a one-time token
- **Date:** 2026-11-22
- **Package:** BP-04
- **Context:** Supabase's default email link completes sign-in only in the browser that requested it. Bankers often read email on a different device.
- **Decision:** The sign-in handler accepts both forms; the setup guide configures the email template to send the one-time token form, which works on any device.
- **Rationale:** Fewer failed sign-ins.
- **Alternatives:** Default template only.
- **Revisit when:** N/A

## D-014: Marketplace-grade look replaces the minimal look on public pages
- **Date:** 2026-11-22
- **Package:** BP-20
- **Context:** After D-011 the owner saw the deployed preview and said it still looked beginner, pointing to Coursera, Skillshare and Udemy, and asking for an experience that conveys expertise and value while staying quick to use.
- **Decision:** Keep the white surfaces and single green accent. Change: covers show real lesson and tool content on deep-colored panels instead of drawings; buttons, fields and cards are squared (8 to 12px radii) with hairline borders; headlines come down to product size and are left-aligned on content pages; the course and home pages follow course-marketplace anatomy and show the substance (outcomes, syllabus with summaries, tools, named sources, FAQ).
- **Rationale:** Expertise is shown by specifics. The earlier pages hid what a course contains behind short slogans and placeholder art.
- **Alternatives:** Add invented social proof (rejected: nothing on the site is fabricated); wait for photography.
- **Revisit when:** The owner has reviewed the preview; and when an instructor profile, photography or learner feedback exist.
