import { expect, test } from "@playwright/test";
import { openEmailedLink, signUp, sql, uniqueEmail, userId } from "./helpers";

test("signed-out visitors are sent to sign-in from account pages", async ({ page }) => {
  for (const path of ["/hub", "/toolkit/credit-brief", "/certificate/your-first-hour-with-ai", "/learn/your-first-hour-with-ai/what-is-safe/practice"]) {
    await page.goto(path);
    await expect(page, path).toHaveURL(new RegExp(`/sign-in\\?next=${encodeURIComponent(path).replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}`));
  }
  await expect(page.getByRole("heading", { name: "Sign in" })).toBeVisible();
});

test("public pages and free lesson previews need no account", async ({ page }) => {
  for (const path of ["/", "/courses/ai-foundations-for-bankers", "/sources", "/search?q=letter", "/learn/your-first-hour-with-ai/what-is-safe"]) {
    await page.goto(path);
    await expect(page, path).not.toHaveURL(/sign-in/);
  }
});

test("a new learner signs up with an emailed link and lands on setup", async ({ page }) => {
  const email = await signUp(page, { name: "Ana Example" });
  await expect(page).toHaveURL(/\/welcome/);
  await expect(page.getByRole("heading", { name: "You're in." })).toBeVisible();
  const [profile] = await sql("select full_name, institution, role from public.profiles where id = $1", [await userId(email)]);
  expect(profile).toEqual({ full_name: "Ana Example", institution: "First Sample Bank", role: "Compliance and BSA" });
});

test("setup answers are saved to the learner's profile", async ({ page }) => {
  const email = await signUp(page);
  await page.getByRole("button", { name: /Writing letters and emails/ }).click();
  await page.getByRole("spinbutton").fill("7.5");
  await page.getByRole("button", { name: "Start" }).click();
  await expect(page).toHaveURL(/\/learn\/your-first-hour-with-ai\/what-is-safe$/);
  const [profile] = await sql("select focus_task, weekly_hours::float as weekly_hours from public.profiles where id = $1", [await userId(email)]);
  expect(profile).toEqual({ focus_task: "Writing letters and emails", weekly_hours: 7.5 });
});

test("a returning learner signs in, sees their own hub, and signs out", async ({ page }) => {
  const email = await signUp(page, { name: "Ben Returning" });
  await page.getByRole("link", { name: "Skip" }).click();
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Welcome back, Ben");
  await page.getByRole("button", { name: "Sign out" }).click();
  await expect(page).toHaveURL(/\/$/);
  await page.goto("/hub");
  await expect(page).toHaveURL(/sign-in/);

  await page.getByLabel("Work email").fill(email);
  await page.getByRole("button", { name: "Email me a link" }).click();
  await expect(page.getByRole("heading", { name: "Check your email." })).toBeVisible();
  await openEmailedLink(page, email);
  await expect(page).toHaveURL(/\/hub$/);
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Welcome back, Ben");
});

test("a sign-in link works only once", async ({ page, context }) => {
  const email = uniqueEmail("once");
  await page.goto("/sign-in");
  await page.getByLabel("Work email").fill(email);
  await page.getByRole("button", { name: "Email me a link" }).click();
  await expect(page.getByRole("heading", { name: "Check your email." })).toBeVisible();
  const link = await (await fetch(`http://127.0.0.1:54329/__test/link?email=${encodeURIComponent(email)}`)).json();
  const address = `${link.redirect}&token_hash=${link.token_hash}&type=email`;
  await page.goto(address);
  await expect(page).toHaveURL(/\/hub$/);
  await context.clearCookies();
  await page.goto(address);
  await expect(page).toHaveURL(/sign-in\?error=link/);
  await expect(page.getByText(/expired or was already used/)).toBeVisible();
});

test("an invalid email is refused before anything is sent", async ({ page }) => {
  await page.goto("/sign-in");
  await page.getByLabel("Work email").fill("not-an-email");
  await page.locator("form").evaluate((form: HTMLFormElement) => { form.noValidate = true; });
  await page.getByRole("button", { name: "Email me a link" }).click();
  await expect(page.getByText("Enter a valid email address.")).toBeVisible();
});

test("one learner cannot see another learner's progress", async ({ page, browser }) => {
  const ana = await signUp(page, { name: "Ana Private" });
  await sql("insert into public.lesson_progress (user_id, course_slug, lesson_slug, practice_passed_at, completed_at) values ($1, 'your-first-hour-with-ai', 'what-is-safe', now(), now())", [await userId(ana)]);
  await page.goto("/hub");
  await expect(page.getByText("1 of 4 lessons")).toBeVisible();

  const other = await (await browser.newContext()).newPage();
  await signUp(other, { name: "Cy Other" });
  await other.goto("/hub");
  await expect(other.getByText("0 of 4 lessons")).toBeVisible();
  await expect(other.getByText("0 earned")).toBeVisible();
});
