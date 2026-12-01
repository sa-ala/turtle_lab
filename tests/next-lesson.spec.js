// F-027: after a lesson is done, Next in the lesson card opens the following lesson (GAP-40: Robo no longer offers its own Next).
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
  await expect(page.locator("#sidePanel")).toBeVisible(); // F-033: the Gallery panel, focus on its heading
  await expect(page.locator("#panelTitle")).toBeFocused();
  await expect(page.locator("#lessonSelect")).toHaveValue(String(last));
});

// GAP-40: Robo's congratulation used to offer its own Next lesson, which stayed up after the card's Next and then skipped a lesson.
// The card owns moving on; Robo celebrates (and offers Try it on for a new badge), and a lesson change closes its tip.
test.describe("Robo's congratulation", () => {
  test.use({ buddy: { toured: true } });

  test("GAP-40: offers only Try it on for a new badge, never a Next lesson", async ({ page }) => {
    await openApp(page);
    await page.click("#lessonCardDone"); // lesson 1 earns a badge
    const buttons = page.locator("#buddyActions button");
    await expect(buttons).toHaveCount(1);
    await expect(buttons.nth(0)).toHaveAttribute("data-tip", "customize");
    await expect(buttons.nth(0)).not.toHaveClass(/\bprimary\b/); // F-031: secondary; the card's Next is the one green action
    await expect(page.locator('[data-tip="next"]')).toHaveCount(0);
  });

  test("GAP-40: the card's Next closes Robo's tip, so nothing can move the learner on a second time", async ({ page }) => {
    await openApp(page);
    await page.click("#lessonCardDone");
    await expect(page.locator("#buddyBubble")).toBeVisible();
    await page.click("#lessonCardNext");
    await expect(page.locator("#lessonSelect")).toHaveValue("1");
    await expect(page.locator("#buddyBubble")).toBeHidden();
  });

  test("GAP-40: without a badge, the tip has no buttons", async ({ page }) => {
    await openApp(page);
    await selectLesson(page, 1);
    await page.click("#lessonCardDone");
    await expect(page.locator("#buddyText")).toHaveText(await t(page, "tipDone"));
    await expect(page.locator("#buddyActions button")).toHaveCount(0);
  });
});
