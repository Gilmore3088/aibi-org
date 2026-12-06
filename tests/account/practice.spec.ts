import { expect, test } from "@playwright/test";
import { signUp, sql, userId } from "./helpers";

const BASE = "/learn/your-first-hour-with-ai/what-is-safe";

test("attempts are stored, and passing unlocks the takeaway and earns the tool", async ({ page }) => {
  const email = await signUp(page);
  const id = await userId(email);

  // Before passing, the takeaway sends the learner back to practice.
  await page.goto(`${BASE}/takeaway`);
  await expect(page).toHaveURL(`${BASE}/practice`);
  await expect(page.getByText("pass the practice in the coach panel to unlock your tool")).toBeVisible();

  await page.getByRole("textbox", { name: "Your request", exact: true }).fill("Summarize this.");
  await page.getByRole("button", { name: "Send to coach" }).click();
  await expect(page.getByText(/criteria met\. Revise your request/)).toBeVisible();
  let rows = await sql("select attempt_text, passed, scorer, jsonb_array_length(results) as n from public.attempts where user_id = $1 order by id", [id]);
  expect(rows).toHaveLength(1);
  expect(rows[0]).toMatchObject({ attempt_text: "Summarize this.", passed: false, scorer: "keyword" });
  expect(await sql("select 1 from public.lesson_progress where user_id = $1", [id])).toEqual([]);

  // The model answer is offered after two failed attempts.
  await page.getByRole("textbox", { name: "Your request", exact: true }).fill("Please summarize.");
  await page.getByRole("button", { name: "Send to coach" }).click();
  await page.getByRole("button", { name: "Show a model answer" }).click();
  await page.getByRole("button", { name: "Send to coach" }).click();
  await expect(page.getByText(/Practice passed/)).toBeVisible();

  rows = await sql("select passed from public.attempts where user_id = $1 order by id", [id]);
  expect(rows.map((r) => r.passed)).toEqual([false, false, true]);
  expect(await sql("select lesson_slug, completed_at is not null as done from public.lesson_progress where user_id = $1", [id])).toEqual([{ lesson_slug: "what-is-safe", done: true }]);
  expect(await sql("select tool_slug from public.toolkit where user_id = $1", [id])).toEqual([{ tool_slug: "starter-classification" }]);

  await page.getByRole("link", { name: "Go to your takeaway" }).first().click();
  await expect(page).toHaveURL(`${BASE}/takeaway`);
  await expect(page.getByText("Saved to your toolkit.")).toBeVisible();

  // The hub now shows the lesson done and the tool earned, and resumes at lesson 2.
  await page.goto("/hub");
  await expect(page.getByText("1 of 4 lessons")).toBeVisible();
  await expect(page.getByText("1 earned")).toBeVisible();
  await expect(page.getByRole("region", { name: "Continue learning" })).toContainText("Lesson 2 of 4");
});

test("a signed-out visitor cannot have an attempt scored or stored", async ({ page }) => {
  await page.goto(`${BASE}/practice`);
  await expect(page).toHaveURL(/sign-in/);
  const before = await sql<{ n: number }>("select count(*)::int as n from public.attempts");
  await page.goto(BASE); // the free preview is open
  await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
  expect(await sql<{ n: number }>("select count(*)::int as n from public.attempts")).toEqual(before);
});
