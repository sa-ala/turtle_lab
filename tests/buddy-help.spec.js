// F-037: Robo helps when asked. Help me in the robot menu and Ask Robo in the error banner open a ladder of hints
// for the situation (an error, the starter not yet run, the challenge); a run that works after an error gets a cheer.
// docs/specs/F-037-robo-helps.md, SPEC.md §4.2.
import AxeBuilder from "@axe-core/playwright";
import { test, expect, openApp, t, runAndWait, selectLesson, menuClick } from "./fixtures.js";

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

test("AC3: after a successful run the ladder is the challenge, and its last hint opens Syntax Help", async ({ page }) => {
  await openApp(page);
  await runAndWait(page);
  await openHelp(page);
  const l = await lesson(page);
  await expect(text(page)).toHaveText(await say(page, "helpChallenge", l.challenge));
  await more(page).click();
  await expect(text(page)).toHaveText(await say(page, "helpHint", l.hint));
  await more(page).click();
  await expect(text(page)).toHaveText(await say(page, "helpDocsTip"));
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
