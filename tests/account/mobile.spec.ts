import { expect, test } from "@playwright/test";
import { openCoach } from "../e2e/helpers";
import { PAID, signUp, sql, userId } from "./helpers";

test.use({ viewport: { width: 390, height: 844 }, hasTouch: true });

test("at phone width: sign up, pay, finish a lesson and keep the tool", async ({ page }) => {
  const email = await signUp(page, { course: PAID, name: "Phone Learner" });
  await page.getByRole("button", { name: "Pay" }).click();
  await expect(page.getByRole("heading", { name: "Test checkout" })).toBeVisible();
  await page.getByRole("button", { name: "Pay" }).click();
  await expect(page.getByRole("heading", { name: /is yours/ })).toBeVisible();
  await page.getByRole("link", { name: "Start lesson 1" }).click();

  await expect(page).toHaveURL(new RegExp(`/learn/${PAID}/safe-inputs$`));
  await page.getByRole("link", { name: "Start practice" }).last().click();
  await openCoach(page);
  const sheet = page.getByRole("dialog", { name: "Practice coach" });
  for (let i = 0; i < 2; i++) {
    await page.getByRole("textbox", { name: "Your request", exact: true }).fill("Summarize this.");
    await page.getByRole("button", { name: "Send to coach" }).click();
    await expect(sheet.getByText(/criteria met\. Revise/).nth(i)).toBeVisible();
  }
  await sheet.getByRole("button", { name: "Show a model answer" }).click();
  await page.getByRole("button", { name: "Send to coach" }).click();
  await expect(sheet.getByText(/Practice passed/)).toBeVisible();
  await sheet.getByRole("link", { name: "Go to your takeaway" }).click();

  await expect(page.getByText("Saved to your toolkit.")).toBeVisible();
  expect(await sql("select tool_slug from public.toolkit where user_id = $1", [await userId(email)])).toEqual([{ tool_slug: "safe-inputs-card" }]);
  for (const path of ["/hub", `/toolkit/safe-inputs-card`, "/welcome"]) {
    await page.goto(path);
    expect(await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth), path).toBeLessThanOrEqual(0);
  }
});
