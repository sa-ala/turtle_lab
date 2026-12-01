// F-030: fewer equal choices. One success message per run, one name for finishing a lesson, a zoom reset that says
// what it resets. Teacher & Parent and My Projects moved from a More menu to the rail's Help and Projects panels (F-033).
// docs/specs/F-030-fewer-choices.md.
import { test, expect, openApp, runAndWait, t, openLearnTab } from "./fixtures.js";

test("AC1: a run shows one success message: the card nudge while the lesson is open, else the banner", async ({ page }) => {
  await openApp(page);
  await runAndWait(page);
  await expect(page.locator("#lessonCardNudge")).toBeVisible();
  await expect(page.locator("#debugInfo")).toBeHidden();
  await expect(page.locator("#err")).toHaveText(await t(page, "successErr"));
  await expect(page.locator("#out")).toHaveText(await t(page, "noPrint")); // lesson 1 prints nothing
  await page.click("#lessonCardDone");
  await runAndWait(page);
  await expect(page.locator("#lessonCardNudge")).toBeHidden();
  await expect(page.locator("#debugInfo")).toHaveText(await t(page, "success"));
});

test("AC1: Output holds only the program's own output, in both languages", async ({ page }) => {
  await openApp(page);
  await page.fill("#code", "print('hi')\nprint(2 + 3)\n");
  await runAndWait(page);
  await expect(page.locator("#out")).toHaveText("hi\n5");
  await page.fill("#code", "x = 1\n");
  await runAndWait(page);
  await page.selectOption("#langSelect", "ar");
  await expect(page.locator("#out")).toHaveText(await t(page, "noPrint")); // re-translated
});

test("AC2: the Challenges tab uses the same Mark challenge done, and there is no other name for it", async ({ page }) => {
  await openApp(page);
  await openLearnTab(page, "challenge");
  const done = page.locator("#done");
  await expect(done).toHaveText(await t(page, "cardMark"));
  await expect(done).not.toHaveClass(/\bprimary\b/);
  await expect(done).toHaveAttribute("aria-pressed", "false");
  await expect(page.getByText(/I did it/)).toHaveCount(0);
  await done.click();
  await expect(page.locator("#done")).toHaveText(await t(page, "cardDone"));
  await expect(page.locator("#done")).toHaveAttribute("aria-pressed", "true");
  await expect(page.locator("#lessonCardDone")).toHaveText(await t(page, "cardDone"));
  await expect(page.locator("#progressText")).toContainText("1");
  await page.click("#done"); // a second press changes nothing
  expect(await page.evaluate(() => progress.size)).toBe(1);
});

for (const lang of ["en", "ar"]) {
  test(`AC3: the zoom reset is named for zoom and rests disabled at 100% (${lang})`, async ({ page }) => {
    await openApp(page, lang === "ar" ? "/app.html#lang=ar" : "/app.html");
    const reset = page.locator("#zoomReset");
    await expect(reset).toHaveText(await t(page, "zoomResetShort"));
    await expect(reset).toHaveAttribute("title", await t(page, "zoomReset"));
    await expect(reset).toBeDisabled();
    await page.click("#zoomIn");
    await expect(reset).toBeEnabled();
    await reset.click();
    await expect(page.locator("#zoomLabel")).toHaveText("100%");
    await expect(reset).toBeDisabled();
  });

  test(`AC4 (F-033): Teacher & Parent and My Projects are one rail press away (${lang})`, async ({ page }) => {
    await openApp(page, lang === "ar" ? "/app.html#lang=ar" : "/app.html");
    await page.click("#navHelp");
    await expect(page.locator(".learn .tab:visible")).toHaveCount(2);
    await expect(page.locator('.learn .tab[data-tab="teacher"]')).toHaveText(await t(page, "teacherTab"));
    await openLearnTab(page, "teacher");
    await expect(page.locator("#teacher")).toBeVisible();
    await page.click("#navProjects");
    await expect(page.locator(".learnTabs")).toBeHidden(); // one area, no tab row
    await expect(page.locator("#projects")).toBeVisible();
    await expect(page.locator("#panelTitle")).toHaveText(await t(page, "navProjects"));
  });
}
