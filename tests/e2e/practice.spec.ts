import { expect, test } from "@playwright/test";
import { openCoach } from "./helpers";

const PRACTICE = "/learn/ai-foundations-for-bankers/summarize-and-verify/practice";

test("the criteria are shown before the learner writes anything", async ({ page }) => {
  await page.goto(PRACTICE);
  const criteria = page.getByRole("main").getByRole("list").filter({ hasText: "Uses de-identified data" });
  await expect(page.getByRole("heading", { name: "The coach checks three things" })).toBeVisible();
  await expect(criteria.getByRole("listitem")).toHaveText([/Uses de-identified data/, /Sets the reader and structure/, /Makes figures traceable/]);
});

test("the sample document is labelled fictional and can be paged through", async ({ page }) => {
  await page.goto(PRACTICE);
  const doc = page.getByRole("region", { name: "Sample document" });
  await expect(doc.getByText("Fictional data")).toBeVisible();
  await expect(doc.getByText(/fictional/i).last()).toBeVisible();
  const label = doc.getByText(/^Page \d+$/);
  const first = await label.textContent();
  await doc.getByRole("button", { name: "Next" }).click();
  await expect(label).not.toHaveText(first!);
  await doc.getByRole("button", { name: "Previous" }).click();
  await expect(label).toHaveText(first!);
  while (await doc.getByRole("button", { name: "Next" }).isEnabled()) await doc.getByRole("button", { name: "Next" }).click();
  await expect(doc.getByRole("button", { name: "Next" })).toBeDisabled();
});

test("an over-long attempt is refused with a clear message", async ({ page }) => {
  await page.goto(PRACTICE);
  await openCoach(page);
  await page.getByRole("textbox", { name: "Your request", exact: true }).fill("x".repeat(4001));
  await page.getByRole("button", { name: "Send to coach" }).click();
  await expect(page.getByText("That is longer than 4,000 characters. Shorten it and send it again.")).toBeVisible();
});
