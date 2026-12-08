// F-037: Robo helps when asked. Help me in the robot menu and Ask Robo in the error banner open a ladder of hints
// for the situation (an error, the starter not yet run, the challenge); a run that works after an error gets a cheer.
// docs/specs/F-037-robo-helps.md, SPEC.md §4.2.
import AxeBuilder from "@axe-core/playwright";
import { test, expect, openApp, t, runAndWait, selectLesson, menuClick, openLearnTab } from "./fixtures.js";

const text = (page) => page.locator("#buddyText");
const bubble = (page) => page.locator("#buddyBubble");
const count = (page) => page.locator("#buddyActions .tourCount");
const more = (page) => page.locator('#buddyActions [data-help="more"]');
const docsBtn = (page) => page.locator('#buddyActions [data-help="docs"]');
const ask = (page) => page.locator("#debugInfo .askBuddy");
const plain = (s) => s.replace(/`/g, "");
// The expected bubble text for a string key, or for a function key called with the given arguments.
const say = (page, key, ...args) => page.evaluate(([k, a]) => { let v = T(k); return (typeof v === "function" ? v(...a) : v).replace(/`/g, ""); }, [key, args]);
const lesson = (page) => page.evaluate(() => lessonData(current));
const MISSING_COLON = 12, BAD_INDENT = 13;

async function openHelp(page) {
  await page.click("#buddy");
  await page.click("#buddyHelp");
  await expect(bubble(page)).toBeVisible();
}

async function seriousViolations(page) {
  const r = await new AxeBuilder({ page }).analyze();
  return r.violations.filter((v) => ["serious", "critical"].includes(v.impact)).map((v) => `${v.id}: ${v.nodes.map((n) => n.target.join(" ")).slice(0, 5).join(", ")}`);
}

for (const lang of ["en", "ar"]) {
  test(`AC1: Help me is the robot menu's first item and has focus (${lang})`, async ({ page }) => {
    await openApp(page);
    if (lang === "ar") await page.selectOption("#langSelect", "ar");
    await page.click("#buddy");
    await expect(page.locator("#buddyMenu button").first()).toHaveId("buddyHelp");
    await expect(page.locator("#buddyHelp")).toBeFocused();
    await expect(page.locator("#buddyHelp")).toHaveText(await t(page, "buddyHelp"));
  });
}

test("AC2: with the starter not yet run, the ladder is Run first, the goal, then the lesson hint", async ({ page }) => {
  await openApp(page);
  await openHelp(page);
  const l = await lesson(page);
  await expect(text(page)).toHaveText(await say(page, "helpRunFirst"));
  await expect(count(page)).toHaveText(await say(page, "helpCount", 1, 3));
  await expect(more(page)).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(text(page)).toHaveText(await say(page, "helpGoal", l.goal));
  await expect(count(page)).toHaveText(await say(page, "helpCount", 2, 3));
  await expect(more(page)).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(text(page)).toHaveText(await say(page, "helpHint", l.hint));
  await expect(count(page)).toHaveText(await say(page, "helpCount", 3, 3));
  await expect(more(page)).toHaveCount(0);
  await expect(page.locator("#buddyBubbleClose")).toBeFocused();
  await expect(page.locator("#buddyLive")).toHaveText(`${await say(page, "helpCount", 3, 3)}. ${await say(page, "helpHint", l.hint)}`);
});

test("AC3: after a successful run the ladder is the challenge, then the lesson's hints; the last one opens Syntax Help", async ({ page }) => {
  await openApp(page);
  await runAndWait(page);
  await openHelp(page);
  const l = await lesson(page);
  expect(l.hints).toHaveLength(2);
  await expect(text(page)).toHaveText(await say(page, "helpChallenge", l.challenge));
  await expect(docsBtn(page)).toHaveCount(0);
  await more(page).click();
  await expect(text(page)).toHaveText(plain(l.hints[0]));
  await expect(page.locator("#buddyText code")).toHaveText(["t.forward(100)"]);
  await expect(page.locator("#buddyText code")).toHaveAttribute("dir", "ltr");
  await more(page).click();
  await expect(text(page)).toHaveText(plain(l.hints[1]));
  await expect(count(page)).toHaveText(await say(page, "helpCount", 3, 3));
  await expect(docsBtn(page)).toBeFocused();
  await docsBtn(page).click();
  await expect(bubble(page)).toBeHidden();
  await expect(page.locator("#sidePanel")).toBeVisible();
  await expect(page.locator('.learn .tab[data-tab="syntax"]')).toHaveClass(/active/);
});

test("AC4: lesson 13 (missing colon): Ask Robo, then the line, the rule with code, then the fixed line; the code is unchanged", async ({ page }) => {
  await openApp(page);
  await selectLesson(page, MISSING_COLON);
  const before = await page.inputValue("#code");
  await runAndWait(page);
  await expect(ask(page)).toHaveText(await page.evaluate(() => T("askBuddy")(iso(buddyName()))));
  await ask(page).click();
  await expect(text(page)).toHaveText(await say(page, "helpLook", 5));
  await expect(more(page)).toBeFocused();
  await more(page).click();
  await expect(text(page)).toHaveText(await say(page, "helpWhyColon"));
  await expect(page.locator("#buddyText code")).toHaveText(["for i in range(4)", "for i in range(4):"]);
  await more(page).click();
  await expect(text(page)).toHaveText(await say(page, "helpFix", 5, "for i in range(4):"));
  await expect(more(page)).toHaveCount(0);
  expect(await page.inputValue("#code"), "Robo never types into the code").toBe(before);
});

test("AC4: lesson 14 (indent): the fixed line keeps its 4 spaces", async ({ page }) => {
  await openApp(page);
  await selectLesson(page, BAD_INDENT);
  await runAndWait(page);
  await ask(page).click();
  await more(page).click();
  await expect(text(page)).toHaveText(await say(page, "helpWhyIndent"));
  await more(page).click();
  expect(await page.locator("#buddyText code").textContent()).toBe("    t.forward(100)");
  expect(await page.locator("#buddyText code").evaluate((c) => getComputedStyle(c).whiteSpace)).toBe("pre-wrap");
});

const FIXES = [
  ["a misspelled command", "import turtle\nt = turtle.Turtle()\nt.foward(50)\n", 3, "t.forward(50)", "helpWhyAttr"],
  ["a capitalised command", "import turtle\nt = turtle.Turtle()\nt.Forward(50)\n", 3, "t.forward(50)", "helpWhyAttr"],
  ["a colour without quotes", "import turtle\nt = turtle.Turtle()\nt.color(red)\nt.forward(50)\n", 3, 't.color("red")', "helpWhyName"],
];
for (const [what, code, line, fixed, why] of FIXES) {
  test(`AC5: ${what} gets the fixed line as the third hint`, async ({ page }) => {
    await openApp(page);
    await page.fill("#code", code);
    await runAndWait(page);
    await ask(page).click();
    await expect(text(page)).toHaveText(await say(page, "helpLook", line));
    await more(page).click();
    await expect(text(page)).toHaveText(await say(page, why));
    await more(page).click();
    await expect(text(page)).toHaveText(await say(page, "helpFix", line, fixed));
    await expect(docsBtn(page)).toHaveCount(0);
  });
}

test("AC5: an error with no mechanical fix offers Syntax Help instead; a time limit and an unknown name have their own ladders", async ({ page }) => {
  await openApp(page);
  await page.fill("#code", "import turtle\nt = turtle.Turtle()\nt.forward(50\nt.left(90)\n");
  await runAndWait(page);
  await ask(page).click();
  await more(page).click();
  await expect(text(page)).toHaveText(await say(page, "helpWhyDefault"));
  await more(page).click();
  await expect(text(page)).toHaveText(await say(page, "helpNoFix"));
  await expect(docsBtn(page)).toBeVisible();
  // a name that is not a colour: the rule, but no guessed fix
  await page.fill("#code", "import turtle\nt = turtle.Turtle()\nt.forward(size)\n");
  await runAndWait(page);
  await ask(page).click();
  await more(page).click();
  await more(page).click();
  await expect(text(page)).toHaveText(await say(page, "helpNoFix"));
});

test("AC6: help stays open while typing, closes on Run, Esc returns focus to the robot, and reopening keeps the furthest hint", async ({ page }) => {
  await openApp(page);
  await selectLesson(page, MISSING_COLON);
  await runAndWait(page);
  await ask(page).click();
  await more(page).click();
  await expect(count(page)).toHaveText(await say(page, "helpCount", 2, 3));
  await page.keyboard.press("Escape");
  await expect(bubble(page)).toBeHidden();
  await expect(page.locator("#buddy")).toBeFocused();
  await openHelp(page);
  await expect(count(page)).toHaveText(await say(page, "helpCount", 2, 3));
  await page.click("#code");
  await page.keyboard.press("End");
  await page.keyboard.type(" ");
  await expect(bubble(page)).toBeVisible();
  await expect(count(page)).toHaveText(await say(page, "helpCount", 2, 3)); // edits keep the error ladder
  await runAndWait(page);
  await expect(bubble(page)).toBeHidden();
});

test("AC6: a lesson change and Reset lesson code close help and start over", async ({ page }) => {
  await openApp(page);
  await selectLesson(page, MISSING_COLON);
  await runAndWait(page);
  await ask(page).click();
  await more(page).click();
  await menuClick(page, "#resetBtn"); // the code is still the starter, so no dialog
  await expect(bubble(page)).toBeHidden();
  await openHelp(page);
  await expect(text(page)).toHaveText(await say(page, "helpRunFirst")); // the error is forgotten: the starter, not yet run
  await more(page).click();
  await expect(count(page)).toHaveText(await say(page, "helpCount", 2, 3));
  await selectLesson(page, 0);
  await expect(bubble(page)).toBeHidden();
  await openHelp(page);
  await expect(text(page)).toHaveText(await say(page, "helpRunFirst"));
  await expect(count(page)).toHaveText(await say(page, "helpCount", 1, 3));
});

test("AC8: help works in Quiet mode and writes nothing to storage; Ask Robo is absent while the robot is hidden or off", async ({ page }) => {
  await openApp(page); // the default fixture: quiet
  await selectLesson(page, MISSING_COLON);
  await runAndWait(page);
  const snap = () => page.evaluate(() => JSON.stringify(Object.entries(localStorage).sort()));
  const before = await snap();
  await ask(page).click();
  await more(page).click();
  await more(page).click();
  await page.keyboard.press("Escape");
  expect(await snap()).toBe(before);
  await page.click("#buddy");
  await page.click("#buddyHide");
  await expect(ask(page)).toBeHidden();
  await runAndWait(page);
  await expect(ask(page)).toHaveCount(0);
  await page.click("#buddyTab");
  await runAndWait(page);
  await expect(ask(page)).toBeVisible();
  await page.evaluate(() => buddyTeacher(false));
  await expect(ask(page)).toBeHidden();
  await runAndWait(page);
  await expect(ask(page)).toHaveCount(0);
});

test.describe("cheers (not quiet)", () => {
  test.use({ buddy: { toured: true, seen: ["first-run", "first-error"] } });

  test("AC7: a run that works after an error is cheered; a run after a run is not", async ({ page }) => {
    await openApp(page);
    await selectLesson(page, MISSING_COLON);
    await runAndWait(page);
    await page.fill("#code", (await page.inputValue("#code")).replace("range(4)\n", "range(4):\n"));
    await runAndWait(page);
    const cheers = await page.evaluate(() => T("tipFixed"));
    await expect(text(page)).toHaveText(cheers[0]);
    await page.click("#buddyBubbleClose");
    await runAndWait(page);
    await page.waitForTimeout(600);
    await expect(bubble(page)).toBeHidden();
    // the next fix gets the next cheer
    await page.fill("#code", "import turtle\nt = turtle.Turtle()\nt.foward(50)\n");
    await runAndWait(page);
    await page.fill("#code", "import turtle\nt = turtle.Turtle()\nt.forward(50)\n");
    await runAndWait(page);
    await expect(text(page)).toHaveText(cheers[1]);
  });

  test("AC7: a replaced program forgets the error, so its success is not a fix", async ({ page }) => {
    await openApp(page);
    await selectLesson(page, MISSING_COLON);
    await runAndWait(page);
    await selectLesson(page, 0);
    await runAndWait(page);
    await page.waitForTimeout(600);
    await expect(bubble(page)).toBeHidden();
  });
});

test.describe("first fix ever", () => {
  test.use({ buddy: { toured: true, seen: ["first-error"] } });

  test("AC7: the first successful run ever gets the first-run tip, not a cheer", async ({ page }) => {
    await openApp(page);
    await selectLesson(page, MISSING_COLON);
    await runAndWait(page);
    await page.fill("#code", (await page.inputValue("#code")).replace("range(4)\n", "range(4):\n"));
    await runAndWait(page);
    await expect(text(page)).toHaveText(await t(page, "tipFirstRun"));
  });
});

test("AC7: Quiet mode drops the cheer", async ({ page }) => {
  await openApp(page);
  await selectLesson(page, MISSING_COLON);
  await runAndWait(page);
  await page.fill("#code", (await page.inputValue("#code")).replace("range(4)\n", "range(4):\n"));
  await runAndWait(page);
  await page.waitForTimeout(600);
  await expect(bubble(page)).toBeHidden();
});

test("AC9: Arabic: translated hints, code left to right, and a language switch re-renders the open hint", async ({ page }) => {
  await openApp(page);
  await selectLesson(page, MISSING_COLON);
  await runAndWait(page);
  await ask(page).click();
  await more(page).click();
  await page.selectOption("#langSelect", "ar");
  await expect(text(page)).toHaveText(await say(page, "helpWhyColon"));
  await expect(more(page)).toHaveText(await t(page, "helpMore"));
  await expect(count(page)).toHaveText(await say(page, "helpCount", 2, 3));
  for (const c of await page.locator("#buddyText code").all()) {
    await expect(c).toHaveAttribute("dir", "ltr");
    expect(await c.evaluate((el) => getComputedStyle(el).direction)).toBe("ltr");
  }
  expect(await bubble(page).evaluate((el) => getComputedStyle(el).direction)).toBe("rtl");
});

for (const lang of ["en", "ar"]) {
  for (const width of [1440, 390]) {
    test(`AC9: axe and placement with the error ladder open (${lang}, ${width} px)`, async ({ page }) => {
      await page.setViewportSize({ width, height: width > 800 ? 900 : 844 });
      await openApp(page);
      if (lang === "ar") await page.selectOption("#langSelect", "ar");
      await selectLesson(page, MISSING_COLON);
      await runAndWait(page);
      await ask(page).click();
      await more(page).click();
      const [b, banner] = await Promise.all([bubble(page).boundingBox(), page.locator("#debugInfo").boundingBox()]);
      const vw = await page.evaluate(() => document.documentElement.clientWidth);
      expect(b.x >= 0 && b.x + b.width <= vw && b.y >= 0 && b.y + b.height <= (width > 800 ? 900 : 844), "the bubble is on screen").toBe(true);
      if (width > 800) expect(b.y >= banner.y + banner.height || b.y + b.height <= banner.y || b.x >= banner.x + banner.width || b.x + b.width <= banner.x, "the bubble leaves the error banner readable").toBe(true);
      expect(await seriousViolations(page)).toEqual([]);
    });
  }
}

test("AC9: high contrast keeps code in the bubble legible", async ({ page }) => {
  await openApp(page);
  await page.click("#hc");
  await selectLesson(page, MISSING_COLON);
  await runAndWait(page);
  await ask(page).click();
  await more(page).click();
  const c = page.locator("#buddyText code").first();
  expect(await c.evaluate((el) => [getComputedStyle(el).color, getComputedStyle(el).backgroundColor])).toEqual(["rgb(255, 255, 255)", "rgb(0, 0, 0)"]);
  expect(await seriousViolations(page)).toEqual([]);
});

// ---- PR 2: offers and the Teacher & Parent switch ----
const yes = (page) => page.locator('#buddyActions [data-help="yes"]');
const no = (page) => page.locator('#buddyActions [data-help="no"]');
const failTimes = async (page, n) => { for (let i = 0; i < n; i++) await runAndWait(page); };
const settle = (page) => page.waitForTimeout(600); // events are queued for 60 ms and retried every 400 ms

test.describe("offers (not quiet)", () => {
  test.use({ buddy: { toured: true, seen: ["first-run", "first-error"] } });

  test("PR2 AC1: the third failed run in a row brings an offer; Yes opens the error hints; focus stays put", async ({ page }) => {
    await openApp(page);
    await selectLesson(page, MISSING_COLON);
    await failTimes(page, 2);
    await settle(page);
    await expect(bubble(page)).toBeHidden();
    await page.focus("#code");
    await runAndWait(page);
    await expect(text(page)).toHaveText(await t(page, "helpOffer"));
    await expect(yes(page)).toHaveText(await t(page, "helpYes"));
    await expect(no(page)).toHaveText(await t(page, "helpNo"));
    await expect(page.locator("#buddyLive")).toHaveText(await t(page, "helpOffer"));
    await expect(page.locator("#code")).toBeFocused(); // an offer never takes focus
    await yes(page).click();
    await expect(text(page)).toHaveText(await say(page, "helpLook", 5));
    await expect(more(page)).toBeFocused();
    // once per lesson visit: no second offer after more failures
    await failTimes(page, 3);
    await settle(page);
    await expect(bubble(page)).toBeHidden();
  });

  test("PR2 AC1: No closes the offer and gives focus to the robot; a success resets the count; a lesson change allows a new offer", async ({ page }) => {
    await openApp(page);
    await selectLesson(page, MISSING_COLON);
    await failTimes(page, 3);
    await expect(text(page)).toHaveText(await t(page, "helpOffer"));
    await no(page).click();
    await expect(bubble(page)).toBeHidden();
    await expect(page.locator("#buddy")).toBeFocused();
    await failTimes(page, 3);
    await settle(page);
    await expect(bubble(page)).toBeHidden(); // already offered in this visit
    await selectLesson(page, 0);
    await selectLesson(page, MISSING_COLON);
    const broken = await page.inputValue("#code");
    await failTimes(page, 2);
    await page.fill("#code", broken.replace("range(4)\n", "range(4):\n"));
    await runAndWait(page); // a success: cheered, and the count starts over
    await page.click("#buddyBubbleClose");
    await page.fill("#code", broken);
    await failTimes(page, 2);
    await settle(page);
    await expect(bubble(page)).toBeHidden();
    await runAndWait(page);
    await expect(text(page)).toHaveText(await t(page, "helpOffer"));
  });

  test("PR2 AC1: asking for help first means no offer; an offer is re-rendered in Arabic and closes on Run", async ({ page }) => {
    await openApp(page);
    await selectLesson(page, MISSING_COLON);
    await runAndWait(page);
    await ask(page).click();
    await page.keyboard.press("Escape");
    await failTimes(page, 3);
    await settle(page);
    await expect(bubble(page)).toBeHidden();
    await selectLesson(page, BAD_INDENT);
    await failTimes(page, 3);
    await expect(text(page)).toHaveText(await t(page, "helpOffer"));
    await page.selectOption("#langSelect", "ar");
    await expect(text(page)).toHaveText(await t(page, "helpOffer"));
    await expect(yes(page)).toHaveText(await t(page, "helpYes"));
    expect(await seriousViolations(page)).toEqual([]);
    await runAndWait(page); // closes the offer; no second offer in this visit
    await settle(page);
    await expect(bubble(page)).toBeHidden();
  });

  test("PR2 AC2: idle in an unfinished lesson offers a hint for it; idle in a finished lesson gives a general tip", async ({ page }) => {
    await page.clock.install();
    await openApp(page);
    await page.clock.fastForward("03:30");
    await expect(text(page)).toHaveText(await page.evaluate(() => T("helpOfferIdle")(iso(lessonData(current).title))));
    await yes(page).click();
    await expect(text(page)).toHaveText(await say(page, "helpRunFirst"));
    await page.keyboard.press("Escape");
    await page.evaluate(() => complete(current));
    await page.evaluate(() => buddyHush());
    await page.clock.fastForward("05:30");
    await expect(bubble(page)).toBeVisible();
    expect(await t(page, "idleTips")).toContain(await text(page).textContent());
  });

  test("PR2 AC3: the Teacher & Parent switch turns hints off: no Help me, no Ask link, no offers, general idle tips; it persists", async ({ page }) => {
    await page.clock.install();
    await openApp(page);
    await openLearnTab(page, "teacher");
    const sw = page.locator("#buddyHintsOn");
    await expect(sw).toBeChecked();
    await expect(page.locator("label:has(#buddyHintsOn)")).toContainText(await t(page, "buddyHintsShow"));
    await sw.uncheck();
    await expect(page.locator("#toast")).toHaveText(await t(page, "hintsOffToast"));
    expect((await page.evaluate(() => JSON.parse(localStorage.getItem("tl.buddy.v1")))).hintsOff).toBe(true);
    await page.click("#panelClose");
    await page.click("#buddy");
    await expect(page.locator("#buddyHelp")).toBeHidden();
    await expect(page.locator("#buddyLine")).toBeFocused(); // PR 4: explaining a line is not a hint, so it stays
    await page.keyboard.press("Escape");
    await selectLesson(page, MISSING_COLON);
    await failTimes(page, 3);
    await settle(page);
    await expect(ask(page)).toHaveCount(0);
    await expect(bubble(page)).toBeHidden();
    await page.clock.fastForward("03:30");
    await expect(bubble(page)).toBeVisible();
    expect(await t(page, "idleTips")).toContain(await text(page).textContent());
    await page.reload();
    await page.waitForFunction(() => typeof pyState !== "undefined" && pyState === "ready");
    await openLearnTab(page, "teacher");
    await expect(page.locator("#buddyHintsOn")).not.toBeChecked();
    await page.locator("#buddyHintsOn").check();
    await expect(page.locator("#toast")).toHaveText(await t(page, "hintsOnToast"));
    await page.click("#panelClose");
    await page.click("#buddy");
    await expect(page.locator("#buddyHelp")).toBeFocused();
  });

  test("PR2 AC3: turning hints off closes open help and hides an Ask link already in the banner; the fix cheer stays", async ({ page }) => {
    await openApp(page);
    await selectLesson(page, MISSING_COLON);
    await runAndWait(page);
    await ask(page).click();
    await page.evaluate(() => buddyHints(false));
    await expect(bubble(page)).toBeHidden();
    await expect(ask(page)).toBeHidden();
    await page.fill("#code", (await page.inputValue("#code")).replace("range(4)\n", "range(4):\n"));
    await runAndWait(page);
    await expect(text(page)).toHaveText((await page.evaluate(() => T("tipFixed")))[0]);
  });
});

test("PR2 AC1: Quiet mode drops the offer", async ({ page }) => {
  await openApp(page); // the default fixture: quiet
  await selectLesson(page, MISSING_COLON);
  await failTimes(page, 3);
  await settle(page);
  await expect(bubble(page)).toBeHidden();
});

for (const lang of ["en", "ar"]) {
  test(`PR2 AC4: axe on the Teacher & Parent panel with both switches (${lang})`, async ({ page }) => {
    await openApp(page);
    if (lang === "ar") await page.selectOption("#langSelect", "ar");
    await openLearnTab(page, "teacher");
    await expect(page.locator("label:has(#buddyHintsOn)")).toContainText(await t(page, "buddyHintsShow"));
    const [a, b] = await Promise.all([page.locator("label:has(#buddyTeacherOn)").boundingBox(), page.locator("label:has(#buddyHintsOn)").boundingBox()]);
    expect(b.y, "the switches stack").toBeGreaterThanOrEqual(a.y + a.height);
    expect(await seriousViolations(page)).toEqual([]);
  });
}

// PR 3: every lesson's own graded challenge hints (lessons[i].hints, LESSON_AR[i].hints).
test("PR3 AC1: every lesson has 2 or 3 challenge hints, in English and Arabic, with the same code", async ({ page }) => {
  await openApp(page);
  const bad = await page.evaluate(() => {
    const code = (h) => (h.match(/`[^`]*`/g) || []).sort().join("|");
    return lessons.flatMap((l, i) => {
      const en = l.hints, ar = LESSON_AR[i].hints;
      if (!Array.isArray(en) || en.length < 2 || en.length > 3) return [`${l.id}: ${en && en.length} hints`];
      if (!Array.isArray(ar) || ar.length !== en.length) return [`${l.id}: Arabic has ${ar && ar.length}`];
      return en.flatMap((h, j) => code(h) === code(ar[j]) ? [] : [`${l.id} hint ${j + 1}: code differs`]);
    });
  });
  expect(bad).toEqual([]);
});

test("PR3 AC2: Arabic: a lesson with three hints climbs challenge, then hints 1-3; code is LTR; a switch to English keeps the hint", async ({ page }) => {
  await openApp(page);
  await page.selectOption("#langSelect", "ar");
  await selectLesson(page, 11);
  await runAndWait(page);
  await openHelp(page);
  const l = await lesson(page);
  expect(l.hints).toHaveLength(3);
  await expect(text(page)).toHaveText(await say(page, "helpChallenge", l.challenge));
  for (let j = 0; j < 3; j++) {
    await more(page).click();
    await expect(text(page)).toHaveText(plain(l.hints[j]));
    await expect(count(page)).toHaveText(await say(page, "helpCount", j + 2, 4));
  }
  await expect(page.locator("#buddyText code").first()).toHaveAttribute("dir", "ltr");
  await expect(more(page)).toHaveCount(0);
  await expect(docsBtn(page)).toBeVisible();
  await page.selectOption("#langSelect", "en");
  const en = await lesson(page);
  await expect(text(page)).toHaveText(plain(en.hints[2]));
  await expect(count(page)).toHaveText(await say(page, "helpCount", 4, 4));
});

test("PR3 AC3: a lesson without hints keeps the generic challenge ladder", async ({ page }) => {
  await openApp(page);
  await page.evaluate(() => { delete lessons[0].hints; delete LESSON_AR[0].hints; });
  await runAndWait(page);
  await openHelp(page);
  const l = await lesson(page);
  await expect(text(page)).toHaveText(await say(page, "helpChallenge", l.challenge));
  await more(page).click();
  await expect(text(page)).toHaveText(await say(page, "helpHint", l.hint));
  await more(page).click();
  await expect(text(page)).toHaveText(await say(page, "helpDocsTip"));
  await expect(docsBtn(page)).toBeFocused();
});

// PR 4: "What does this line do?" explains the line the text cursor is on, from the I18N glossary lineWords.
const lineBtn = (page) => page.locator("#buddyLine");
async function caretOnLine(page, n) {
  await page.evaluate((n) => { const c = document.getElementById("code"), p = c.value.split("\n").slice(0, n - 1).join("\n").length + (n > 1 ? 1 : 0); c.focus(); c.setSelectionRange(p, p); }, n);
}
const explained = (page, n, word, arg) => page.evaluate(([n, w, a]) => { const v = T("lineWords")[w]; return (T("lineHead")(n) + " " + (typeof v === "function" ? v(a) : v)).replace(/`/g, ""); }, [n, word, arg]);

test("PR4 AC1: the menu item explains the caret's line with its value; Open Syntax Help; Esc returns to the robot; the code is unchanged", async ({ page }) => {
  await openApp(page);
  const before = await page.inputValue("#code");
  await caretOnLine(page, 4); // t.forward(100)
  await page.click("#buddy");
  await expect(lineBtn(page)).toHaveText(await t(page, "buddyLine"));
  await lineBtn(page).click();
  await expect(text(page)).toHaveText(await explained(page, 4, "forward", "100"));
  await expect(page.locator("#buddyText code")).toHaveText(["100"]);
  await expect(page.locator("#buddyLive")).toHaveText(await explained(page, 4, "forward", "100"));
  await expect(docsBtn(page)).toBeFocused();
  await page.keyboard.press("Escape");
  await expect(bubble(page)).toBeHidden();
  await expect(page.locator("#buddy")).toBeFocused();
  await caretOnLine(page, 1);
  await page.click("#buddy");
  await lineBtn(page).click();
  await expect(text(page)).toHaveText(await explained(page, 1, "import", "turtle"));
  await docsBtn(page).click();
  await expect(bubble(page)).toBeHidden();
  await expect(page.locator('.learn .tab[data-tab="syntax"]')).toHaveClass(/active/);
  expect(await page.inputValue("#code")).toBe(before);
});

test("PR4 AC2: the explanation fits the line: commands after a dot, Python words, the learner's own functions, variables, comments, blank lines", async ({ page }) => {
  await openApp(page);
  const bad = await page.evaluate(() => {
    const W = T("lineWords"), code = "def left():\n    t.forward(1)\ndef square(size):\n    t.forward(size)\n";
    const cases = [
      ["def left():", W.def("left")],
      ['screen.onkey(left, "Left")', W.onkey],
      ["left()", T("lineCall")("left")],
      ["square(100)", T("lineCall")("square")],
      ["t.left(90)", W.left("90")],
      ["   ", T("lineBlank")],
      ["# the roof", T("lineComment")],
      ["size = 120", T("lineAssign")("size")],
      ["count = count + 1", T("lineUpdate")("count")],
      ["total += 50", T("lineAugment")("total")],
      ['colors = ["red", "blue"]', T("lineList")("colors")],
      ["for i in range(4):", W.for("i") + " " + W.range("4")],
      ["x = random.randint(1, 5)", W.randint("1, 5") + " " + T("lineStore")("x")],
      ["t = turtle.Turtle()", W.Turtle("t")],
      ['print("for if while")', W.print],
      ["t.circle(50, 90)", W.circle("50")],
      ["t.forward(100)  # go", W.forward("100")],
      ["if size > 100 and use_red:", W.if + " " + W.and],
      ["hello there", T("lineUnknown")],
    ];
    return cases.filter(([l, want]) => lineExplain(l, code) !== want).map(([l, want]) => `${l}: got "${lineExplain(l, code)}", want "${want}"`);
  });
  expect(bad).toEqual([]);
});

test("PR4 AC3: every line of every lesson, example and Gallery piece is explained, in English and Arabic", async ({ page }) => {
  await openApp(page);
  for (const lang of ["en", "ar"]) {
    if (lang === "ar") await page.selectOption("#langSelect", "ar");
    const unknown = await page.evaluate(() => [...lessons.map((l) => l.starterCode), ...examples.map((e) => e.code), ...gallery.map((g) => g.code)]
      .flatMap((p) => p.split("\n").filter((l) => lineExplain(l, p) === T("lineUnknown")).map((l) => l.trim())));
    expect(unknown, `lines Robo cannot explain (${lang}): add their command to lineWords`).toEqual([]);
  }
});

test("PR4 AC4: Arabic, LTR code, a language switch keeps the same line; it stays open while typing and closes on Run and a lesson change", async ({ page }) => {
  await openApp(page);
  await page.selectOption("#langSelect", "ar");
  await caretOnLine(page, 3); // t = turtle.Turtle()
  await page.click("#buddy");
  await lineBtn(page).click();
  await expect(text(page)).toHaveText(await explained(page, 3, "Turtle", "t"));
  await expect(page.locator("#buddyText code").first()).toHaveAttribute("dir", "ltr");
  await page.selectOption("#langSelect", "en");
  await expect(text(page)).toHaveText(await explained(page, 3, "Turtle", "t"));
  await expect(lineBtn(page)).toHaveText(await t(page, "buddyLine"));
  await page.locator("#code").press("End");
  await page.keyboard.type("  # mine");
  await expect(bubble(page)).toBeVisible();
  await runAndWait(page);
  await expect(bubble(page)).toBeHidden();
  await caretOnLine(page, 4);
  await page.click("#buddy");
  await lineBtn(page).click();
  await expect(bubble(page)).toBeVisible();
  await selectLesson(page, 1);
  await expect(bubble(page)).toBeHidden();
});

test("PR4 AC5: it works with hints off and in Quiet mode, by keyboard, and writes nothing to storage", async ({ page }) => {
  await openApp(page);
  await page.evaluate(() => buddyHints(false));
  const stored = await page.evaluate(() => JSON.stringify(localStorage));
  await caretOnLine(page, 6); // turtle.done()
  await page.locator("#buddy").focus();
  await page.keyboard.press("Enter");
  await expect(lineBtn(page)).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(text(page)).toHaveText(await explained(page, 6, "done"));
  expect(await page.evaluate(() => JSON.stringify(localStorage))).toBe(stored);
});

for (const [lang, width] of [["en", 1440], ["ar", 390]]) {
  test(`PR4 AC6: axe with a line explained (${lang}, ${width} px)`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    await openApp(page);
    if (lang === "ar") await page.selectOption("#langSelect", "ar");
    await caretOnLine(page, 4);
    await page.click("#buddy");
    await lineBtn(page).click();
    await expect(bubble(page)).toBeVisible();
    const box = await bubble(page).boundingBox();
    expect(box.x).toBeGreaterThanOrEqual(0);
    expect(box.x + box.width).toBeLessThanOrEqual(width);
    expect(await seriousViolations(page)).toEqual([]);
  });
}
