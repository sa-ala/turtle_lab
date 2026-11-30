// F-031: the completion moment lives in the lesson card: a win line (the announcement), a short star burst from the done
// button, Robo's Try it on as a secondary action, and toasts as a light chip. docs/specs/F-031-completion-moment.md.
import { test, expect, openApp, t, selectLesson } from "./fixtures.js";

for (const lang of ["en", "ar"]) {
  test(`AC1: Mark challenge done shows the win line in the card, not a toast (${lang})`, async ({ page }) => {
    await openApp(page, lang === "ar" ? "/app.html#lang=ar" : "/app.html");
    const win = page.locator("#lessonCardWin");
    await expect(win).toBeHidden(); // empty until a completion
    await expect(win).toHaveAttribute("role", "status");
    await page.click("#lessonCardDone");
    await expect(win).toBeVisible();
    await expect(win).toHaveText(await t(page, "complete"));
    await expect(page.locator("#toast")).not.toHaveText(await t(page, "complete"));
  });
}

test("AC1: the win line belongs to the lesson just completed and clears on a lesson change", async ({ page }) => {
  await openApp(page);
  await page.click("#lessonCardDone");
  await expect(page.locator("#lessonCardWin")).toBeVisible();
  await page.click("#lessonCardNext");
  await expect(page.locator("#lessonCardWin")).toBeHidden();
  await selectLesson(page, 0); // back to the finished lesson: Done!, but no fresh celebration
  await expect(page.locator("#lessonCardDone")).toHaveText(await t(page, "cardDone"));
  await expect(page.locator("#lessonCardWin")).toBeHidden();
});

test("AC1: completing from the Challenges tab also fills the card's win line", async ({ page }) => {
  await openApp(page);
  await page.click('.learn .tab[data-tab="challenge"]');
  await page.click("#done");
  await expect(page.locator("#lessonCardWin")).toHaveText(await t(page, "complete"));
});

test("AC2: a short star burst from the done button, then it is gone", async ({ page }) => {
  await openApp(page);
  await page.click("#lessonCardDone");
  const burst = page.locator(".lcActions .lcBurst span");
  await expect(burst).toHaveCount(7);
  await expect(page.locator("#lessonCardDone")).toHaveClass(/\bpop\b/);
  await expect(page.locator(".lcBurst")).toHaveAttribute("aria-hidden", "true");
  await expect(page.locator(".lcBurst")).toHaveCount(0, { timeout: 3000 });
});

test("AC2: with reduced motion there is no burst and no pop animation", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await openApp(page);
  await page.click("#lessonCardDone");
  await expect(page.locator("#lessonCardWin")).toBeVisible();
  await expect(page.locator(".lcBurst")).toHaveCount(0);
  expect(await page.locator("#lessonCardDone").evaluate((el) => getComputedStyle(el).animationName)).toBe("none");
});

test.describe("Robo", () => {
  test.use({ buddy: { toured: true } });
  test("AC3: Try it on is a secondary button, so Next is the one green action", async ({ page }) => {
    await openApp(page);
    await page.click("#lessonCardDone"); // lesson 1 earns a badge
    const tryOn = page.locator('#buddyActions [data-tip="customize"]');
    await expect(tryOn).toBeVisible();
    await expect(tryOn).not.toHaveClass(/\bprimary\b/);
    await expect(page.locator(".primary:visible")).toHaveCount(2); // Run and the card's Next
  });
});

test("AC4: toasts are a light chip in light mode and black with a white edge in high contrast", async ({ page }) => {
  await openApp(page);
  const bg = () => page.locator("#toast").evaluate((el) => getComputedStyle(el).backgroundColor);
  expect(await bg()).toBe("rgb(255, 255, 255)");
  await page.click("#hc");
  await expect.poll(bg).toBe("rgb(0, 0, 0)"); // after the .2s transition
  expect(await page.locator("#toast").evaluate((el) => getComputedStyle(el).color)).toBe("rgb(255, 255, 255)");
});
