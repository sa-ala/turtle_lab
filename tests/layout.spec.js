// Lesson-first layout (ROADMAP F-019 PR A): lesson card, one button per action, new-output notice.
import { test, expect, openApp, runAndWait, t, selectLesson, expectRunSucceeded, openLearnTab, setRunMode } from "./fixtures.js";

const inViewport = (page, sel) => page.locator(sel).evaluate((e) => {
  const r = e.getBoundingClientRect();
  return r.width > 0 && r.height > 0 && r.top >= 0 && r.left >= 0 && r.bottom <= innerHeight && r.right <= innerWidth;
});

for (const [width, height] of [[1440, 900], [1280, 720]]) {
  for (const lang of ["en", "ar"]) {
    test(`AC1: goal, challenge and I did it! are visible without scrolling at ${width}x${height} (${lang})`, async ({ page }) => {
      await page.setViewportSize({ width, height });
      await openApp(page);
      if (lang === "ar") await page.selectOption("#langSelect", "ar");
      const l = await page.evaluate(() => lessonData(current));
      await expect(page.locator("#lessonCardGoal")).toHaveText(l.goal);
      await expect(page.locator("#lessonCardChallenge")).toHaveText(l.challenge);
      await expect(page.locator("#lessonCardDone")).toHaveText(await t(page, "cardMark"));
      for (const sel of ["#lessonCardGoal", "#lessonCardChallenge", "#lessonCardDone", "#runBtn", "#stopTop"]) expect(await inViewport(page, sel), sel).toBe(true);
    });
  }
}

test("AC2: the card's I did it! completes the lesson like the Challenges button, and persists", async ({ page }) => {
  await openApp(page);
  await selectLesson(page, 2);
  await page.click("#lessonCardDone");
  await expect(page.locator("#progressText")).toHaveText(await page.evaluate(() => T("progress")(1, lessons.length)));
  await expect(page.locator('#lessonList .lesson[data-i="2"]')).toContainText("✓");
  await page.reload();
  await expect(page.locator('#lessonList .lesson[data-i="2"]')).toContainText("✓");
});

test("AC3: Run, Stop, Clear and Reset lesson code each exist once; Ctrl+Enter still runs", async ({ page }) => {
  await openApp(page);
  for (const id of ["runTop", "clearTop", "resetTop"]) await expect(page.locator("#" + id)).toHaveCount(0);
  await expect(page.locator(".appBar button")).toHaveCount(0); // F-033: the header holds the brand and the language select
  await expect(page.locator("#navRail #hc")).toHaveCount(1); // High contrast is in the rail
  for (const key of ["run", "stop", "clear", "resetLesson"]) {
    const label = await t(page, key);
    const exact = new RegExp(`^\\s*${label.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}\\s*$`);
    await expect(page.locator("button", { hasText: exact }), key).toHaveCount(1);
  }
  await page.focus("#code");
  await page.keyboard.press("Control+Enter");
  await page.waitForFunction(() => activeRun === null && E.err.textContent === T("successErr"));
  await expectRunSucceeded(page);
});

test("AC4: print() output off screen shows a New output chip that scrolls to it", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 }); // F-033: on wide screens Output is always on screen; on phones it is under the drawing
  await openApp(page);
  await selectLesson(page, 3); // Comments and Print Messages
  await page.evaluate(() => scrollTo(0, 0));
  await page.evaluate(() => run());
  await expect(page.locator("#newOutput")).toBeVisible();
  await expect(page.locator("#newOutput")).toHaveText(await t(page, "newOutput"));
  await expect(page.locator("#tab-output")).toHaveClass(/\bhasNew\b/);
  await page.click("#newOutput");
  await expect(page.locator("#newOutput")).toBeHidden();
  expect(await inViewport(page, "#out")).toBe(true);
});

test("AC4: no notice at 1440 px, where Output is always on screen", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await openApp(page);
  await selectLesson(page, 3);
  await runAndWait(page);
  expect(await inViewport(page, "#out")).toBe(true);
  await expect(page.locator("#newOutput")).toBeHidden();
});

test("AC4: no notice when nothing is printed", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await openApp(page);
  await runAndWait(page); // lesson 1 prints nothing but the app's own success line
  await expect(page.locator("#newOutput")).toBeHidden();
});

test("More about this lesson opens This lesson in the Lessons panel (F-033)", async ({ page }) => {
  await openApp(page);
  await page.click("#lessonCardMore");
  await expect(page.locator("#sidePanel")).toBeVisible();
  await expect(page.locator("#navLessons")).toHaveAttribute("aria-expanded", "true");
  await expect(page.locator('.learn .tab[data-tab="lesson"]')).toHaveAttribute("aria-selected", "true");
  expect(await inViewport(page, '.learn .tab[data-tab="lesson"]')).toBe(true);
});

// F-019 PR B
test("AC5: only the current level is open; headings show done/total and aria-expanded", async ({ page }) => {
  await openApp(page);
  await openLearnTab(page, "allLessonsPanel");
  const groups = page.locator("#lessonList .levelGroup");
  await expect(groups).toHaveCount(13);
  await expect(page.locator("#levelBtn-0")).toHaveAttribute("aria-expanded", "true");
  for (let k = 1; k < 13; k++) await expect(page.locator(`#levelBtn-${k}`)).toHaveAttribute("aria-expanded", "false");
  await expect(page.locator('#lessonList .lesson[data-i="0"]')).toBeVisible();
  await expect(page.locator('#lessonList .lesson[data-i="3"]')).toBeHidden();
  await expect(page.locator("#levelBtn-0 .lvCount")).toHaveText(await page.evaluate(() => T("levelProgress")(0, 3)));

  await page.keyboard.press("Escape");
  await page.selectOption("#lessonSelect", "29"); // lesson 30, Level 8
  await page.click("#lessonCardDone");
  await openLearnTab(page, "allLessonsPanel");
  await expect(page.locator('#lessonList .lesson[data-i="29"]')).toBeVisible();
  await expect(page.locator("#levelBtn-7 .lvCount")).toHaveText(await page.evaluate(() => T("levelProgress")(1, 3)));
  await expect(page.locator("#levelBtn-7")).toHaveAttribute("aria-expanded", "true"); // rebuild keeps it open

  await page.click("#levelBtn-1");
  await expect(page.locator('#lessonList .lesson[data-i="3"]')).toBeVisible();
  await page.click("#levelBtn-1");
  await expect(page.locator('#lessonList .lesson[data-i="3"]')).toBeHidden();
});

test("AC5: level headings are translated and keep their state in Arabic", async ({ page }) => {
  await openApp(page);
  await openLearnTab(page, "allLessonsPanel");
  await page.click("#levelBtn-2");
  await page.selectOption("#langSelect", "ar");
  await expect(page.locator("#levelBtn-0 .lvName")).toHaveText(await page.evaluate(() => LEVEL_AR[lessons[0].level]));
  await expect(page.locator("#levelBtn-0 .lvCount")).toHaveText(await page.evaluate(() => T("levelProgress")(0, 3)));
  await expect(page.locator("#levelBtn-2")).toHaveAttribute("aria-expanded", "true");
});

test("AC6: Reset progress is only in Teacher & Parent, and works there", async ({ page }) => {
  await openApp(page);
  await expect(page.locator("#resetProgress")).toHaveCount(0);
  await page.click("#lessonCardDone");
  await expect(page.locator("#progressText")).toHaveText(await page.evaluate(() => T("progress")(1, lessons.length)));
  await openLearnTab(page, "teacher");
  page.once("dialog", (d) => d.accept());
  await page.click("#resetTeacher");
  await expect(page.locator("#progressText")).toHaveText(await page.evaluate(() => T("progress")(0, lessons.length)));
});

test("the start marker is an arrow that hides once a run draws, and returns after Clear", async ({ page }) => {
  await openApp(page);
  const marker = page.locator("#stage .center");
  await expect(marker).toBeVisible();
  expect(await marker.evaluate((e) => getComputedStyle(e).borderLeftWidth)).toBe("16px");
  await runAndWait(page);
  await expect(marker).toBeHidden();
  await page.click("#clearBtn");
  await expect(marker).toBeVisible();
});

// F-020 PR A: lesson card clarity
test("F-020: completion is a Mark challenge done button, not a second green button; Done! after completing", async ({ page }) => {
  await openApp(page);
  const done = page.locator("#lessonCardDone");
  await expect(done).toHaveText(await t(page, "cardMark"));
  await expect(done).toHaveAttribute("aria-pressed", "false");
  const [runBg, doneBg] = await page.evaluate(() => [getComputedStyle(runBtn).backgroundImage + getComputedStyle(runBtn).backgroundColor, getComputedStyle(lessonCardDone).backgroundImage + getComputedStyle(lessonCardDone).backgroundColor]);
  expect(doneBg).not.toBe(runBg);
  await done.click();
  await expect(done).toHaveText(await t(page, "cardDone"));
  await expect(done).toHaveAttribute("aria-pressed", "true");
  await done.click(); // a second click changes nothing
  await expect(page.locator("#starText")).toHaveText(await page.evaluate(() => T("stars")(1)));
});

for (const lang of ["en", "ar"]) {
  test(`F-020: a successful run nudges the challenge until the lesson changes or is marked done (${lang})`, async ({ page }) => {
    await openApp(page);
    if (lang === "ar") await page.selectOption("#langSelect", "ar");
    await expect(page.locator("#lessonCardNudge")).toBeHidden();
    await runAndWait(page);
    await expect(page.locator("#lessonCardNudge")).toBeVisible();
    await expect(page.locator("#lessonCardNudge")).toHaveText(await t(page, "cardNudge"));
    await expect(page.locator("#lessonCard")).toHaveClass(/(^| )nudge( |$)/);
    await selectLesson(page, 1);
    await expect(page.locator("#lessonCardNudge")).toBeHidden();
    await runAndWait(page);
    await page.click("#lessonCardDone");
    await expect(page.locator("#lessonCardNudge")).toBeHidden();
  });
}

test("F-020: a failed run does not nudge", async ({ page }) => {
  await openApp(page);
  await selectLesson(page, 12); // missing colon
  await runAndWait(page);
  await expect(page.locator("#lessonCardNudge")).toBeHidden();
});

test("F-020: the idle banner is hidden in Normal mode and shown in Step mode, during runs and on errors", async ({ page }) => {
  await openApp(page);
  await expect(page.locator("#debugInfo")).toBeHidden();
  await setRunMode(page, "step");
  await expect(page.locator("#debugInfo")).toBeVisible();
  await expect(page.locator("#debugInfo")).toHaveText(await t(page, "debugStep"));
  await setRunMode(page, "normal");
  await expect(page.locator("#debugInfo")).toBeHidden();
  await selectLesson(page, 12);
  await runAndWait(page);
  await expect(page.locator("#debugInfo")).toBeVisible();
});

// F-020 PR B: editor header bar
for (const lang of ["en", "ar"]) {
  test(`F-020 AC7: Run Mode sits in the Run group; no separate Run Mode row when idle (${lang})`, async ({ page }) => {
    await openApp(page);
    if (lang === "ar") await page.selectOption("#langSelect", "ar");
    await expect(page.locator(".runActions #runMode")).toHaveCount(1);
    await expect(page.locator(".stepRow #stepSpeedControl")).toHaveCount(1); // F-033 PR 3: at the end of the step row
    await expect(page.locator("#modeSwitch")).toHaveAccessibleName(await t(page, "runMode")); // F-033: a Normal / Step-by-step switch
    await expect(page.locator(".runActions #modeSwitch [role=radio]")).toHaveCount(2);
    await expect(page.locator("#debugbar")).toBeHidden();
    await expect(page.locator("#runHint")).toHaveCount(0); // F-033: the shortcut lives in Run's tooltip
    await expect(page.locator("#runBtn")).toHaveAttribute("title", await t(page, "keyboard"));
    await expect(page.locator("#runBtn")).toHaveAttribute("aria-keyshortcuts", "Control+Enter Meta+Enter");
    await expect(page.locator(".lbMeta span")).toHaveCount(3); // lesson number, level, concept
  });
}

test("F-020 AC7: in Step mode, Step speed joins the Run group and the step bar appears only during the run", async ({ page }) => {
  await openApp(page);
  await expect(page.locator("#stepSpeedControl")).toBeHidden();
  await setRunMode(page, "step");
  await expect(page.locator("#stepSpeedControl")).toBeVisible();
  await expect(page.locator("#runHint")).toBeHidden();
  await expect(page.locator("#debugbar")).toBeHidden();
  await page.selectOption("#stepSpeed", "900");
  await page.evaluate(() => { window.__done = run(); });
  await expect(page.locator("#debugbar")).toBeVisible();
  await expect(page.locator("#pauseBtn")).toBeVisible();
  await page.click("#stopTop");
  await page.evaluate(() => window.__done);
  await expect(page.locator("#debugbar")).toBeHidden();
});

test("F-020 AC7 / F-033: file actions sit in the More menu; Run is the one turquoise button", async ({ page }) => {
  await openApp(page);
  for (const id of ["resetBtn", "copyBtn", "pyBtn"]) await expect(page.locator(`#moreMenu #${id}`)).toHaveCount(1);
  const bg = await page.evaluate(() => [...document.querySelectorAll("button")].filter((b) => b.offsetParent && getComputedStyle(b).backgroundColor === "rgb(20, 184, 166)").map((b) => b.id));
  expect(bg).toEqual(["runBtn"]);
});

// Header, footer and sidebar height
test("the header scrolls with the page and the logo links to the landing page", async ({ page }) => {
  await openApp(page);
  expect(["static", "relative"]).toContain(await page.locator(".appBar").evaluate((e) => getComputedStyle(e).position));
  await expect(page.locator(".appBar a.brand")).toHaveAttribute("href", "index.html");
});

for (const path of ["/app.html", "/offline/app.html"]) for (const lang of ["en", "ar"]) {
  test(`the footer links home and to GitHub without an author credit (${path}, ${lang})`, async ({ page }) => {
    await openApp(page, path);
    if (lang === "ar") await page.selectOption("#langSelect", "ar");
    await expect(page.locator("#footerAuthor")).toHaveCount(0);
    await expect(page.locator("#footerHome")).toHaveText(await t(page, "footerHome"));
    await expect(page.locator("#footerHome")).toHaveAttribute("href", path === "/app.html" ? "index.html" : "https://sa-ala.github.io/turtle_lab/");
    await expect(page.locator("#footerRepo")).toHaveText(await t(page, "footerRepo"));
    await expect(page.locator("#footerRepo")).toHaveAttribute("href", "https://github.com/sa-ala/turtle_lab");
    await expect(page.locator("#footerRepo")).toHaveAttribute("rel", "noopener noreferrer");
    await expect(page.locator("#footerNav")).toHaveAttribute("aria-label", await t(page, "footerLabel"));
  });
}

test("F-033: the Lessons panel reaches the bottom of the window and its list scrolls inside", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await openApp(page);
  await openLearnTab(page, "allLessonsPanel");
  expect(await page.locator("#sidePanel").evaluate((e) => Math.round(e.getBoundingClientRect().bottom))).toBe(900);
  for (let i = 1; i < 13; i++) if ((await page.locator(`#levelBtn-${i}`).getAttribute("aria-expanded")) !== "true") await page.click(`#levelBtn-${i}`);
  expect(await page.locator(".panelBody").evaluate((e) => e.scrollHeight > e.clientHeight)).toBe(true);
  expect(await page.locator("#sidePanel").evaluate((e) => Math.round(e.getBoundingClientRect().bottom))).toBe(900);
});
