import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";
import { openCoach, ROUTES } from "./helpers";

const LESSON = "/learn/ai-foundations-for-bankers/summarize-and-verify";
const scan = (page: import("@playwright/test").Page) => new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"]).analyze();
const summary = (violations: Awaited<ReturnType<typeof scan>>["violations"]) => violations.map((v) => `${v.impact} ${v.id}: ${v.nodes[0]?.target.join(" ")}`);

for (const route of ROUTES) {
  test(`no accessibility violations on ${route}`, async ({ page }) => {
    await page.goto(route);
    await expect(page.locator("h1").first()).toBeVisible();
    expect(summary((await scan(page)).violations)).toEqual([]);
  });
}

test("no accessibility violations in the coach after a scored attempt", async ({ page }) => {
  await page.goto(`${LESSON}/practice`);
  await openCoach(page);
  await page.getByRole("button", { name: "Send to coach" }).click();
  await expect(page.getByText("2 of 3 criteria met")).toBeVisible();
  expect(summary((await scan(page)).violations)).toEqual([]);
});

test("no accessibility violations after the playbook form reports back", async ({ page }) => {
  await page.goto("/#playbooks");
  await page.getByRole("button", { name: "Send me all three" }).click();
  await expect(page.getByText("Enter a valid email address.")).toBeVisible();
  expect(summary((await scan(page)).violations)).toEqual([]);
});

test("every page has one main heading, a main landmark and a title", async ({ page }) => {
  for (const route of ROUTES) {
    await page.goto(route);
    await expect(page.locator("h1"), route).toHaveCount(1);
    await expect(page.locator("main"), route).toHaveCount(1);
    expect(await page.title(), route).not.toBe("");
    expect(await page.locator("html").getAttribute("lang"), route).toBe("en");
  }
});

test("the practice flow works with the keyboard alone", async ({ page, isMobile }) => {
  test.skip(Boolean(isMobile), "keyboard use is tested at desktop width");
  await page.goto(`${LESSON}/practice`, { waitUntil: "networkidle" });
  const box = page.getByRole("textbox", { name: "Your request", exact: true });
  await box.focus();
  await page.keyboard.press("ControlOrMeta+a");
  await page.keyboard.type("Summarize this.");
  await page.keyboard.press("Tab");
  await expect(page.getByRole("button", { name: "Send to coach" })).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(page.getByText(/criteria met\. Revise/)).toBeVisible();
  // Page controls on the sample document are reachable and operable by keyboard.
  const next = page.getByRole("region", { name: "Sample document" }).getByRole("button", { name: "Next" });
  await next.focus();
  await page.keyboard.press("Enter");
  await expect(page.getByRole("region", { name: "Sample document" }).getByText(/^Page \d+$/)).toBeVisible();
});

test("focus is visible on links and buttons", async ({ page, isMobile }) => {
  test.skip(Boolean(isMobile), "focus rings are checked at desktop width");
  await page.goto("/");
  await page.keyboard.press("Tab");
  const outline = await page.evaluate(() => { const el = document.activeElement as HTMLElement; const s = getComputedStyle(el); return { width: parseFloat(s.outlineWidth), style: s.outlineStyle }; });
  expect(outline.style).not.toBe("none");
  expect(outline.width).toBeGreaterThanOrEqual(2);
});

test("form labels stay correct after moving between lessons without a full page load", async ({ page, isMobile }) => {
  test.skip(Boolean(isMobile), "the outline links used here are shown on wide screens");
  // The app keeps recently visited pages in memory. Their fields must not share ids with the page on screen.
  await page.goto(LESSON, { waitUntil: "networkidle" });
  await page.getByRole("main").getByRole("link", { name: "Start practice" }).first().click();
  await expect(page).toHaveURL(`${LESSON}/practice`);
  await page.getByRole("complementary", { name: "Course outline" }).getByRole("link", { name: /Draft a customer or member letter/ }).click();
  await page.getByRole("main").getByRole("link", { name: "Start practice" }).first().click();
  await expect(page).toHaveURL(/draft-a-letter\/practice$/);
  const box = page.getByRole("textbox", { name: "Your request", exact: true });
  await expect(box).toHaveCount(1);
  await box.fill("Summarize this.");
  await page.getByRole("button", { name: "Send to coach" }).click();
  await expect(page.getByText(/criteria met\. Revise/)).toBeVisible();
  expect(summary((await scan(page)).violations)).toEqual([]);
});
