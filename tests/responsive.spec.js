// F-026: phone and tablet flow. Phones get a lesson picker, a shorter code area and a jump to the drawing after a run;
// tablets put code beside the drawing. F-033: the rail is a bar along the bottom on phones; its Lessons button opens the lesson list. docs/specs/F-026-phone-tablet-flow.md, SPEC.md §11.2.
import { test, expect, openApp, runAndWait, t, selectLesson, setRunMode, clickLesson } from "./fixtures.js";

const BROKEN = "import turtle\nt = turtle.Turtle()\nfor i in range(4)\n    t.forward(50)\n";
const stageSeen = (page) => page.evaluate(() => { const r = document.getElementById("stage").getBoundingClientRect(); return (Math.min(r.bottom, innerHeight) - Math.max(r.top, 0)) / r.height; });
const scrollTop = (page) => page.evaluate(() => Math.round(scrollY));
const settle = (page) => page.waitForFunction(() => { const y = scrollY; return new Promise((ok) => setTimeout(() => ok(scrollY === y), 150)); });

for (const lang of ["en", "ar"]) {
  for (const [w, h] of [[390, 844], [800, 1000]]) {
    test(`AC1/AC2: lesson picker and Run on the first screen; Lessons in the bottom bar opens the list (${lang}, ${w} px)`, async ({ page }) => {
      await page.setViewportSize({ width: w, height: h });
      await openApp(page, lang === "ar" ? "/app.html#lang=ar" : "/app.html");
      await expect(page.locator("#lessonList")).toBeHidden();
      await expect(page.locator("#lessonSelect")).toBeVisible();
      expect((await page.locator("#runBtn").boundingBox()).y + 20).toBeLessThanOrEqual(h);
      const rail = await page.locator("#navRail").boundingBox();
      expect(rail.y + rail.height).toBeGreaterThan(h - 2); // a bar along the bottom
      expect(rail.width).toBeGreaterThan(w - 2);
      await page.click("#navLessons");
      await page.click('.learn .tab[data-tab="allLessonsPanel"]');
      await expect(page.locator("#lessonList")).toBeVisible();
      await expect(page.locator("#progressText")).toBeVisible();
      await page.locator('#lessonList .lesson[data-i="1"]').click();
      await expect(page.locator("#lessonSelect")).toHaveValue("1");
      await expect(page.locator("#lessonList")).toBeHidden(); // choosing a lesson closes the panel
      await selectLesson(page, 2);
    });
  }
}

test("AC1: a stored sidebar choice (tl.side.v1) is ignored since F-033 and left in place", async ({ page }) => {
  await page.addInitScript(() => localStorage.setItem("tl.side.v1", "1"));
  await page.setViewportSize({ width: 390, height: 844 });
  await openApp(page);
  await expect(page.locator("#lessonSelect")).toBeVisible();
  expect(await page.evaluate(() => localStorage.getItem("tl.side.v1"))).toBe("1");
});

for (const lang of ["en", "ar"]) {
  test(`AC3: after a drawing run the stage is in view; Back to code returns (${lang}, 390 px)`, async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await openApp(page, lang === "ar" ? "/app.html#lang=ar" : "/app.html");
    await expect(page.locator("#backToCode")).toBeHidden();
    expect(await stageSeen(page)).toBeLessThan(0.5);
    await runAndWait(page);
    await expect.poll(() => stageSeen(page)).toBeGreaterThanOrEqual(0.5);
    const back = page.locator("#backToCode");
    await expect(back).toBeVisible();
    await expect(back).toHaveText(await t(page, "backToCode"));
    await back.click();
    await settle(page);
    await expect(page.locator(".editwrap")).toBeInViewport();
    await expect(page.locator("#code")).toBeFocused();
    await expect(back).toBeHidden();
  });
}

test("AC3: editing the code hides Back to code", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await openApp(page);
  await runAndWait(page);
  await expect(page.locator("#backToCode")).toBeVisible();
  await page.locator("#code").press("End");
  await page.locator("#code").type(" ");
  await expect(page.locator("#backToCode")).toBeHidden();
});

test("AC4: no jump after an error, in Step mode, when the stage is already in view, or above 860 px", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await openApp(page);
  await page.fill("#code", BROKEN);
  await runAndWait(page);
  await settle(page);
  expect(await stageSeen(page)).toBeLessThan(0.5);
  await expect(page.locator("#backToCode")).toBeHidden();

  await page.fill("#code", "import turtle\nt = turtle.Turtle()\nt.forward(100)\n");
  await setRunMode(page, "step");
  await page.selectOption("#stepSpeed", "200");
  const before = await scrollTop(page);
  await runAndWait(page);
  await settle(page);
  expect(await scrollTop(page)).toBe(before);
  await expect(page.locator("#backToCode")).toBeHidden();

  await setRunMode(page, "normal");
  await page.locator(".canvas").evaluate((el) => el.scrollIntoView({ block: "start" }));
  const there = await scrollTop(page);
  await runAndWait(page);
  await settle(page);
  expect(Math.abs((await scrollTop(page)) - there), "only scroll anchoring, no jump").toBeLessThan(100);
  await expect(page.locator("#backToCode")).toBeHidden();

  await page.setViewportSize({ width: 1280, height: 720 });
  await page.evaluate(() => scrollTo(0, 0));
  await runAndWait(page);
  await settle(page);
  expect(await scrollTop(page)).toBe(0);
});

test("AC4: no jump while a program waits for input()", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await openApp(page);
  await page.fill("#code", 'import turtle\nt = turtle.Turtle()\nt.forward(50)\nname = input("Name?")\nprint(name)\n');
  const before = await scrollTop(page);
  const running = page.evaluate(() => run());
  await expect(page.locator("#inputRow")).toBeVisible();
  await page.waitForTimeout(300);
  await expect(page.locator("#backToCode")).toBeHidden();
  await expect(page.locator("#inputRow")).toBeInViewport(); // still at the code and the answer row
  await page.fill("#inputField", "Sam");
  await page.click("#inputSubmit");
  await running;
  await expect.poll(() => stageSeen(page)).toBeGreaterThanOrEqual(0.5); // once it finishes, the drawing is shown
});

test("AC5: with reduced motion the jump is instant", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.setViewportSize({ width: 390, height: 844 });
  await openApp(page);
  await runAndWait(page);
  expect(await stageSeen(page)).toBeGreaterThanOrEqual(0.5); // no waiting for a smooth scroll
});

for (const lang of ["en", "ar"]) {
  test(`AC6: at 1024 px code sits beside the drawing, whatever was stored (${lang})`, async ({ page }) => {
    await page.addInitScript(() => localStorage.setItem("tl.side.v1", "0"));
    await page.setViewportSize({ width: 1024, height: 768 });
    await openApp(page, lang === "ar" ? "/app.html#lang=ar" : "/app.html");
    const [ed, cv, stage] = await Promise.all([".editor", ".canvas", "#stage"].map((s) => page.locator(s).boundingBox()));
    expect(Math.abs(ed.y - cv.y), "drawing level with the editor").toBeLessThan(2);
    expect(lang === "ar" ? cv.x + cv.width <= ed.x + 1 : cv.x >= ed.x + ed.width - 1).toBe(true);
    expect(stage.y + stage.height).toBeLessThanOrEqual(768);
  });
}
