// F-027: after a lesson is done, Next opens the following lesson from the lesson card and from Robo's congratulation.
// docs/specs/F-027-next-lesson.md, SPEC.md §4.5.
import { test, expect, openApp, t, selectLesson } from "./fixtures.js";

const nextLabel = (page, i) => page.evaluate((k) => T("cardNext")(lessonData(k).title), i);

for (const lang of ["en", "ar"]) {
  test(`AC1-AC3: Mark challenge done shows Next, which opens the next lesson (${lang})`, async ({ page }) => {
    await openApp(page, lang === "ar" ? "/app.html#lang=ar" : "/app.html");
    const next = page.locator("#lessonCardNext");
    await expect(next).toBeHidden();
    await page.click("#lessonCardDone");
    await expect(next).toBeVisible();
    await expect(next).toHaveText(await nextLabel(page, 1));
    await expect(next).toBeFocused(); // focus moves from the done button to the next step
    await next.click();
    await expect(page.locator("#lessonSelect")).toHaveValue("1");
    expect(await page.inputValue("#code")).toBe(await page.evaluate(() => lessons[1].starterCode));
    await expect(next).toBeHidden(); // lesson 2 is not done yet
    await expect(page.locator("#code")).toBeFocused();
    await expect(page.locator("#stepState")).toHaveText(await page.locator("#lessonTitle").textContent());
  });
}

test("AC1: an already finished lesson shows Next on load, and a language switch relabels it", async ({ page }) => {
  await openApp(page);
  await page.click("#lessonCardDone");
  await openApp(page); // same context: progress is kept
  await expect(page.locator("#lessonCardNext")).toHaveText(await nextLabel(page, 1));
  await page.selectOption("#langSelect", "ar");
  await expect(page.locator("#lessonCardNext")).toHaveText(await nextLabel(page, 1));
});

test("AC4: after the last lesson, Next opens the Gallery", async ({ page }) => {
  await openApp(page);
  const last = await page.evaluate(() => lessons.length - 1);
  await selectLesson(page, last);
  await page.click("#lessonCardDone");
  await expect(page.locator("#lessonCardNext")).toHaveText(await t(page, "cardGallery"));
  await page.click("#lessonCardNext");
  await expect(page.locator('.learn .tab[data-tab="gallery"]')).toHaveAttribute("aria-selected", "true");
  await expect(page.locator('.learn .tab[data-tab="gallery"]')).toBeFocused();
  await expect(page.locator("#lessonSelect")).toHaveValue(String(last));
});

test.describe("Robo's congratulation", () => {
  test.use({ buddy: { toured: true } });

  test("AC5: offers Next lesson first and keeps Try it on as the secondary action", async ({ page }) => {
    await openApp(page);
    await page.click("#lessonCardDone"); // lesson 1 earns a badge
    const buttons = page.locator("#buddyActions button");
    await expect(buttons).toHaveCount(2);
    await expect(buttons.nth(0)).toHaveAttribute("data-tip", "next");
    await expect(buttons.nth(0)).toHaveText(await t(page, "tipNext"));
    await expect(buttons.nth(0)).toHaveClass(/\bprimary\b/);
    await expect(buttons.nth(1)).toHaveAttribute("data-tip", "customize");
    await expect(buttons.nth(1)).not.toHaveClass(/\bprimary\b/);
    await buttons.nth(0).click();
    await expect(page.locator("#lessonSelect")).toHaveValue("1");
    await expect(page.locator("#buddyBubble")).toBeHidden();
  });

  test("AC5: without a badge, the tip still offers Next lesson", async ({ page }) => {
    await openApp(page);
    await selectLesson(page, 1);
    await page.click("#lessonCardDone");
    await expect(page.locator("#buddyText")).toHaveText(await t(page, "tipDone"));
    await expect(page.locator('#buddyActions [data-tip="next"]')).toBeVisible();
    await expect(page.locator('#buddyActions [data-tip="customize"]')).toHaveCount(0);
  });
});
