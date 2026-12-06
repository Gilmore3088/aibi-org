import { expect, test } from "@playwright/test";
import { emailsTo, openEmailedLink, PAID, sql, uniqueEmail, userId } from "./helpers";

/** Passes the practice for the lesson currently open, using the lesson's own model answer. */
async function passPractice(page: import("@playwright/test").Page) {
  // The app keeps earlier lessons in memory, hidden. Looking things up by role finds only what is on screen.
  const coach = page.getByRole("complementary", { name: "Practice coach" });
  for (let i = 0; i < 2; i++) {
    await coach.getByRole("textbox", { name: "Your request", exact: true }).fill("Summarize this.");
    await coach.getByRole("button", { name: "Send to coach" }).click();
    await expect(coach.getByText(/criteria met\. Revise/).nth(i)).toBeVisible();
  }
  await coach.getByRole("button", { name: "Show a model answer" }).click();
  await coach.getByRole("button", { name: "Send to coach" }).click();
  await expect(coach.getByText(/Practice passed/)).toBeVisible();
  await coach.getByRole("link", { name: "Go to your takeaway" }).click();
  await expect(page.getByRole("main").getByText("Saved to your toolkit.")).toBeVisible();
}

test("the whole journey: visit, sign up, buy, complete a lesson, earn a tool, come back later", async ({ page, context }) => {
  const email = uniqueEmail("journey");

  // A visitor finds the course from the home page and previews a lesson without an account.
  await page.goto("/");
  await page.getByRole("link", { name: /AI Foundations for Bankers/ }).first().click();
  await page.getByRole("link", { name: "Preview lesson 1" }).click();
  await expect(page).toHaveURL(new RegExp(`/learn/${PAID}/safe-inputs$`));
  await expect(page.getByText("Video not recorded yet.")).toBeVisible();

  // They decide to buy: account first, then payment.
  await page.goto(`/courses/${PAID}`);
  await page.getByRole("link", { name: /Buy for/ }).click();
  await page.getByLabel("Work email").fill(email);
  await page.getByLabel("Full name").fill("Jordan Journey");
  await page.getByLabel("Bank or credit union").fill("First Sample Bank");
  await page.getByRole("button", { name: "Lending" }).click();
  await page.getByRole("button", { name: "Continue to payment" }).click();
  await expect(page.getByRole("heading", { name: "Check your email." })).toBeVisible();
  await openEmailedLink(page, email);
  await page.getByRole("button", { name: /Summarizing long documents/ }).click();
  await page.getByRole("button", { name: "Pay" }).click();
  await expect(page.getByRole("heading", { name: "Test checkout" })).toBeVisible();
  await page.getByRole("button", { name: "Pay" }).click();
  await expect(page.getByRole("heading", { name: "AI Foundations for Bankers is yours." })).toBeVisible();
  expect((await emailsTo(email)).map((m) => m.body.subject)).toEqual(["Receipt for AI Foundations for Bankers"]);

  // Lesson 1: watch, practice, takeaway.
  await page.getByRole("link", { name: "Start lesson 1" }).click();
  await page.getByRole("main").getByRole("link", { name: "Start practice" }).first().click();
  await passPractice(page);

  // Their own numbers: (20 - 5) minutes x 12 times / 60 = 3.0 hours a month.
  await page.getByLabel("Minutes this takes you today").fill("20");
  await page.getByLabel("Minutes it took just now").fill("5");
  await page.getByLabel("Times you do it each month").fill("12");
  await page.getByRole("button", { name: "Save my numbers" }).click();
  await expect(page.getByText("Saved. Counted in your total.")).toBeVisible();

  // The takeaway offers the next lesson, which is now open to them.
  await page.getByRole("link", { name: "Start lesson 2" }).click();
  await expect(page).toHaveURL(new RegExp(`/learn/${PAID}/first-draft-prompt$`));

  // The hub reflects all of it.
  await page.goto("/hub");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Welcome back, Jordan");
  await expect(page.getByRole("region", { name: "Continue learning" })).toContainText("Lesson 2 of 10");
  await expect(page.getByRole("region", { name: "Your time saved" })).toContainText("3.0");
  await expect(page.getByText("1 earned")).toBeVisible();
  await page.getByRole("link", { name: /What is safe to put into an AI tool/ }).click();
  await expect(page).toHaveURL("/toolkit/safe-inputs-card");
  expect((await page.request.get("/api/tools/safe-inputs-card/download?format=pdf")).status()).toBe(200);

  // What was stored, in one place.
  const id = await userId(email);
  expect(await sql("select full_name, institution, role, focus_task from public.profiles where id = $1", [id])).toEqual([{ full_name: "Jordan Journey", institution: "First Sample Bank", role: "Lending", focus_task: "Summarizing long documents" }]);
  expect(await sql("select course_slug from public.enrollments where user_id = $1", [id])).toEqual([{ course_slug: PAID }]);
  expect(await sql("select lesson_slug from public.lesson_progress where user_id = $1 and completed_at is not null", [id])).toEqual([{ lesson_slug: "safe-inputs" }]);
  expect(await sql("select count(*)::int as attempts, count(*) filter (where passed)::int as passes from public.attempts where user_id = $1", [id])).toEqual([{ attempts: 3, passes: 1 }]);

  // They come back another day on a fresh browser: everything is still there.
  await context.clearCookies();
  await page.goto("/hub");
  await expect(page).toHaveURL(/sign-in/);
  await page.getByLabel("Work email").fill(email);
  await page.getByRole("button", { name: "Email me a link" }).click();
  await expect(page.getByRole("heading", { name: "Check your email." })).toBeVisible();
  await openEmailedLink(page, email);
  await expect(page.getByRole("region", { name: "Continue learning" })).toContainText("Lesson 2 of 10");
  await expect(page.getByRole("region", { name: "Your time saved" })).toContainText("3.0");
});

test("a whole course through the screens: four lessons, then a certificate anyone can verify", async ({ page, browser }) => {
  test.setTimeout(120_000);
  const email = uniqueEmail("graduate");
  await page.goto("/join");
  await page.getByLabel("Work email").fill(email);
  await page.getByLabel("Full name").fill("Grace Graduate");
  await page.getByLabel("Bank or credit union").fill("Sample Credit Union");
  await page.getByRole("button", { name: "Create free account" }).click();
  await expect(page.getByRole("heading", { name: "Check your email." })).toBeVisible();
  await openEmailedLink(page, email);
  await page.getByRole("button", { name: "Start" }).click();

  for (let n = 1; n <= 4; n++) {
    await expect(page.getByRole("main").getByText(new RegExp(`^Lesson ${n} · `))).toBeVisible();
    await page.getByRole("main").getByRole("link", { name: "Start practice" }).first().click();
    await passPractice(page);
    if (n < 4) await page.getByRole("link", { name: `Start lesson ${n + 1}` }).click();
  }
  await page.getByRole("link", { name: "View your certificate" }).click();
  await expect(page.getByRole("heading", { name: "Course complete." })).toBeVisible();
  await expect(page.getByText("Grace Graduate")).toBeVisible();

  const [certificate] = await sql<{ id: string }>("select id from public.certificates where user_id = $1", [await userId(email)]);
  expect((await emailsTo(email)).map((m) => m.body.subject)).toEqual(["Your certificate for Your First Hour with AI at the Bank"]);
  const visitor = await (await browser.newContext()).newPage();
  await visitor.goto(`/verify/${certificate.id}`);
  await expect(visitor.getByRole("heading", { name: "This certificate is real." })).toBeVisible();
  await expect(visitor.getByText("Grace Graduate")).toBeVisible();

  await page.goto("/hub");
  await expect(page.getByText("4 earned")).toBeVisible();
  await expect(page.getByRole("link", { name: "Certificate" })).toBeVisible();
});
