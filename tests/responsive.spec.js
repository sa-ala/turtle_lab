// F-026 / F-033: phone and tablet flow. Phones read in the order of the loop (lesson, code, the Run row, the drawing, Output) with a
// bottom bar of Lessons, Code and drawing, and More; the F-026 jump to the drawing is gone. Tablets put code beside the drawing.
// docs/specs/F-033-girih-workbench.md, SPEC.md §11.2.
import { test, expect, openApp, runAndWait, t, selectLesson } from "./fixtures.js";

const BROKEN = "import turtle\nt = turtle.Turtle()\nfor i in range(4)\n    t.forward(50)\n";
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

const box = (page, sel) => page.locator(sel).boundingBox();
const before = (page, a, b) => page.evaluate(([a, b]) => !!(document.querySelector(a).compareDocumentPosition(document.querySelector(b)) & Node.DOCUMENT_POSITION_FOLLOWING), [a, b]);

for (const lang of ["en", "ar"]) {
  for (const [w, h] of [[390, 844], [800, 1000]]) {
    test(`F-033 phone: code, the Run row under it, the drawing under that with the turtle's start on the first screen, then Output (${lang}, ${w} px)`, async ({ page }) => {
      await page.setViewportSize({ width: w, height: h });
      await openApp(page, lang === "ar" ? "/app.html#lang=ar" : "/app.html");
      const [code, run, stage, out, bar] = await Promise.all([".editwrap", "#runBtn", "#stage", "#out", "#navRail"].map((s) => box(page, s)));
      expect(run.y, "Run under the code").toBeGreaterThanOrEqual(code.y + code.height - 1);
      expect(stage.y, "drawing under the Run row").toBeGreaterThan(run.y + run.height);
      expect(stage.y + stage.height / 2, "the turtle's start is above the bottom bar").toBeLessThan(bar.y);
      expect(out.y, "Output under the drawing").toBeGreaterThan(stage.y + stage.height);
      const runRow = await box(page, ".editor .actions");
      expect(runRow.height, "one Run row").toBeLessThan(64);
      expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(w);
      expect(await before(page, "#code", "#runBtn"), "focus order matches: code, then Run").toBe(true);
      expect(await before(page, "#stage", "#out"), "focus order matches: drawing, then Output").toBe(true);
      await expect(page.locator("#backToCode")).toHaveCount(0); // F-026's Back to code is gone
    });
  }
}

test("F-033 phone: a run never scrolls the page (no jump), in Normal mode, after an error and while input() waits", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await openApp(page);
  const y = () => page.evaluate(() => Math.round(scrollY));
  await runAndWait(page);
  await settle(page);
  expect(await y()).toBe(0);
  await page.fill("#code", BROKEN);
  await runAndWait(page);
  await settle(page);
  expect(await y()).toBe(0);
  await page.fill("#code", 'import turtle\nt = turtle.Turtle()\nt.forward(50)\nname = input("Name?")\nprint(name)\n');
  const running = page.evaluate(() => run());
  await expect(page.locator("#inputRow")).toBeVisible();
  await page.fill("#inputField", "Sam");
  await page.click("#inputSubmit");
  await running;
  await expect(page.locator("#out")).toContainText("Sam");
});

test("F-033 phone: the layout follows the width both ways (Run row and Output move back beside the code on wide screens)", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await openApp(page);
  expect(await before(page, "#code", "#runBtn")).toBe(true);
  await page.setViewportSize({ width: 1280, height: 800 });
  await expect.poll(() => before(page, "#runBtn", "#code")).toBe(true);
  await expect(page.locator(".editor .editorResults")).toHaveCount(1);
  const [code, run, stage] = await Promise.all([".editwrap", "#runBtn", "#stage"].map((s) => box(page, s)));
  expect(run.y).toBeLessThan(code.y);
  expect(Math.abs(stage.y - code.y)).toBeLessThan(80); // code beside the drawing again
  await runAndWait(page);
  await expect(page.locator("#out")).toBeVisible();
});

for (const lang of ["en", "ar"]) {
  test(`F-033 phone: the bottom bar is Lessons, Code and drawing, More; More holds the other sections and High contrast (${lang})`, async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await openApp(page, lang === "ar" ? "/app.html#lang=ar" : "/app.html");
    const shown = await page.locator("#navRail button:visible").evaluateAll((els) => els.map((e) => e.id));
    expect(shown).toEqual(["navLessons", "navWork", "navMore"]);
    await expect(page.locator("#navWork")).toHaveText(await t(page, "navWork"));
    await expect(page.locator("#navMore")).toHaveText(await t(page, "navMore"));
    await expect(page.locator("#navWork")).toHaveAttribute("aria-current", "true");

    await page.click("#navMore");
    await expect(page.locator("#navMore")).toHaveAttribute("aria-expanded", "true");
    const items = page.locator("#navMoreMenu [role^=menuitem]");
    await expect(items).toHaveText([await t(page, "navGallery"), await t(page, "navProjects"), await t(page, "navHelp"), await t(page, "navBadges"), await t(page, "contrast")]);
    await expect(items.first()).toBeFocused();
    const menu = await box(page, "#navMoreMenu"), bar = await box(page, "#navRail");
    expect(menu.y + menu.height).toBeLessThanOrEqual(bar.y); // opens above the bar
    await page.keyboard.press("Escape");
    await expect(page.locator("#navMoreMenu")).toBeHidden();
    await expect(page.locator("#navMore")).toBeFocused();

    await page.click("#navMore");
    await page.click('#navMoreMenu [data-panel="gallery"]');
    await expect(page.locator("#gallery")).toBeVisible();
    await expect(page.locator("#panelTitle")).toBeFocused();
    await expect(page.locator("#panelTitle")).toHaveText(await t(page, "navGallery"));
    await expect(page.locator("#navMore")).toHaveClass(/current/);
    await expect(page.locator("#navWork")).not.toHaveAttribute("aria-current", "true");
    await page.keyboard.press("Escape");
    await expect(page.locator("#sidePanel")).toBeHidden();
    await expect(page.locator("#navMore")).toBeFocused(); // the hidden Gallery rail button cannot take focus back
    await expect(page.locator("#navWork")).toHaveAttribute("aria-current", "true");

    await page.click("#navMore");
    await page.click("#moreHc");
    await expect(page.locator("body")).toHaveClass(/\bhc\b/);
    await page.click("#navMore");
    await expect(page.locator("#moreHc")).toHaveAttribute("aria-checked", "true");
    await expect(page.locator("#hc")).toHaveAttribute("aria-pressed", "true");
    await page.click("#moreHc");
    await expect(page.locator("body")).not.toHaveClass(/\bhc\b/);
  });
}

test("F-033 phone: Code and drawing closes the open panel and brings the code to the top (instant with reduced motion)", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.setViewportSize({ width: 390, height: 844 });
  await openApp(page);
  await page.click("#navLessons");
  await expect(page.locator("#sidePanel")).toBeVisible();
  await expect(page.locator("#navLessons")).toHaveClass(/current/);
  await page.click("#navWork");
  await expect(page.locator("#sidePanel")).toBeHidden();
  expect(Math.abs((await box(page, ".editor")).y)).toBeLessThan(2);
  await expect(page.locator("#navWork")).toHaveAttribute("aria-current", "true");
  await expect(page.locator("#stage")).toBeInViewport();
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
