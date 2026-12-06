import { expect, test } from "@playwright/test";

test("a visitor goes from the home page to a course and a free preview", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("link", { name: /AI Foundations for Bankers/ }).first().click();
  await expect(page).toHaveURL(/\/courses\/ai-foundations-for-bankers$/);
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("AI Foundations for Bankers");
  const lessons = page.getByRole("list").filter({ has: page.getByText("Decide what is safe to put into an AI tool") }).last();
  await expect(page.locator("ol li")).toHaveCount(10);
  await expect(page.locator("ol li").first()).toContainText("9 min");
  await expect(page.locator("ol li").first().getByRole("link", { name: "Preview" })).toBeVisible();
  await expect(page.locator("ol li").nth(1).getByText("Included with purchase")).toBeAttached();
  await lessons.getByRole("link", { name: "Preview" }).first().click();
  await expect(page).toHaveURL(/\/learn\/ai-foundations-for-bankers\/safe-inputs$/);
});

test("search by task returns lessons, tools and playbooks", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("searchbox").fill("letter");
  await page.getByRole("searchbox").press("Enter");
  await expect(page).toHaveURL(/\/search\?q=letter/);
  const results = page.getByRole("main").getByRole("listitem");
  await expect(results.filter({ hasText: "Lesson" }).first()).toBeVisible();
  await expect(results.filter({ hasText: "Tool" }).first()).toBeVisible();
  await page.goto("/search?q=policy+template");
  await expect(page.getByRole("main").getByRole("listitem").filter({ hasText: "Playbook" }).first()).toBeVisible();
  await page.goto("/search?q=zzzzqqq");
  await expect(page.getByText(/Nothing matched/)).toBeVisible();
});

test("role filters change which courses are listed", async ({ page }) => {
  await page.goto("/");
  const catalog = page.locator("#courses");
  await expect(catalog.getByRole("link", { name: /AI for Lenders/ })).toBeVisible();
  await catalog.getByRole("button", { name: "Compliance and BSA" }).click();
  await expect(catalog.getByRole("link", { name: /AI for Compliance and BSA/ })).toBeVisible();
  await expect(catalog.getByRole("link", { name: /AI for Lenders/ })).toHaveCount(0);
  await catalog.getByRole("button", { name: "All" }).click();
  await expect(catalog.getByRole("link", { name: /AI for Lenders/ })).toBeVisible();
});

test("public pages, the sitemap and robots file load with no account", async ({ page, request }) => {
  for (const path of ["/", "/courses/your-first-hour-with-ai", "/courses/ai-for-lenders", "/sources", "/search", "/sign-in", "/join"]) {
    const response = await page.goto(path);
    expect(response?.status(), path).toBe(200);
  }
  const sitemap = await (await request.get("/sitemap.xml")).text();
  expect(sitemap).toContain("/courses/ai-foundations-for-bankers");
  expect(sitemap).toContain("/learn/ai-foundations-for-bankers/safe-inputs");
  expect(sitemap).not.toContain("/hub");
  expect(await (await request.get("/robots.txt")).text()).toContain("Disallow: /hub");
});

test("an unknown address shows the not-found page", async ({ page }) => {
  for (const path of ["/courses/no-such-course", "/learn/ai-foundations-for-bankers/no-such-lesson", "/no-such-page"]) {
    await page.goto(path);
    await expect(page.getByRole("heading", { name: "Page not found." }), path).toBeVisible();
  }
});

test("with email not connected, the playbook form says so and offers the files", async ({ page }) => {
  await page.goto("/#playbooks");
  await page.getByLabel("Work email").fill("ana@example.com");
  await page.getByRole("button", { name: "Send me all three" }).click();
  await expect(page.getByText(/Email is not connected in this demo, so nothing was sent/)).toBeVisible();
  await expect(page.getByRole("link", { name: "What never to paste into an AI tool" })).toHaveAttribute("href", "/downloads/playbooks/never-paste.pdf");
});
