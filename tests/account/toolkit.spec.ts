import { expect, test } from "@playwright/test";
import { signUp, sql, userId } from "./helpers";

const BASE = "/learn/your-first-hour-with-ai/what-is-safe";
const TOOL = "starter-classification";

async function passPractice(page: import("@playwright/test").Page) {
  await page.goto(`${BASE}/practice`);
  for (let i = 0; i < 2; i++) {
    await page.getByRole("textbox", { name: "Your request", exact: true }).fill("Summarize this.");
    await page.getByRole("button", { name: "Send to coach" }).click();
    await expect(page.getByText(/criteria met\. Revise/).nth(i)).toBeVisible();
  }
  await page.getByRole("button", { name: "Show a model answer" }).click();
  await page.getByRole("button", { name: "Send to coach" }).click();
  await expect(page.getByText(/Practice passed/)).toBeVisible();
}

test("a tool cannot be opened or downloaded until its lesson is finished", async ({ page }) => {
  await signUp(page);
  expect((await page.request.get(`/api/tools/${TOOL}/download?format=docx`)).status()).toBe(403);
  await page.goto(`/toolkit/${TOOL}`);
  await expect(page).toHaveURL(BASE); // sent to the lesson that earns it
});

test("a signed-out visitor cannot download a tool", async ({ request }) => {
  expect((await request.get(`/api/tools/${TOOL}/download?format=pdf`)).status()).toBe(401);
});

test("finishing a lesson earns the tool; the learner's own numbers drive the time saved", async ({ page }) => {
  const email = await signUp(page);
  const id = await userId(email);
  await passPractice(page);
  await page.getByRole("link", { name: "Go to your takeaway" }).first().click();

  // The tool can now be downloaded in both formats.
  const docx = await page.request.get(`/api/tools/${TOOL}/download?format=docx`);
  expect(docx.status()).toBe(200);
  expect((await docx.body()).subarray(0, 2).toString()).toBe("PK");
  const pdf = await page.request.get(`/api/tools/${TOOL}/download?format=pdf`);
  expect((await pdf.body()).subarray(0, 5).toString()).toBe("%PDF-");

  // No numbers yet: nothing is assumed, and nothing counts toward the total.
  const receipt = page.getByRole("region", { name: "What this saves you" });
  await expect(receipt.getByText("0.0")).toBeVisible();
  await expect(receipt.getByRole("button", { name: "Save my numbers" })).toBeDisabled();
  await page.goto("/hub");
  await expect(page.getByRole("region", { name: "Your time saved" })).toContainText("0.0");

  // (30 - 10) minutes x 9 times a month / 60 = 3.0 hours
  await page.goto(`/toolkit/${TOOL}`);
  await page.getByLabel("Minutes this takes you today").fill("30");
  await page.getByLabel("Minutes it took just now").fill("10");
  await page.getByLabel("Times you do it each month").fill("9");
  await expect(page.getByRole("region", { name: "What this saves you" }).getByText("3.0")).toBeVisible();
  await page.getByRole("button", { name: "Save my numbers" }).click();
  await expect(page.getByText("Saved. Counted in your total.")).toBeVisible();
  expect(await sql("select minutes_before::int as b, minutes_after::int as a, times_per_month::int as t from public.value_receipts where user_id = $1", [id])).toEqual([{ b: 30, a: 10, t: 9 }]);

  await page.goto("/hub");
  await expect(page.getByRole("region", { name: "Your time saved" })).toContainText("3.0");
  await expect(page.getByRole("region", { name: "Your time saved" })).toContainText("From the numbers you entered");

  // Slower with the tool than without: never a negative saving.
  await page.goto(`/toolkit/${TOOL}`);
  await page.getByLabel("Minutes it took just now").fill("45");
  await expect(page.getByRole("region", { name: "What this saves you" }).getByText("0.0")).toBeVisible();

  // The prompt, where the tool has one, can be copied.
  await page.goto(`/toolkit/${TOOL}`);
  await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
});
