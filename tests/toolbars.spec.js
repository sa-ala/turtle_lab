// F-025: calmer first screen. Slim header; Copy code and Export .py in the More menu; XY, Pointer and Save PNG in the Tools menu.
// docs/specs/F-025-calmer-first-screen.md, SPEC.md §3.3.
import { test, expect, openApp, runAndWait, t, menuClick } from "./fixtures.js";

const inside = (box, vw, vh) => box.x >= 0 && box.y >= 0 && box.x + box.width <= vw && box.y + box.height <= vh;
const centers = (page, sels) => page.evaluate((s) => s.map((q) => { const r = document.querySelector(q).getBoundingClientRect(); return Math.round(r.top + r.height / 2); }), sels);

for (const lang of ["en", "ar"]) {
  for (const [w, h] of [[1280, 720], [1440, 900]]) {
    test(`AC1-AC3: slim header, editor bar and one-row drawing controls (${lang}, ${w} px)`, async ({ page }) => {
      await page.setViewportSize({ width: w, height: h });
      await openApp(page, lang === "ar" ? "/app.html#lang=ar" : "/app.html");
      expect((await page.locator("header").boundingBox()).height).toBeLessThanOrEqual(72);
      await expect(page.locator("#homeLink")).toHaveAttribute("href", "index.html");
      for (const id of ["#runBtn", "#stopTop", "#runMode", "#resetBtn", "#examples", "#moreBtn"]) await expect(page.locator(id)).toBeVisible();
      for (const id of ["#copyBtn", "#pyBtn", "#coordToggle", "#pointerToggle", "#pngBtn"]) await expect(page.locator(id)).toBeHidden();
      const rows = new Set(await centers(page, ["#zoomOut", "#zoomIn", "#zoomReset", "#clearBtn", "#toolsBtn"]));
      expect(rows.size, "drawing controls on one row").toBe(1);
      await expect(page.locator("#lessonCard")).toBeInViewport();
      await expect(page.locator("#runBtn")).toBeInViewport();
    });
  }
}

test("AC2: Copy code and Export .py work from the More menu", async ({ page, context }) => {
  await context.grantPermissions(["clipboard-read", "clipboard-write"]);
  await openApp(page);
  await menuClick(page, "#copyBtn");
  await expect(page.locator("#toast")).toHaveText(await t(page, "codeCopied"));
  await expect(page.locator("#moreMenu")).toBeHidden();
  await expect(page.locator("#moreBtn")).toBeFocused();
  const download = page.waitForEvent("download");
  await menuClick(page, "#pyBtn");
  expect((await download).suggestedFilename()).toMatch(/\.py$/);
});

test("AC3/AC4: XY and Pointer are checkable, persist, and light the Tools indicator; Save PNG works", async ({ page }) => {
  await openApp(page);
  await expect(page.locator("#toolsBtn")).toHaveAttribute("aria-label", "Drawing tools");
  await menuClick(page, "#coordToggle");
  await expect(page.locator("#coordToggle")).toHaveAttribute("aria-checked", "true");
  await expect(page.locator("#toolsBtn")).toHaveClass(/\bon\b/);
  await expect(page.locator("#toolsBtn")).toHaveAttribute("aria-label", "Drawing tools, 1 on");
  await menuClick(page, "#pointerToggle");
  await expect(page.locator("#toolsBtn")).toHaveAttribute("aria-label", "Drawing tools, 2 on");
  await openApp(page); // same context: storage is kept
  await expect(page.locator("#coordToggle")).toHaveAttribute("aria-checked", "true");
  await expect(page.locator("#pointerToggle")).toHaveAttribute("aria-checked", "true");
  await page.selectOption("#langSelect", "ar");
  await expect(page.locator("#toolsBtn")).toHaveAttribute("aria-label", "أدوات الرسم، 2 مفعّلة");
  await expect(page.locator("#moreBtn")).toHaveText(await t(page, "moreMenu"));
  await expect(page.locator("#moreBtn")).toHaveAttribute("aria-label", await t(page, "moreMenuName"));
  await menuClick(page, "#coordToggle");
  await menuClick(page, "#pointerToggle");
  await expect(page.locator("#toolsBtn")).not.toHaveClass(/\bon\b/);
  await expect(page.locator("#toolsBtn")).toHaveAttribute("aria-label", await t(page, "toolsMenuName"));
  await runAndWait(page);
  const download = page.waitForEvent("download");
  await menuClick(page, "#pngBtn");
  expect((await download).suggestedFilename()).toMatch(/\.png$/);
});

test("AC5: keyboard, focus return, one menu at a time, closed by a run or a language switch", async ({ page }) => {
  await openApp(page);
  await page.focus("#toolsBtn");
  await page.keyboard.press("Enter");
  await expect(page.locator("#toolsMenu")).toBeVisible();
  await expect(page.locator("#toolsBtn")).toHaveAttribute("aria-expanded", "true");
  await expect(page.locator("#coordToggle")).toBeFocused();
  await page.keyboard.press("ArrowDown");
  await expect(page.locator("#pointerToggle")).toBeFocused();
  await page.keyboard.press("End");
  await expect(page.locator("#pngBtn")).toBeFocused();
  await page.keyboard.press("ArrowDown"); // wraps
  await expect(page.locator("#coordToggle")).toBeFocused();
  await page.keyboard.press("ArrowUp");
  await expect(page.locator("#pngBtn")).toBeFocused();
  await page.keyboard.press("Home");
  await page.keyboard.press("Space");
  await expect(page.locator("#coordToggle")).toHaveAttribute("aria-checked", "true");
  await expect(page.locator("#toolsMenu")).toBeHidden();
  await expect(page.locator("#toolsBtn")).toBeFocused();

  await page.keyboard.press("ArrowDown"); // opens from the button
  await expect(page.locator("#coordToggle")).toBeFocused();
  await page.keyboard.press("Escape");
  await expect(page.locator("#toolsMenu")).toBeHidden();
  await expect(page.locator("#toolsBtn")).toBeFocused();
  await expect(page.locator("#toolsBtn")).toHaveAttribute("aria-expanded", "false");

  await page.click("#toolsBtn");
  await page.click("#moreBtn");
  await expect(page.locator("#toolsMenu")).toBeHidden();
  await expect(page.locator("#moreMenu")).toBeVisible();
  await page.click("#buddy"); // the robot menu closes the tool menus
  await expect(page.locator("#buddyMenu")).toBeVisible();
  await expect(page.locator("#moreMenu")).toBeHidden();
  await page.click("#moreBtn"); // and the other way round
  await expect(page.locator("#buddyMenu")).toBeHidden();
  await page.click("#lessonTitle"); // a click outside closes it
  await expect(page.locator("#moreMenu")).toBeHidden();

  await page.click("#moreBtn");
  await runAndWait(page);
  await expect(page.locator("#moreMenu")).toBeHidden();
  await page.click("#toolsBtn");
  await page.selectOption("#langSelect", "ar");
  await expect(page.locator("#toolsMenu")).toBeHidden();
});

test("AC5: Tab out of a menu closes it", async ({ page }) => {
  await openApp(page);
  await page.click("#moreBtn");
  await expect(page.locator("#copyBtn")).toBeFocused();
  await page.keyboard.press("Tab");
  await page.keyboard.press("Tab");
  await expect(page.locator("#moreMenu")).toBeHidden();
});

for (const lang of ["en", "ar"]) {
  for (const [w, h] of [[390, 844], [800, 1000], [1280, 720]]) {
    test(`AC6: both menus open inside the viewport (${lang}, ${w} px)`, async ({ page }) => {
      await page.setViewportSize({ width: w, height: h });
      await openApp(page, lang === "ar" ? "/app.html#lang=ar" : "/app.html");
      for (const [btn, menu] of [["#moreBtn", "#moreMenu"], ["#toolsBtn", "#toolsMenu"]]) {
        // Center the button away from the fixed robot dock and settle the scroll before opening.
        await page.locator(btn).evaluate(async (el) => {
          el.scrollIntoView({ block: "center", inline: "nearest", behavior: "instant" });
          await new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve)));
        });
        await page.click(btn);
        expect(inside(await page.locator(menu).boundingBox(), w, h), `${menu} inside ${w} px`).toBe(true);
        // not clipped by its card: every item is what the page shows at its own center
        expect(await page.locator(menu).evaluate((m) => [...m.querySelectorAll("button")].every((b) => { const r = b.getBoundingClientRect(), hit = document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2); return hit && b.contains(hit); })), `${menu} fully visible`).toBe(true);
        await page.keyboard.press("Escape");
      }
    });
  }
}

test("AC9: printing hides the menus", async ({ page }) => {
  await openApp(page);
  await page.click("#toolsBtn");
  await page.emulateMedia({ media: "print" });
  await expect(page.locator("#toolsMenu")).toBeHidden();
});
