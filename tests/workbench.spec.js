// F-033: the Girih workbench. Frame (header and rail), side panels, lesson bar with girih rosettes, the workbench filling
// the window, the run-mode switch, and same-origin fonts. docs/specs/F-033-girih-workbench.md.
import { test, expect, openApp, t, runAndWait, selectLesson, setRunMode } from "./fixtures.js";

const box = (page, sel) => page.locator(sel).evaluate((el) => { const r = el.getBoundingClientRect(); return { top: r.top, bottom: r.bottom, left: r.left, right: r.right, width: r.width, height: r.height }; });

for (const lang of ["en", "ar"]) {
  for (const [w, h] of [[1440, 900], [1280, 800], [1024, 768]]) {
    test(`AC1: the frame, lesson bar, whole code board and drawing fit the window at ${w}x${h} (${lang})`, async ({ page }) => {
      await page.setViewportSize({ width: w, height: h });
      await openApp(page, lang === "ar" ? "/app.html#lang=ar" : "/app.html");
      for (const sel of [".appBar", "#navRail", ".lessonBar", "#lessonCard", "#runBtn", ".editwrap", ".editorResults", "#stage"]) {
        const r = await box(page, sel);
        expect(r.top, sel).toBeGreaterThanOrEqual(0);
        expect(r.bottom, sel).toBeLessThanOrEqual(h + 0.5);
        expect(r.width, sel).toBeGreaterThan(0);
      }
      // the graph paper fills its pane: the stage reaches the pane's sides
      const pane = await box(page, ".canvas"), stage = await box(page, "#stage");
      expect(Math.abs(stage.left - pane.left)).toBeLessThan(3);
      expect(Math.abs(stage.right - pane.right)).toBeLessThan(3);
      // the rail is on the start side: left in English, right in Arabic
      const rail = await box(page, "#navRail");
      if (lang === "ar") expect(rail.right).toBeGreaterThan(w - 2); else expect(rail.left).toBeLessThan(2);
      // code beside drawing, code first in reading order
      const code = await box(page, ".editor");
      if (lang === "ar") expect(code.left).toBeGreaterThan(pane.left); else expect(code.left).toBeLessThan(pane.left);
    });
  }

  test(`AC2: each rail button opens its panel, and Esc, close, a second press or the dimmed area close it (${lang})`, async ({ page }) => {
    await openApp(page, lang === "ar" ? "/app.html#lang=ar" : "/app.html");
    const panels = [["#navLessons", "navLessons", ["lesson", "challenge", "allLessonsPanel"]], ["#navGallery", "navGallery", ["gallery"]], ["#navProjects", "navProjects", ["projects"]], ["#navHelp", "navHelp", ["syntax", "teacher"]], ["#navBadges", "navBadges", ["badges"]]];
    for (const [btn, key, tabs] of panels) {
      await expect(page.locator(btn)).toHaveAccessibleName(await t(page, key));
      await page.click(btn);
      await expect(page.locator("#sidePanel")).toBeVisible();
      await expect(page.locator(btn)).toHaveAttribute("aria-expanded", "true");
      await expect(page.locator("#panelTitle")).toHaveText(await t(page, key));
      await expect(page.locator("#panelTitle")).toBeFocused();
      await expect(page.locator(".learn .tab:visible")).toHaveCount(tabs.length > 1 ? tabs.length : 0);
      await expect(page.locator(`#${tabs[0]}`)).toBeVisible();
      await page.keyboard.press("Escape");
      await expect(page.locator("#sidePanel")).toBeHidden();
      await expect(page.locator(btn)).toHaveAttribute("aria-expanded", "false");
      await expect(page.locator(btn)).toBeFocused();
    }
    await page.click("#navHelp");
    await page.click("#panelClose");
    await expect(page.locator("#sidePanel")).toBeHidden();
    await expect(page.locator("#navHelp")).toBeFocused();
    await page.click("#navHelp");
    await page.click("#navHelp"); // a second press closes it
    await expect(page.locator("#sidePanel")).toBeHidden();
    await page.click("#navBadges");
    const scrim = await box(page, "#panelScrim"), panel = await box(page, "#sidePanel");
    const x = lang === "ar" ? scrim.left + 20 : scrim.right - 20;
    expect(lang === "ar" ? x < panel.left : x > panel.right).toBe(true);
    await page.mouse.click(x, scrim.top + 200);
    await expect(page.locator("#sidePanel")).toBeHidden();
  });

  test(`AC4: rosettes have one petal per lesson and follow progress, reload and reset (${lang})`, async ({ page }) => {
    await openApp(page, lang === "ar" ? "/app.html#lang=ar" : "/app.html");
    const levels = await page.evaluate(() => [...new Set(lessons.map((l) => l.level))].length);
    await expect(page.locator("#rosettes svg")).toHaveCount(levels);
    await expect(page.locator("#rosettes svg.cur")).toHaveCount(1);
    const petals = await page.evaluate(() => [...document.querySelectorAll("#rosettes path")].reduce((n, p) => n + ((p.getAttribute("d") || "").match(/M/g) || []).length, 0));
    expect(petals).toBe(await page.evaluate(() => lessons.length));
    await expect(page.locator("#rosettes")).toHaveAttribute("role", "img");
    await expect(page.locator("#rosettes")).toHaveAttribute("aria-label", await page.evaluate(() => T("rosettes")(0, lessons.length, 1, 0, lessons.filter((l) => l.level === lessons[0].level).length)));
    await page.click("#lessonCardDone");
    // a lesson finished in this page view is a saffron petal in the current rosette
    await expect.poll(() => page.evaluate(() => document.querySelector("#rosettes .cur .rFresh").getAttribute("d").length)).toBeGreaterThan(0);
    await expect(page.locator("#lessonCount")).toHaveText(`1 / ${await page.evaluate(() => lessons.length)}`);
    await page.reload();
    await page.waitForFunction(() => typeof pyState !== "undefined" && pyState === "ready");
    expect(await page.evaluate(() => document.querySelector("#rosettes .cur .rFresh").getAttribute("d"))).toBe("");
    expect(await page.evaluate(() => (document.querySelector("#rosettes .cur .rDone").getAttribute("d").match(/M/g) || []).length)).toBe(1);
    page.once("dialog", (d) => d.accept());
    await page.evaluate(() => resetProgress());
    await expect(page.locator("#lessonCount")).toHaveText(`0 / ${await page.evaluate(() => lessons.length)}`);
  });
}

test("AC3: previous and next lesson buttons move one lesson and stop at the ends", async ({ page }) => {
  await openApp(page);
  await expect(page.locator("#prevLesson")).toBeDisabled();
  await page.click("#nextLessonBtn");
  await expect(page.locator("#lessonSelect")).toHaveValue("1");
  await page.click("#prevLesson");
  await expect(page.locator("#lessonSelect")).toHaveValue("0");
  const last = await page.evaluate(() => lessons.length - 1);
  await selectLesson(page, last);
  await expect(page.locator("#nextLessonBtn")).toBeDisabled();
});

test("AC3: choosing a lesson in the panel closes it and returns to the code", async ({ page }) => {
  await openApp(page);
  await page.click("#navLessons");
  await page.click('.learn .tab[data-tab="allLessonsPanel"]');
  await page.locator("#lessonList .levelGroup").nth(1).locator(".level").click();
  await page.locator('#lessonList .lesson[data-i="4"]').click();
  await expect(page.locator("#sidePanel")).toBeHidden();
  await expect(page.locator("#lessonSelect")).toHaveValue("4");
  await expect(page.locator("#code")).toBeFocused();
});

test("AC3: the run-mode switch is a radio group that drives Step mode", async ({ page }) => {
  await openApp(page);
  await expect(page.locator("#modeSwitch")).toHaveAttribute("role", "radiogroup");
  await expect(page.locator("#modeNormal")).toHaveAttribute("aria-checked", "true");
  await page.focus("#modeNormal");
  await page.keyboard.press("ArrowRight");
  await expect(page.locator("#modeStep")).toHaveAttribute("aria-checked", "true");
  await expect(page.locator("#modeStep")).toBeFocused();
  await expect(page.locator("#runMode")).toHaveValue("step");
  await expect(page.locator("#stepSpeedControl")).toBeVisible();
  await setRunMode(page, "normal");
  await expect(page.locator("#stepSpeedControl")).toBeHidden();
});

test("AC5: Run is turquoise with ink text; the frame is deep indigo", async ({ page }) => {
  await openApp(page);
  const css = await page.evaluate(() => ({ run: getComputedStyle(runBtn).backgroundColor, ink: getComputedStyle(runBtn).color, bar: getComputedStyle(document.querySelector(".appBar")).backgroundColor, rail: getComputedStyle(navRail).backgroundColor }));
  expect(css).toEqual({ run: "rgb(20, 184, 166)", ink: "rgb(7, 10, 31)", bar: "rgb(27, 33, 96)", rail: "rgb(27, 33, 96)" });
});

test("AC7: the interface and code fonts load from the site itself", async ({ page }) => {
  const fonts = [];
  page.on("request", (r) => { if (/\.woff2$/.test(r.url())) fonts.push(new URL(r.url()).pathname); });
  await openApp(page);
  await page.evaluate(() => document.fonts.ready);
  expect(await page.evaluate(() => getComputedStyle(document.body).fontFamily)).toMatch(/^"Readex Pro"/);
  expect(await page.evaluate(() => getComputedStyle(E.code).fontFamily)).toMatch(/^"JetBrains Mono"/);
  expect(fonts.every((p) => p.startsWith("/assets/fonts/"))).toBe(true);
  expect(fonts.length).toBeGreaterThan(0);
});

test("AC8: Robo rests in the rail, above High contrast", async ({ page }) => {
  await openApp(page);
  const dock = await box(page, "#buddyDock"), rail = await box(page, "#navRail"), hc = await box(page, "#hc");
  expect(dock.left).toBeGreaterThanOrEqual(rail.left - 1);
  expect(dock.right).toBeLessThanOrEqual(rail.right + 1);
  expect(dock.bottom).toBeLessThanOrEqual(hc.top + 1);
});

// F-033 PR 3: the error, Step and completion states follow the boards.
const bg = (page, sel) => page.locator(sel).evaluate((el) => getComputedStyle(el).backgroundColor);
const VARS = "import turtle\nt = turtle.Turtle()\nsize = 10\nfor i in range(3):\n    size = size + 10\n    t.forward(size)\nturtle.done()\n";

test("PR 3: Stop is filled pomegranate only while it can stop", async ({ page }) => {
  await openApp(page);
  expect(await bg(page, "#stopTop")).not.toBe("rgb(214, 54, 92)");
  await setRunMode(page, "step");
  await page.selectOption("#stepSpeed", "900");
  const running = page.evaluate(() => run());
  await expect(page.locator("#stopTop")).toBeEnabled();
  expect(await bg(page, "#stopTop")).toBe("rgb(214, 54, 92)");
  expect(await page.locator("#stopTop").evaluate((el) => getComputedStyle(el).color)).toBe("rgb(255, 255, 255)");
  await page.click("#stopTop");
  await running;
});

for (const lang of ["en", "ar"]) {
  test(`PR 3: a paused Step run — speed in the step row, Next step filled, the line on saffron and in view, its code in code type, changed values tagged (${lang})`, async ({ page }) => {
    await openApp(page, lang === "ar" ? "/app.html#lang=ar" : "/app.html");
    await page.fill("#code", VARS);
    await setRunMode(page, "step");
    await expect(page.locator(".stepRow #stepSpeedControl")).toBeVisible();
    expect(await page.locator(".editor .actions #stepSpeedControl").count()).toBe(0);
    await page.selectOption("#stepSpeed", "900");
    const running = page.evaluate(() => run());
    await expect(page.locator("#stepControls")).toBeVisible();
    await page.click("#pauseBtn");
    await page.waitForFunction(() => activeStepResolve !== null);
    await expect(page.locator("#nextBtn")).toBeEnabled();
    expect(await bg(page, "#nextBtn")).toBe("rgb(27, 33, 96)");
    expect(await bg(page, "#rail .railLine.current")).toBe("rgb(245, 165, 36)");
    const line = Number(await page.locator("#rail .railLine.current").textContent());
    await expect(page.locator("#debugInfo code")).toHaveText(await page.evaluate((n) => lineText(n), line));
    expect(await page.evaluate(() => E.rail.scrollTop === E.code.scrollTop), "gutter and code scroll together").toBe(true);
    const inView = await page.evaluate(() => { const r = document.querySelector("#rail .railLine.current").getBoundingClientRect(), w = document.querySelector(".editwrap").getBoundingClientRect(); return r.top >= w.top - 1 && r.bottom <= w.bottom + 1; });
    expect(inView, "the current line is inside the code area").toBe(true);
    await expect(page.locator("#varsPanel")).toBeVisible();
    for (let i = 0; i < 6 && !(await page.locator("#varsList .vChanged").count()); i++) {
      await page.click("#nextBtn");
      await page.waitForFunction(() => activeStepResolve !== null);
    }
    await expect(page.locator("#varsList .vChanged").first()).toHaveText(await t(page, "varChanged"));
    await page.click("#stopTop");
    await running;
    await setRunMode(page, "step");
    await page.selectOption("#stepSpeed", "900");
    const again = page.evaluate(() => run());
    await page.click("#pauseBtn");
    await page.waitForFunction(() => activeStepResolve !== null);
    await expect(page.locator("#varsList .vChanged")).toHaveCount(0); // a new run starts without tags
    await page.click("#stopTop");
    await again;
  });

  test(`PR 3: an error shows a bold lead and a pomegranate line number (${lang})`, async ({ page }) => {
    await openApp(page, lang === "ar" ? "/app.html#lang=ar" : "/app.html");
    await selectLesson(page, 12); // lesson 13, the missing colon
    await runAndWait(page);
    await expect(page.locator("#debugInfo strong")).toHaveText(await t(page, "friendlyTitle"));
    expect(await bg(page, "#rail .railLine.error")).toBe("rgb(214, 54, 92)");
  });
}

// F-034: the error is said once (the banner); the Errors tab counts it and holds only Technical details.
for (const lang of ["en", "ar"]) {
  test(`F-034: one message, an "Errors · 1" tab with Technical details, and the count clears (${lang})`, async ({ page }) => {
    await page.addInitScript(() => { window.__said = []; });
    await openApp(page, lang === "ar" ? "/app.html#lang=ar" : "/app.html");
    await page.evaluate(() => { const a = announce; window.announce = (m) => { window.__said.push(m); a(m); }; });
    await selectLesson(page, 12);
    await runAndWait(page);
    const title = await t(page, "friendlyTitle"), msg = (await t(page, "friendlyColon")).replace(/`/g, "");
    await expect(page.locator("#debugInfo")).toContainText(msg);
    expect(await page.locator("#err").textContent()).not.toContain(title);
    expect(await page.locator("#err").textContent()).not.toContain(msg);
    await expect(page.locator("#err details.errDetails")).not.toHaveAttribute("open", "");
    await expect(page.locator("#err details.errDetails pre")).not.toBeEmpty();
    const tab = page.locator('.runTabs [data-run-tab="errors"]');
    await expect(tab).toHaveText(await page.evaluate(() => T("errorsCount")(1)));
    await expect(tab).toHaveClass(/\bactive\b/);
    expect(await tab.evaluate((el) => getComputedStyle(el).color)).toBe("rgb(159, 18, 57)");
    const said = await page.evaluate(() => window.__said.filter((m) => m && m.includes(T("friendlyTitle"))));
    expect(said.length, "announced once").toBe(1);
    await page.selectOption("#langSelect", lang === "ar" ? "en" : "ar");
    await expect(tab).toHaveText(await page.evaluate(() => T("errorsCount")(1)));
    await page.selectOption("#langSelect", lang);
    await selectLesson(page, 11); // a lesson change clears it
    await expect(tab).toHaveText(await t(page, "errorsTab"));
    await expect(tab).not.toHaveClass(/\bhas-error\b/);
    await expect(page.locator("#err")).toHaveText(await t(page, "noErrors"));
    await selectLesson(page, 12);
    await runAndWait(page);
    await expect(tab).toHaveText(await page.evaluate(() => T("errorsCount")(1)));
    await page.fill("#code", "import turtle\nt = turtle.Turtle()\nt.forward(20)\n");
    await runAndWait(page); // a successful run clears it
    await expect(tab).toHaveText(await t(page, "errorsTab"));
  });
}

// F-035: syntax colours on rows behind the textarea, aligned with the typed text.
const tokens = (page, cls) => page.locator(`#highlightInner .tk-${cls}`).allTextContents();
for (const lang of ["en", "ar"]) {
  test(`F-035: keywords, builtins and numbers are coloured, and edits recolour at once (${lang})`, async ({ page }) => {
    await openApp(page, lang === "ar" ? "/app.html#lang=ar" : "/app.html");
    await selectLesson(page, 15); // lesson 16, Pentagon and Hexagon
    expect(await tokens(page, "k")).toEqual(expect.arrayContaining(["import", "for", "in"]));
    expect(await tokens(page, "b")).toContain("range");
    expect(await tokens(page, "n")).toEqual(expect.arrayContaining(["5", "360", "100"]));
    const kw = await page.locator("#highlightInner .tk-k").first().evaluate((el) => getComputedStyle(el).color);
    expect(kw).toBe("rgb(245, 194, 107)");
    expect(await page.locator("#code").evaluate((el) => getComputedStyle(el).color)).toBe("rgba(0, 0, 0, 0)");
    await page.locator("#code").press("Control+End");
    await page.keyboard.type("\n# done 'here'");
    await expect(page.locator("#highlightInner .tk-c").last()).toHaveText("# done 'here'");
    await page.keyboard.type("\nprint(\"hi\", 2)");
    await expect(page.locator("#highlightInner .tk-s").last()).toHaveText('"hi"');
    expect(await tokens(page, "b")).toContain("print");
  });
}

const misaligned = (page) => page.evaluate(() => {
  const ta = E.code, cs = getComputedStyle(ta), r = ta.getBoundingClientRect(), lh = parseFloat(cs.lineHeight);
  const left = r.left + parseFloat(cs.borderLeftWidth) + parseFloat(cs.paddingLeft) - ta.scrollLeft;
  const top = r.top + parseFloat(cs.borderTopWidth) + parseFloat(cs.paddingTop) - ta.scrollTop;
  const src = ta.value.split("\n"), rows = [...document.querySelectorAll("#highlightInner .codeLineHL")], bad = [];
  if (rows.length !== src.length) return [`rows ${rows.length} vs lines ${src.length}`];
  rows.forEach((row, i) => {
    const b = row.getBoundingClientRect();
    if (row.textContent !== src[i]) bad.push(`line ${i + 1} text`);
    if (Math.abs(b.left - left) > 1 || Math.abs(b.top - (top + i * lh)) > 1) bad.push(`line ${i + 1} at ${b.left.toFixed(1)},${b.top.toFixed(1)} not ${left.toFixed(1)},${(top + i * lh).toFixed(1)}`);
  });
  const ruler = document.createElement("span"); ruler.textContent = "x".repeat(40); rows[0].appendChild(ruler);
  const cw = ruler.getBoundingClientRect().width / 40; ruler.remove();
  const ctx = document.createElement("canvas").getContext("2d"); ctx.font = `${cs.fontWeight} ${cs.fontSize} ${cs.fontFamily}`;
  if (Math.abs(ctx.measureText("x".repeat(40)).width / 40 - cw) > 0.05) bad.push("character width differs");
  return bad;
});
for (const [w, h] of [[1440, 900], [390, 844]]) {
  test(`F-035: every lesson starter's coloured rows sit exactly under the typed text, scrolled too (${w} px)`, async ({ page }) => {
    test.slow();
    await page.setViewportSize({ width: w, height: h });
    await openApp(page);
    const n = await page.evaluate(() => lessons.length);
    for (let i = 0; i < n; i++) {
      await page.evaluate((i) => { E.lessonSelect.value = String(i); E.lessonSelect.onchange(); }, i);
      expect(await misaligned(page), `lesson ${i + 1}`).toEqual([]);
    }
    await page.fill("#code", Array.from({ length: 60 }, (_, i) => `x${i} = ${i}  # ${"long comment ".repeat(8)}`).join("\n"));
    await page.locator("#code").evaluate((el) => { el.scrollTop = 400; el.scrollLeft = 120; el.dispatchEvent(new Event("scroll")); });
    expect(await misaligned(page), "scrolled down and right").toEqual([]);
  });
}
