import { expect, test } from "@playwright/test";
import { openCoach, ROUTES } from "./helpers";

const LESSON = "/learn/ai-foundations-for-bankers/summarize-and-verify";

test.describe("at phone width", () => {
  test.use({ viewport: { width: 390, height: 844 } });

  test("no page scrolls sideways", async ({ page }) => {
    for (const route of [...ROUTES, `${LESSON}/practice`]) {
      await page.goto(route);
      const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
      expect(overflow, route).toBeLessThanOrEqual(0);
    }
  });

  test("buttons and fields are at least 44px tall", async ({ page }) => {
    for (const route of ["/", "/join", "/sign-in", "/welcome", "/hub", `${LESSON}`, `${LESSON}/practice`, `${LESSON}/takeaway`, "/toolkit/credit-brief"]) {
      await page.goto(route);
      const small = await page.evaluate(() =>
        [...document.querySelectorAll<HTMLElement>("button, input:not([type=hidden]), textarea, select, a[class*='rounded-full']")]
          .filter((el) => { const r = el.getBoundingClientRect(); const s = getComputedStyle(el); return r.width > 0 && r.height > 0 && s.visibility !== "hidden" && !el.closest("[inert]") && !el.closest("[aria-hidden=true]") && r.height < 43.5; })
          .map((el) => `${el.tagName.toLowerCase()} "${(el.getAttribute("aria-label") ?? el.textContent ?? "").trim().slice(0, 30)}" ${Math.round(el.getBoundingClientRect().height)}px`));
      expect(small, route).toEqual([]);
    }
  });

  test("a lesson can be completed: watch, practice in the coach sheet, takeaway", async ({ page }) => {
    await page.goto(LESSON);
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
    await page.getByRole("link", { name: "Start practice" }).last().click();
    await expect(page).toHaveURL(`${LESSON}/practice`);

    // The sample document is readable while the coach is closed.
    await expect(page.getByRole("region", { name: "Sample document" })).toBeVisible();
    const opener = page.getByRole("button", { name: "Open the practice coach" });
    await expect(opener).toBeVisible();
    await expect(page.getByRole("textbox", { name: "Your request", exact: true })).not.toBeVisible();

    await openCoach(page);
    const sheet = page.getByRole("dialog", { name: "Practice coach" });
    await expect(sheet).toBeVisible();
    await expect(page.getByRole("textbox", { name: "Your request", exact: true })).toBeFocused();
    await page.getByRole("button", { name: "Send to coach" }).click();
    await expect(sheet.getByText("2 of 3 criteria met")).toBeVisible();

    // Closing returns to the document; Escape works too.
    await sheet.getByRole("button", { name: "Close", exact: true }).click();
    await expect(sheet).not.toBeVisible();
    await expect(opener).toBeFocused();
    await opener.click();
    await page.keyboard.press("Escape");
    await expect(page.getByRole("dialog")).toHaveCount(0);

    await opener.click();
    await page.getByRole("textbox", { name: "Your request", exact: true }).fill("Still too short.");
    await page.getByRole("button", { name: "Send to coach" }).click();
    await page.getByRole("button", { name: "Show a model answer" }).click();
    await page.getByRole("button", { name: "Send to coach" }).click();
    await expect(page.getByText("Practice passed: 3 of 3")).toBeVisible();
    await page.getByRole("complementary", { name: "Practice coach" }).getByRole("link", { name: "Go to your takeaway" }).click();
    await expect(page).toHaveURL(`${LESSON}/takeaway`);
    await expect(page.getByRole("region", { name: "What this saves you" })).toBeVisible();
  });

  test("the home page, search and a course page work", async ({ page }) => {
    await page.goto("/");
    await page.getByRole("searchbox").fill("letter");
    await page.getByRole("searchbox").press("Enter");
    await expect(page.getByRole("main").getByRole("listitem").first()).toBeVisible();
    await page.goto("/courses/ai-foundations-for-bankers");
    await expect(page.getByRole("link", { name: /Buy for/ })).toBeVisible();
    await expect(page.locator("details ol > li")).toHaveCount(10);
  });
});
