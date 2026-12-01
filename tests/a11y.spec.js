// Accessibility pass (ROADMAP F-013, SPEC.md §10.3; GAP-22).
import AxeBuilder from "@axe-core/playwright";
import { test, expect, openApp, runAndWait, t, selectLesson, menuClick, openLearnTab, setRunMode } from "./fixtures.js";

async function seriousViolations(page) {
  const r = await new AxeBuilder({ page }).analyze();
  return r.violations.filter((v) => ["serious", "critical"].includes(v.impact)).map((v) => `${v.id}: ${v.nodes.map((n) => n.target.join(" ")).slice(0, 5).join(", ")}`);
}

for (const view of ["both", "en", "ar"]) {
  test(`axe: landing page (${view} view) has no serious or critical issues`, async ({ page }) => {
    await page.goto("/index.html");
    await page.click(`[data-set-view="${view}"]`);
    expect(await seriousViolations(page)).toEqual([]);
  });
}

for (const lang of ["en", "ar"]) {
  test(`axe: app (${lang}) in its main states has no serious or critical issues`, async ({ page }) => {
    test.slow(); // many axe passes plus a run; can pass 60 s when Step-mode tests load the machine in parallel
    await openApp(page);
    if (lang === "ar") await page.selectOption("#langSelect", "ar");
    expect(await seriousViolations(page), "first load").toEqual([]);
    for (const tabId of ["syntax", "challenge", "gallery", "teacher", "badges", "projects"]) {
      await openLearnTab(page, tabId);
      expect(await seriousViolations(page), `tab ${tabId}`).toEqual([]);
    }
    await page.click("#hc"); // the rail stays usable while a panel is open (F-033)
    expect(await seriousViolations(page), "high contrast, panel open").toEqual([]);
    await page.click("#panelClose");
    expect(await seriousViolations(page), "high contrast").toEqual([]);
    await selectLesson(page, 12);
    await runAndWait(page); // friendly error with details
    expect(await seriousViolations(page), "error shown").toEqual([]);
    await page.fill("#code", "print('mine')\n");
    await menuClick(page, "#resetBtn");
    await expect(page.locator("#replaceDialog")).toBeVisible();
    expect(await seriousViolations(page), "dialog open").toEqual([]);
    await page.click("#replaceCancel");
  });
}

test("axe: Step mode while paused (controls and Variables panel)", async ({ page }) => {
  await openApp(page);
  await selectLesson(page, 11);
  await setRunMode(page, "step");
  await page.selectOption("#stepSpeed", "900");
  await page.evaluate(() => { run(); });
  await expect(page.locator("#stepControls")).toBeVisible();
  await page.click("#pauseBtn");
  await page.waitForFunction(() => activeStepResolve !== null);
  expect(await seriousViolations(page)).toEqual([]);
  await page.click("#stopTop");
});

test("tabs follow the ARIA tablist pattern with arrow keys, Home and End (mirrored in RTL)", async ({ page }) => {
  await openApp(page);
  const learn = page.locator(".learn [role=tablist]");
  await expect(learn).toHaveAttribute("aria-label", await t(page, "learningTabsLabel"));
  await expect(page.locator(".learn [role=tab]")).toHaveCount(8);
  await page.click("#navLessons"); // F-033: the Lessons panel shows This lesson, Challenges and All lessons
  const lessonTab = page.locator('.learn [data-tab="lesson"]');
  await expect(lessonTab).toHaveAttribute("aria-selected", "true");
  await expect(lessonTab).toHaveAttribute("tabindex", "0");
  await expect(page.locator('.learn [data-tab="challenge"]')).toHaveAttribute("tabindex", "-1");
  await expect(page.locator("#lesson")).toHaveAttribute("role", "tabpanel");
  await expect(page.locator("#lesson")).toHaveAttribute("aria-labelledby", "tab-lesson");

  await lessonTab.focus();
  await page.keyboard.press("ArrowRight");
  await expect(page.locator('.learn [data-tab="challenge"]')).toBeFocused();
  await expect(page.locator('.learn [data-tab="challenge"]')).toHaveAttribute("aria-selected", "true");
  await expect(page.locator("#challenge")).toBeVisible();
  await page.keyboard.press("End");
  await expect(page.locator('.learn [data-tab="allLessonsPanel"]')).toBeFocused(); // the last tab of the panel
  await page.keyboard.press("ArrowRight"); // wraps
  await expect(lessonTab).toBeFocused();
  await page.keyboard.press("ArrowLeft"); // wraps backwards
  await expect(page.locator('.learn [data-tab="allLessonsPanel"]')).toBeFocused();
  await page.keyboard.press("Home");
  await expect(lessonTab).toBeFocused();

  // RTL: ArrowLeft moves forward.
  await page.selectOption("#langSelect", "ar");
  if (!(await lessonTab.isVisible())) await page.click("#navLessons");
  await lessonTab.focus();
  await page.keyboard.press("ArrowLeft");
  await expect(page.locator('.learn [data-tab="challenge"]')).toBeFocused();
  await page.keyboard.press("Escape");

  // Result tabs too.
  await page.locator('.runTabs [data-run-tab="output"]').focus();
  await page.keyboard.press("ArrowLeft");
  await expect(page.locator('.runTabs [data-run-tab="errors"]')).toHaveAttribute("aria-selected", "true");
});

test("course progress is exposed as a progressbar", async ({ page }) => {
  await openApp(page);
  const bar = page.locator('[role="progressbar"]');
  await expect(bar).toHaveAttribute("aria-valuenow", "0");
  await expect(bar).toHaveAttribute("aria-valuemin", "0");
  await expect(bar).toHaveAttribute("aria-valuemax", "51");
  await expect(bar).toHaveAttribute("aria-label", await t(page, "progressLabel"));
  await openLearnTab(page, "challenge");
  await page.click("#done");
  await expect(bar).toHaveAttribute("aria-valuenow", "1");
  await expect(bar).toHaveAttribute("aria-valuetext", "1 of 51 lessons complete");
});

test("screen readers hear run start, success, error and stop", async ({ page }) => {
  await openApp(page);
  await expect(page.locator("#stepState")).toHaveAttribute("aria-live", "polite");
  await expect(page.locator("#toast")).toHaveAttribute("aria-live", "polite");
  await page.evaluate(() => { window.__said = []; new MutationObserver(() => window.__said.push(document.getElementById("stepState").textContent)).observe(document.getElementById("stepState"), { childList: true, characterData: true, subtree: true }); });
  await runAndWait(page);
  const said = await page.evaluate(() => window.__said.filter(Boolean));
  expect(said).toEqual([await t(page, "runStarted"), await t(page, "success")]);

  await selectLesson(page, 12);
  await runAndWait(page);
  await expect(page.locator("#stepState")).toContainText(await t(page, "friendlyTitle"));
  await expect(page.locator("#stepState")).toContainText((await t(page, "friendlyColon")).replace(/`/g, "")); // GAP-48: backticks are not read out

  await selectLesson(page, 33);
  await page.evaluate(() => { run(); });
  await expect(page.locator("#stopTop")).toBeEnabled();
  await page.click("#stopTop");
  await expect(page.locator("#toast")).toHaveText(await t(page, "stopToast")); // toast is a polite live region
});

test("every control has a localized accessible name and is keyboard-focusable", async ({ page }) => {
  await openApp(page);
  for (const lang of ["en", "ar"]) {
    await page.selectOption("#langSelect", lang);
    await expect(page.locator("#code")).toHaveAttribute("aria-label", await t(page, "codeEditorLabel"));
    await expect(page.locator("#langSelect")).toHaveAttribute("aria-label", await t(page, "languageLabel"));
    await expect(page.locator("#examples")).toHaveAttribute("aria-label", await t(page, "examplesLabel"));
    await expect(page.locator(".zoomControls")).toHaveAttribute("aria-label", await t(page, "zoomControlsLabel"));
    await expect(page.locator(".runTabs")).toHaveAttribute("aria-label", await t(page, "runResultsLabel"));
  }
  // Every visible, enabled control can take keyboard focus (tabs and the run-mode radios use roving tabindex, so -1 is allowed there).
  const unreachable = await page.evaluate(() => [...document.querySelectorAll("button, select, input, textarea, a[href]")]
    .filter((el) => el.offsetParent !== null && !el.disabled && !["tab", "radio"].includes(el.getAttribute("role")) && el.tabIndex < 0)
    .map((el) => el.id || el.outerHTML.slice(0, 60)));
  expect(unreachable).toEqual([]);
});

test("prefers-reduced-motion: no turtle animation, and code still runs", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await openApp(page);
  await selectLesson(page, 33); // Spiral, normally a long animation
  const t0 = Date.now();
  await runAndWait(page);
  const fast = Date.now() - t0;
  await expect(page.locator("#err")).toHaveText(await t(page, "successErr"));
  expect(await page.evaluate(() => Sk.TurtleGraphics.animate)).toBe(false);
  expect(fast).toBeLessThan(5000);
});

for (const lang of ["en", "ar"]) {
  test(`axe: Pointer chip and Turtle panel (${lang}, normal and high contrast) - F-022`, async ({ page }) => {
    await openApp(page);
    if (lang === "ar") await page.selectOption("#langSelect", "ar");
    await menuClick(page, "#pointerToggle");
    await page.click("#turtleTitle");
    await page.fill("#code", "import turtle\nt = turtle.Turtle()\nt.color('red', 'yellow')\nt.forward(50)\n");
    await runAndWait(page);
    const s = await page.locator("#stage").boundingBox();
    await page.mouse.move(s.x + s.width / 2, s.y + s.height / 2);
    await expect(page.locator("#pointerCoords")).toBeVisible();
    await expect(page.locator("#turtleList .tName")).toHaveText("t");
    expect(await seriousViolations(page), "normal").toEqual([]);
    await page.click("#hc");
    await page.mouse.move(s.x + s.width / 2 + 20, s.y + s.height / 2);
    expect(await seriousViolations(page), "high contrast").toEqual([]);
  });
}

for (const lang of ["en", "ar"]) {
  test(`axe: waiting for an input() answer (${lang}, normal and high contrast) - F-023`, async ({ page }) => {
    await openApp(page);
    if (lang === "ar") await page.selectOption("#langSelect", "ar");
    await page.fill("#code", "name = input('Name? ')\nprint(name)\n");
    await page.evaluate(() => { run(); });
    await expect(page.locator("#inputRow")).toBeVisible();
    expect(await seriousViolations(page), "normal").toEqual([]);
    await page.click("#hc");
    expect(await seriousViolations(page), "high contrast").toEqual([]);
    await page.click("#stopTop");
  });
}

for (const lang of ["en", "ar"]) {
  test(`axe: a program listening for keys (${lang}, normal and high contrast) - F-023`, async ({ page }) => {
    await openApp(page);
    if (lang === "ar") await page.selectOption("#langSelect", "ar");
    await page.fill("#code", "import turtle\nscreen = turtle.Screen()\nscreen.onkey(lambda: print('up'), 'Up')\nscreen.listen()\n");
    await page.evaluate(() => run());
    await expect(page.locator("#target")).toBeFocused();
    expect(await seriousViolations(page), "normal").toEqual([]);
    await page.click("#hc");
    expect(await seriousViolations(page), "high contrast").toEqual([]);
    await page.click("#stopTop");
  });
}

// F-025 AC7: the More and Tools menus, open, in both languages and high contrast.
for (const lang of ["en", "ar"]) {
  test(`axe: More and Tools menus open (${lang}, normal and high contrast) - F-025`, async ({ page }) => {
    test.slow(); // four axe passes
    await openApp(page, lang === "ar" ? "/app.html#lang=ar" : "/app.html");
    for (const hc of [false, true]) {
      if (hc) await page.click("#hc");
      await page.click("#moreBtn");
      expect(await seriousViolations(page), `More menu${hc ? ", high contrast" : ""}`).toEqual([]);
      if (!hc) await menuClick(page, "#coordToggle"); // so the Tools menu shows a checked item
      await page.click("#toolsBtn");
      expect(await seriousViolations(page), `Tools menu${hc ? ", high contrast" : ""}`).toEqual([]);
      await page.keyboard.press("Escape");
    }
  });
}

// F-026 AC8 / F-033: the phone with the Lessons panel open, after a run with the More menu open (390 px), and the tablet layout (1024 px).
for (const lang of ["en", "ar"]) {
  test(`axe: phone and tablet layouts (${lang}) - F-026`, async ({ page }) => {
    test.slow(); // three axe passes plus a run
    const url = lang === "ar" ? "/app.html#lang=ar" : "/app.html";
    await page.setViewportSize({ width: 390, height: 844 });
    await openApp(page, url);
    await openLearnTab(page, "allLessonsPanel");
    expect(await seriousViolations(page), "390 px, lesson list open").toEqual([]);
    await page.click("#panelClose");
    await runAndWait(page);
    await page.click("#navMore");
    await expect(page.locator("#navMoreMenu")).toBeVisible();
    expect(await seriousViolations(page), "390 px, after a run, More menu open").toEqual([]);
    await page.setViewportSize({ width: 1024, height: 768 });
    await openApp(page, url);
    expect(await seriousViolations(page), "1024 px").toEqual([]);
  });
}

// F-027 / F-029: a finished lesson with Next shown and Robo's badge tip, and a paused Step run, in both languages.
for (const lang of ["en", "ar"]) {
  test.describe(`critique 2 states (${lang})`, () => {
    test.use({ buddy: { toured: true } });
    test(`axe: Next lesson and paused Step mode (${lang}) - F-027, F-029`, async ({ page }) => {
      test.slow();
      await openApp(page, lang === "ar" ? "/app.html#lang=ar" : "/app.html");
      await page.click("#lessonCardDone");
      await expect(page.locator("#lessonCardNext")).toBeVisible();
      await expect(page.locator('#buddyActions [data-tip="customize"]')).toBeVisible();
      expect(await seriousViolations(page), "lesson done").toEqual([]);
      await page.fill("#code", "import turtle\nt = turtle.Turtle()\nsize = 50\nfor i in range(4):\n    t.forward(size)\n    t.right(90)\n");
      await setRunMode(page, "step");
      await page.selectOption("#stepSpeed", "900");
      await page.evaluate(() => { window.__done = run(); });
      await expect(page.locator("#pauseBtn")).toBeEnabled();
      await page.click("#pauseBtn");
      await expect(page.locator("#debugInfo")).toHaveClass(/\bpaused\b/);
      expect(await seriousViolations(page), "step paused").toEqual([]);
      await page.click("#stopTop");
    });
  });
}
