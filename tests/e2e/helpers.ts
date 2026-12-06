import { expect, type Page } from "@playwright/test";

/** On a phone the practice coach is a sheet opened from a bar at the bottom of the screen. */
export async function openCoach(page: Page) {
  const opener = page.getByRole("button", { name: "Open the practice coach" });
  // The sheet exists only below the wide-screen layout. Decide by width, because the lesson may still be streaming in.
  if ((page.viewportSize()?.width ?? 1280) >= 1024) return;
  await expect(opener).toBeVisible();
  // The page may still be starting up when the first tap lands, so tap until the sheet is open.
  await expect(async () => {
    if (await opener.isVisible()) await opener.click();
    await expect(page.getByRole("dialog", { name: "Practice coach" })).toBeVisible({ timeout: 1000 });
  }).toPass();
}

export const ROUTES = [
  "/",
  "/courses/ai-foundations-for-bankers",
  "/courses/your-first-hour-with-ai",
  "/courses/ai-for-lenders",
  "/search?q=loan+package",
  "/search?q=zzzz",
  "/sources",
  "/join",
  "/join?course=ai-foundations-for-bankers",
  "/sign-in",
  "/welcome",
  "/hub",
  "/learn/ai-foundations-for-bankers/summarize-and-verify",
  "/learn/ai-foundations-for-bankers/summarize-and-verify/practice",
  "/learn/ai-foundations-for-bankers/summarize-and-verify/takeaway",
  "/learn/your-first-hour-with-ai/what-is-safe",
  "/toolkit/credit-brief",
  "/certificate/your-first-hour-with-ai",
  "/certificate/ai-foundations-for-bankers",
  "/verify/AIBI-0000-0000-0000",
  "/no-such-page",
];
