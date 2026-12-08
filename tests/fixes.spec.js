// Regression tests for the F-006 quick-fix bundle (one block per gap, SPEC.md §13).
import { test, expect, openApp, runAndWait, t, selectLesson, expectRunSucceeded, menuClick, setRunMode, openLearnTab, clickLesson } from "./fixtures.js";

test("GAP-09: step explanation for print() lines is the output explanation", async ({ page }) => {
  await openApp(page);
  await page.fill("#code", 'print("hi")\nsquare()\nt.forward(5)\n');
  expect(await page.evaluate(() => [lineExplanation(1), lineExplanation(2), lineExplanation(3)]))
    .toEqual(await page.evaluate(() => [T("linePrint"), T("lineFunction"), T("lineForward")]));
});

test("GAP-10: Debug Help names the same colour as the current-line highlight (orange since F-033 PR 3)", async ({ page }) => {
  await openApp(page);
  expect(await page.evaluate(() => I18N.en.debugReady || DEBUG_I18N.en.debugReady)).toContain("Orange means running now");
  expect(await page.evaluate(() => I18N.ar.debugReady || DEBUG_I18N.ar.debugReady)).toContain("البرتقالي");
  const bg = await page.evaluate(() => { const d = document.createElement("div"); d.className = "railLine current"; document.getElementById("rail").appendChild(d); const c = getComputedStyle(d).backgroundColor; d.remove(); return c; });
  const [r, g, b] = bg.match(/\d+/g).map(Number);
  expect(r, "saffron since F-033 PR 3").toBeGreaterThan(g);
  expect(g).toBeGreaterThan(b);
});

test("GAP-11: Syntax Help Try it clears the red error line and status", async ({ page }) => {
  await openApp(page);
  await selectLesson(page, 12);
  await runAndWait(page);
  await expect(page.locator("#rail .railLine.error")).toHaveCount(1);
  await openLearnTab(page, "syntax");
  await page.locator("#docGrid .try").first().click();
  await expect(page.locator("#rail .railLine.error")).toHaveCount(0);
  await expect(page.locator("#debugInfo")).toHaveText(await t(page, "debugNormal"));
});

for (const [name, setup, expected] of [
  ["Clipboard API missing, fallback works", () => { Object.defineProperty(navigator, "clipboard", { value: undefined, configurable: true }); document.execCommand = () => true; }, "codeCopied"],
  ["Clipboard API missing, fallback fails", () => { Object.defineProperty(navigator, "clipboard", { value: undefined, configurable: true }); document.execCommand = () => false; }, "copyFailed"],
  ["Clipboard write rejected, fallback works", () => { Object.defineProperty(navigator, "clipboard", { value: { writeText: () => Promise.reject(new Error("denied")) }, configurable: true }); document.execCommand = () => true; }, "codeCopied"],
]) {
  test(`GAP-12: copy reports the real result — ${name}`, async ({ page }) => {
    await page.addInitScript(setup);
    await openApp(page);
    await menuClick(page, "#copyBtn");
    await expect(page.locator("#toast")).toHaveText(await t(page, expected));
  });
}

for (const [name, failWhich, expected, downloads] of [["one layer fails", "first", "pngPartial", true], ["every layer fails", "all", "pngFailed", false]]) {
  test(`GAP-13: PNG export reports a partial or failed save — ${name}`, async ({ page }) => {
    await openApp(page);
    await runAndWait(page);
    const layers = await page.locator("#stage canvas:not(#coordOverlay), #stage svg").count();
    test.skip(failWhich === "first" && layers < 2, "needs at least two drawing layers");
    await page.evaluate((which) => {
      const els = [...document.querySelectorAll("#stage canvas, #stage svg")].filter((el) => el.id !== "coordOverlay");
      (which === "all" ? els : els.slice(0, 1)).forEach((el) => { el.__bad = true; });
      const real = CanvasRenderingContext2D.prototype.drawImage;
      CanvasRenderingContext2D.prototype.drawImage = function (src, ...rest) { if (src && src.__bad) throw new Error("layer failed"); return real.call(this, src, ...rest); };
    }, failWhich);
    const download = page.waitForEvent("download", { timeout: 3000 }).then(() => true, () => false);
    await menuClick(page, "#pngBtn");
    await expect(page.locator("#toast")).toHaveText(await t(page, expected));
    expect(await download).toBe(downloads);
  });
}

test("GAP-17: each landing view shows exactly three How It Works cards", async ({ page }) => {
  await page.goto("/index.html");
  for (const view of ["en", "ar"]) {
    await page.click(`[data-set-view="${view}"]`);
    await expect(page.locator("#how .step:visible")).toHaveCount(3);
  }
  await page.click('[data-set-view="both"]');
  await expect(page.locator("#how .step:visible")).toHaveCount(6);
});

test("GAP-18: Arabic-only landing view uses the Arabic font stack on body", async ({ page }) => {
  await page.goto("/index.html");
  await page.click('[data-set-view="ar"]');
  const [font, arStack] = await page.evaluate(() => [getComputedStyle(document.body).fontFamily, getComputedStyle(document.body).getPropertyValue("--font-ar").trim()]);
  expect(arStack).not.toBe("");
  const norm = (v) => v.replace(/[\s"']/g, ""); // computed font-family may drop quotes
  expect(norm(font)).toBe(norm(arStack));
});

for (const [lang, collapsed] of [["en", false], ["ar", false], ["en", true]]) {
  test(`GAP-26: no horizontal page scroll at 420px (${lang}${collapsed ? ", sidebar collapsed" : ""})`, async ({ page }) => {
    await page.setViewportSize({ width: 420, height: 900 });
    if (collapsed) await page.addInitScript(() => localStorage.setItem("tl.side.v1", "1")); // F-026: no collapse button on phones; a stored choice from a wider screen
    await openApp(page);
    if (lang === "ar") await page.selectOption("#langSelect", "ar");
    const { scroll, client } = await page.evaluate(() => ({ scroll: document.documentElement.scrollWidth, client: document.documentElement.clientWidth }));
    expect(scroll).toBeLessThanOrEqual(client);
    await runAndWait(page);
    await expectRunSucceeded(page);
  });
}

test("GAP-27: disabled buttons look disabled (Stop while idle)", async ({ page }) => {
  await openApp(page);
  await expect(page.locator("#stopTop")).toBeDisabled();
  // F-020: a disabled Stop is neutral instead of faded red (F-033: the pale indigo ground); other disabled controls are dimmed
  expect(await page.locator("#stopTop").evaluate((b) => getComputedStyle(b).backgroundColor)).toBe("rgb(244, 245, 251)");
  await page.evaluate(() => { document.getElementById("copyBtn").disabled = true; });
  expect(Number(await page.locator("#copyBtn").evaluate((b) => getComputedStyle(b).opacity))).toBeLessThan(0.6);
  expect(Number(await page.locator("#runBtn").evaluate((b) => getComputedStyle(b).opacity))).toBe(1);
});

for (const lang of ["en", "ar"]) {
  test(`GAP-28: the error banner shows the friendly guidance and the line (${lang})`, async ({ page }) => {
    await openApp(page);
    if (lang === "ar") await page.selectOption("#langSelect", "ar");
    await selectLesson(page, 12); // missing colon
    await runAndWait(page);
    const text = await page.evaluate(() => T("errorLine")(5, T("friendlyColon")).replace(/`/g, "")); // GAP-48: a missing colon has its own message; `:` renders as code
    // F-037: the banner ends with the Ask Robo link; the guidance before it is unchanged
    await expect(page.locator("#debugInfo .askBuddy")).toBeVisible();
    const banner = await page.locator("#debugInfo").evaluate((el) => { const c = el.cloneNode(true); c.querySelectorAll(".askBuddy").forEach((b) => b.remove()); return c.textContent.replace(/\s+/g, " ").trim(); });
    expect(banner).toBe(text);
    expect(text).toContain((await t(page, "friendlyColon")).replace(/`/g, ""));
  });

  test(`GAP-29: zoom reset button is labelled Reset, not a second percentage (${lang})`, async ({ page }) => {
    await openApp(page);
    if (lang === "ar") await page.selectOption("#langSelect", "ar");
    await expect(page.locator("#zoomReset")).toHaveText(await t(page, "zoomResetShort"));
    await expect(page.locator("#zoomLabel")).toHaveText("100%");
  });
}

for (const width of [1440, 900]) {
  test(`GAP-30: the lesson select stays inside the lesson bar at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    await openApp(page);
    await selectLesson(page, 46); // a long title
    const box = (sel) => page.locator(sel).evaluate((e) => { const r = e.getBoundingClientRect(); return { l: r.left, r: r.right }; });
    const bar = await box(".lbTitle"); // F-033: the course sidebar became the lesson bar's title picker
    const b = await box("#lessonSelect");
    expect(b.r).toBeLessThanOrEqual(bar.r + 0.5);
    expect(b.l).toBeGreaterThanOrEqual(bar.l - 8.5); // the select reaches 8 px into its own padding
  });
}

test("GAP-31: lesson numbers are readable in high contrast", async ({ page }) => {
  await openApp(page);
  await page.click("#hc");
  const [fg, bg] = await page.locator("#lessonList .num").nth(1).evaluate((e) => [getComputedStyle(e).color, getComputedStyle(e).backgroundColor]);
  expect(fg).toBe("rgb(255, 255, 255)");
  expect(bg).toBe("rgb(0, 0, 0)");
});

for (const lang of ["en", "ar"]) {
  test(`GAP-33: lesson numbers keep a gap before the title (${lang})`, async ({ page }) => {
    await openApp(page);
    if (lang === "ar") await page.selectOption("#langSelect", "ar");
    await openLearnTab(page, "allLessonsPanel");
    const gap = await page.locator('#lessonList .lesson[data-i="0"]').evaluate((b) => {
      const n = b.children[0].getBoundingClientRect(), title = b.children[1].getBoundingClientRect();
      return document.documentElement.dir === "rtl" ? n.left - title.right : title.left - n.right;
    });
    expect(gap).toBeGreaterThanOrEqual(6);
  });
}

// GAP-34: Robo's first-error tip covered the error banner and the code, and an earlier tip's action button stayed in the bubble.
test.describe("GAP-34: the first-error tip leaves the error and the code visible", () => {
  test.use({ buddy: { toured: true } });
  const BROKEN = "import turtle\nt = turtle.Turtle()\nfor i in range(4)\n    t.forward(50)\n";
  const overlaps = (a, b) => a.x < b.x + b.width && a.x + a.width > b.x && a.y < b.y + b.height && a.y + a.height > b.y;
  const box = (page, sel) => page.locator(sel).first().boundingBox();

  for (const [lang, width] of [["en", 1440], ["ar", 1440], ["en", 1280]]) {
    test(`robot and bubble stay off the editor and the error banner (${lang}, ${width} px)`, async ({ page }) => {
      await page.setViewportSize({ width, height: 900 });
      await openApp(page, lang === "ar" ? "/app.html#lang=ar" : "/app.html");
      await page.fill("#code", BROKEN);
      await runAndWait(page);
      await expect(page.locator("#buddyText")).toHaveText(await t(page, "tipFirstError"));
      expect(await page.evaluate(() => buddyAt), "the robot hops to the error line").not.toBeNull();
      await page.waitForTimeout(700); // the hop is a .6 s transition
      const [robot, bubble, editor, banner, line] = await Promise.all(["#buddyDock", "#buddyBubble", ".editwrap", "#debugInfo", ".codeLineHL.error"].map((s) => box(page, s)));
      for (const [name, r] of [["robot", robot], ["bubble", bubble]]) {
        expect(overlaps(r, editor), `${name} covers the code`).toBe(false);
        expect(overlaps(r, banner), `${name} covers the error banner`).toBe(false);
      }
      // beside the red line: their heights overlap
      expect(robot.y < line.y + line.height && robot.y + robot.height > line.y).toBe(true);
      await expect(page.locator("#buddyActions")).toBeHidden();
    });
  }

  test("on a narrow screen the robot stays home instead of landing on the code", async ({ page }) => {
    await page.setViewportSize({ width: 800, height: 1000 });
    await openApp(page);
    await page.fill("#code", BROKEN);
    await runAndWait(page);
    await expect(page.locator("#buddyText")).toHaveText(await t(page, "tipFirstError"));
    expect(await page.evaluate(() => buddyAt)).toBeNull();
    const [robot, bubble, banner, line] = await Promise.all(["#buddyDock", "#buddyBubble", "#debugInfo", ".codeLineHL.error"].map((s) => box(page, s)));
    expect(overlaps(bubble, robot), "bubble hides the robot").toBe(false);
    expect(overlaps(bubble, banner), "bubble covers the error banner").toBe(false);
    expect(overlaps(bubble, line), "bubble covers the red line").toBe(false);
  });

  test("a tip without actions drops the previous tip's button", async ({ page }) => {
    await openApp(page);
    await page.click("#lessonCardDone"); // lesson 1 earns a badge: that tip has "Try it on"
    await expect(page.locator('#buddyActions [data-tip="customize"]')).toBeVisible();
    await page.fill("#code", BROKEN);
    await runAndWait(page);
    await expect(page.locator("#buddyText")).toHaveText(await t(page, "tipFirstError"));
    // checked at once: the tip closes itself after 8 s, which also clears the actions
    expect(await page.evaluate(() => [getComputedStyle($("buddyActions")).display, $("buddyActions").querySelectorAll("button").length])).toEqual(["none", 0]);
  });
});

// GAP-35: white text on the green .primary gradient was below 4.5:1 (axe skips text on gradients, so it was not reported).
test("GAP-35: primary buttons keep 4.5:1 against every gradient color, in both themes", async ({ page }) => {
  await openApp(page);
  const worst = () => page.evaluate(() => {
    const lum = (c) => { const [r, g, b] = c.match(/\d+(\.\d+)?/g).slice(0, 3).map((v) => { v /= 255; return v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; }); return 0.2126 * r + 0.7152 * g + 0.0722 * b; };
    const ratio = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p); return (x + 0.05) / (y + 0.05); };
    return [...document.querySelectorAll("button.primary")].map((b) => {
      const s = getComputedStyle(b), stops = s.backgroundImage.match(/rgba?\([^)]*\)/g) || [s.backgroundColor];
      return { id: b.id, min: Math.min(...stops.map((c) => ratio(c, s.color))) };
    });
  });
  for (const theme of ["normal", "high contrast"]) {
    const list = await worst();
    expect(list.map((b) => b.id)).toContain("runBtn");
    for (const b of list) expect(b.min, `${b.id || "primary button"} (${theme})`).toBeGreaterThanOrEqual(4.5);
    await page.click("#hc");
  }
});

// GAP-36: in Arabic the line numbers moved to the right of the left-to-right code, and in both languages they sat flush left with no gap before the code.
for (const lang of ["en", "ar"]) {
  test(`GAP-36: line numbers sit on the left of the code, right-aligned (${lang})`, async ({ page }) => {
    await openApp(page, lang === "ar" ? "/app.html#lang=ar" : "/app.html");
    const [wrap, rail, first] = await Promise.all([page.locator(".editwrap").boundingBox(), page.locator("#rail").boundingBox(), page.locator("#rail .railLine").first().boundingBox()]);
    expect(Math.abs(rail.x - wrap.x)).toBeLessThan(1);
    const st = await page.evaluate(() => { const r = getComputedStyle($("rail")), c = getComputedStyle($("code")); return { align: r.textAlign, padL: c.paddingLeft, padR: c.paddingRight, dir: c.direction }; });
    expect(st).toEqual({ align: "right", padL: "56px", padR: "16px", dir: "ltr" });
    expect(first.x + first.width).toBeLessThanOrEqual(wrap.x + 56 - 12); // a gap before the code
  });
}

// GAP-37: the collapsed sidebar toggle went with the sidebar (F-033); the rail's buttons keep names and tooltips at every width.
test("GAP-37 / F-033: rail buttons are named, with tooltips, including the icon-only tablet rail", async ({ page }) => {
  await page.setViewportSize({ width: 1024, height: 768 });
  await openApp(page, "/app.html#lang=ar");
  for (const [id, key] of [["#navLessons", "navLessons"], ["#navGallery", "navGallery"], ["#navProjects", "navProjects"], ["#navHelp", "navHelp"], ["#navBadges", "navBadges"]]) {
    await expect(page.locator(id)).toHaveAccessibleName(await t(page, key));
    await expect(page.locator(id)).toHaveAttribute("title", await t(page, key));
  }
  await expect(page.locator("#hc")).toHaveAccessibleName(await t(page, "contrast"));
});

// GAP-38: the Arabic syntax message put the quoted colon on the wrong side of its backticks.
test("GAP-38: the colon in the Arabic syntax message is isolated as left-to-right text", async ({ page }) => {
  await openApp(page, "/app.html#lang=ar");
  await page.fill("#code", "import turtle\nt = turtle.Turtle()\nfor i in range(4)\n    t.forward(50)\n");
  await runAndWait(page);
  await expect(page.locator("#debugInfo")).toContainText("\u2066:\u2069"); // GAP-48: the backticks became a <code> element inside the isolate
  await expect(page.locator("#debugInfo code")).toHaveText(":");
});

// GAP-39: card titles rendered larger than panel headings, and several colours and sizes were off the DESIGN.md scale.
test("GAP-39: card titles, the status text and the start arrow use the design tokens", async ({ page }) => {
  await openApp(page);
  const v = await page.evaluate(() => {
    const cs = (q, p) => getComputedStyle(document.querySelector(q))[p];
    return { box: cs("#lesson .box h3", "fontSize"), head: cs("#panelTitle", "fontSize"), info: cs("#debugInfo", "fontSize"), arrow: cs(".center", "borderLeftColor"), wrap: cs("#lesson .box p", "textWrap") };
  });
  expect(parseFloat(v.box)).toBeLessThanOrEqual(parseFloat(v.head));
  expect(v.info).toBe("14px"); // F-033 tokens
  expect(v.arrow).toBe("rgb(20, 184, 166)"); // the turquoise run colour
  expect(v.wrap).toContain("pretty");
});

// GAP-41: a new lesson opened with the previous lesson's drawing on the paper (no start arrow) and its Output and Errors.
test.describe("GAP-41: a lesson change starts with a blank sheet and empty results", () => {
  const CODE = "import turtle\nt = turtle.Turtle()\nt.forward(80)\nprint('hello')\nturtle.done()\n";
  const changes = [
    ["the card's Next", async (page) => { await page.click("#lessonCardDone"); await page.click("#lessonCardNext"); }],
    ["the lesson dropdown", (page) => selectLesson(page, 1)],
    ["the sidebar", (page) => clickLesson(page, 1)],
    ["a deep link", (page) => page.evaluate(() => { location.hash = "lesson=l2-turn-the-turtle"; })],
  ];
  for (const [how, go] of changes) {
    test(`via ${how}`, async ({ page }) => {
      await openApp(page);
      await page.fill("#code", CODE);
      await runAndWait(page);
      await expect(page.locator("#out")).toHaveText("hello");
      expect(await page.locator("#target").evaluate((el) => el.childElementCount)).toBeGreaterThan(0);
      await go(page);
      await expect(page.locator("#lessonSelect")).toHaveValue("1");
      expect(await page.locator("#target").evaluate((el) => el.childElementCount)).toBe(0);
      await expect(page.locator(".center")).toBeVisible(); // the start arrow is back
      await expect(page.locator("#out")).toHaveText(await t(page, "outputPlaceholder"));
      await expect(page.locator("#err")).toHaveText(await t(page, "noErrors"));
      await expect(page.locator("#debugInfo")).toBeHidden(); // Normal mode idle
    });
  }

  test("a language switch keeps the drawing and output", async ({ page }) => {
    await openApp(page);
    await page.fill("#code", CODE);
    await runAndWait(page);
    await page.selectOption("#langSelect", "ar");
    expect(await page.locator("#target").evaluate((el) => el.childElementCount)).toBeGreaterThan(0);
    await expect(page.locator("#out")).toHaveText("hello");
  });
});

// GAP-42: in high contrast the progress track was light (0/51 read as a full bar), the toggle showed no on state, and Clear / Tools had no edge.
test("GAP-42: high contrast shows its state, an empty progress track and edged pills", async ({ page }) => {
  await openApp(page);
  await expect(page.locator("#hc")).toHaveAttribute("aria-pressed", "false");
  await page.click("#hc");
  await expect(page.locator("#hc")).toHaveAttribute("aria-pressed", "true");
  const v = await page.evaluate(() => ({ track: getComputedStyle(document.querySelector(".progress")).backgroundColor, toggle: getComputedStyle($("hc")).backgroundColor, clear: getComputedStyle($("clearBtn")).borderTopWidth, tools: getComputedStyle($("toolsBtn")).borderTopWidth }));
  expect(v).toEqual({ track: "rgb(0, 0, 0)", toggle: "rgb(255, 255, 255)", clear: "2px", tools: "2px" });
  await openApp(page); // stored, and the state is restored on load
  await expect(page.locator("#hc")).toHaveAttribute("aria-pressed", "true");
});

// GAP-43: "No errors" was shown on the error-pink panel.
test("GAP-43: the Errors panel is berry only when it holds an error", async ({ page }) => {
  await openApp(page);
  const bg = () => page.locator("#err").evaluate((el) => getComputedStyle(el).backgroundColor);
  await runAndWait(page);
  await expect(page.locator("#err")).toHaveText(await t(page, "successErr"));
  expect(await bg()).toBe("rgb(244, 245, 251)"); // F-033: the pale indigo ground
  await page.fill("#code", "import turtle\nt = turtle.Turtle()\nfor i in range(4)\n    t.forward(50)\n");
  await runAndWait(page);
  expect(await bg()).toBe("rgb(253, 236, 239)"); // F-033: a pale pomegranate
});

// GAP-44: the paused banner said "Paused before line N … Python is reading this instruction"; it now says which line runs next.
// The Ctrl+Enter hint also showed on touch screens, which have no keyboard shortcut.
test("GAP-44: the paused banner says which line runs next", async ({ page }) => {
  await openApp(page);
  await page.fill("#code", "import turtle\nt = turtle.Turtle()\nfor i in range(3):\n    t.forward(30)\n");
  await setRunMode(page, "step");
  await page.selectOption("#stepSpeed", "900");
  await page.evaluate(() => { window.__r = run(); });
  await expect(page.locator("#pauseBtn")).toBeEnabled();
  await page.click("#pauseBtn");
  await expect(page.locator("#debugInfo")).toHaveClass(/\bpaused\b/);
  const n = Number(await page.locator("#rail .railLine.current").textContent());
  await expect(page.locator("#debugInfo")).toContainText(await page.evaluate((k) => T("pausedLine")(k, ""), n).then((x) => x.replace(/:\s*$/, "")));
  await expect(page.locator("#debugInfo")).toContainText(`Line ${n} runs next`);
  await page.click("#stopTop");
});

test.describe("GAP-44: touch screens", () => {
  test.use({ hasTouch: true, isMobile: true, viewport: { width: 390, height: 844 } });
  test("no Ctrl+Enter hint", async ({ page }) => {
    await openApp(page);
    await expect(page.locator("#runHint")).toBeHidden();
  });
});

// GAP-45: the collapsed lesson rail was a bare 📚 with no visible word. F-033: the rail shows a word under each icon above 1180 px.
for (const lang of ["en", "ar"]) {
  test(`GAP-45 / F-033: the rail shows a visible label under each icon (${lang})`, async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await openApp(page, lang === "ar" ? "/app.html#lang=ar" : "/app.html");
    const tg = page.locator("#navLessons");
    await expect(tg.locator(".navLabel")).toHaveText(await t(page, "navLessons"));
    await expect(tg.locator(".navLabel")).toBeVisible();
    const [b, r] = await Promise.all([tg.boundingBox(), tg.locator(".navLabel").boundingBox()]);
    expect(r.x >= b.x && r.x + r.width <= b.x + b.width + 0.5, "label fits the button").toBe(true);
  });
}

// GAP-46: drift left after GAP-39: a generic green on the current gutter line and two sizes off the type scale.
test("GAP-46: gutter highlight and small text use the design tokens", async ({ page }) => {
  await openApp(page);
  const v = await page.evaluate(() => ({ sub: getComputedStyle(document.querySelector(".sub")).fontSize, vars: getComputedStyle($("varsList")).fontSize }));
  expect(v).toEqual({ sub: "13px", vars: "13px" }); // F-033 type scale
  const css = await page.evaluate(() => [...document.styleSheets].flatMap((s) => [...s.cssRules]).map((r) => r.cssText).join("\n"));
  expect(css).not.toContain("rgba(34, 197, 94, 0.16)");
});

// GAP-47: Stop is not an error, and the drawing stays.
const inked = (page) => page.evaluate(() => [...document.querySelectorAll("#target canvas")].reduce((n, c) => { const d = c.getContext("2d").getImageData(0, 0, c.width, c.height).data; for (let i = 3; i < d.length; i += 4) if (d[i]) n++; return n; }, 0));
for (const mode of ["normal", "step"]) {
  test(`GAP-47: Stop keeps the drawing and shows a calm message, not an error (${mode})`, async ({ page }) => {
    await openApp(page);
    await page.fill("#code", "import turtle\nt = turtle.Turtle()\nt.speed(1)\nfor i in range(200):\n    t.forward(40)\n    t.right(37)\n");
    await setRunMode(page, mode);
    if (mode === "step") await page.selectOption("#stepSpeed", "200");
    const running = page.evaluate(() => run());
    await expect.poll(() => inked(page)).toBeGreaterThan(0);
    await page.waitForTimeout(600);
    await page.click("#stopTop");
    await running;
    const kept = await inked(page);
    expect(kept).toBeGreaterThan(0);
    await page.waitForTimeout(600); // the old delayed clear ran at 150 ms
    expect(await inked(page), "the drawing is neither cleared nor still growing").toBe(kept);
    await expect(page.locator("#debugInfo")).toHaveText(await t(page, "stopped"));
    await expect(page.locator("#debugInfo")).not.toHaveClass(/\berror\b/);
    await expect(page.locator('.runTabs [data-run-tab="output"]')).toHaveClass(/\bactive\b/);
    await expect(page.locator("#err")).toHaveText(await t(page, "noErrors"));
  });
}

// GAP-48: error copy says what is wrong, shows `code` as code, and the Arabic topic has no stray colon.
for (const lang of ["en", "ar"]) {
  test(`GAP-48: a missing colon gets its own message with the colon as code (${lang})`, async ({ page }) => {
    await openApp(page, lang === "ar" ? "/app.html#lang=ar" : "/app.html");
    await selectLesson(page, 12);
    await runAndWait(page);
    for (const sel of ["#debugInfo"]) { // F-034: the Errors panel no longer repeats the message
      await expect(page.locator(`${sel} code`)).toHaveText(":");
      expect(await page.locator(sel).textContent()).not.toContain("`");
    }
    await expect(page.locator("#lessonConcept")).not.toHaveText(/:\s*$/);
    await page.fill("#code", "import turtle\nt = turtle.Turtle(\nt.forward(10)\n");
    await runAndWait(page);
    expect(await page.locator("#debugInfo").textContent()).not.toContain("`");
  });
}

// GAP-49: the tour rings each step's area and ends at the top with Run focused.
test("GAP-49: the welcome tour rings its target and ends with Run focused at the top", async ({ page }) => {
  await page.addInitScript(() => localStorage.setItem("tl.buddy.v1", JSON.stringify({ toured: false, quiet: true })));
  await page.setViewportSize({ width: 390, height: 844 });
  await openApp(page);
  const next = page.locator('#buddyActions [data-tour="next"]');
  await expect(next).toBeVisible();
  await expect(page.locator(".tourTarget")).toHaveCount(0); // step 1 has no target
  await next.click();
  await expect(page.locator("#lessonCard.tourTarget")).toHaveCount(1);
  for (let i = 1; i < 7; i++) await next.click();
  await expect(page.locator(".tourTarget")).toHaveCount(0); // the last step talks about everything
  await next.click(); // Done
  await expect(page.locator(".tourTarget")).toHaveCount(0);
  await expect(page.locator("#runBtn")).toBeFocused();
  expect(await page.evaluate(() => scrollY)).toBe(0);
});

// GAP-50: no element renders an old-palette colour (pre-F-033 navy, green, violet, berry, hairline and washes) in any panel.
test("GAP-50: nothing on screen uses the old palette, in any panel or menu", async ({ page }) => {
  await openApp(page);
  const OLD = ["rgb(238, 244, 255)", "rgb(20, 33, 61)", "rgb(89, 101, 121)", "rgb(29, 167, 128)", "rgb(108, 99, 255)", "rgb(239, 71, 111)", "rgb(217, 225, 242)", "rgb(245, 247, 255)", "rgb(248, 250, 252)", "rgb(16, 24, 39)"];
  const scan = () => page.evaluate((OLD) => {
    const hits = [];
    for (const el of document.querySelectorAll("body *")) {
      if (!el.getClientRects().length) continue;
      const cs = getComputedStyle(el);
      for (const prop of ["backgroundColor", "color", "borderTopColor", "fill", "stroke"]) {
        if (!OLD.includes(cs[prop]) || (prop === "borderTopColor" && cs.borderTopWidth === "0px")) continue;
        hits.push(`${el.id || el.className || el.tagName} ${prop} ${cs[prop]}`);
      }
    }
    return hits;
  }, OLD);
  const found = [...(await scan())];
  for (const g of ["lessons", "gallery", "projects", "help", "badges"]) {
    await page.evaluate((g) => openPanel(g), g);
    found.push(...(await scan()));
  }
  await page.evaluate(() => { closePanel(false); buddy.pos = { x: 0.5, y: 0.5 }; buddyApplyPos(); });
  await expect(page.locator("#buddyDock")).toHaveClass(/\bplaced\b/);
  found.push(...(await scan())); // Robo away from his dock
  expect(found).toEqual([]);
});
