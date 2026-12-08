# F-037: Robo helps when you ask

| Field | Value |
| --- | --- |
| Status | Done (PR 1 to PR 4) |
| Priority | P2 |
| Size | L (four PRs) |
| Depends on | F-024, F-028, F-032, F-034 |
| Related gaps | — |
| Owner / agent | Claude Code |

## Problem

Robo (F-024) is a mascot, not a helper (SPEC.md §3.3, §4.2). After the welcome tour it speaks once after the first run ever, once after the first error ever, when a lesson is done, at each new level, and with four general idle tips. A learner who is stuck cannot ask it for anything: its menu has Customize, Replay tour, Quiet mode, Move, Return to corner and Hide. It never uses the lesson's own `hint`, which every lesson has in both languages. It says nothing when the same mistake comes back five times, and its idle tips ("Look in the Gallery for ideas to remix") do not fit the lesson the learner is on.

## Goals

- The learner can ask Robo for help at any time, from its menu and from the error banner.
- Help comes as a short ladder of hints, one per press, fitted to the situation: an error, code still at the starter, or the challenge. The first hint never gives the answer.
- Robo cheers when a run works right after an error ("You fixed it!").
- Later PRs (all done): Robo offers help (never a hint itself) after repeated errors and when idle, with lesson-specific idle tips; a Teacher & Parent switch for hints; graded hints written for each lesson; optionally, "What does this line do?".

## Non-goals

- No AI chat, no generated text, no voice, no network requests (AGENTS rule 5). Every word Robo says is a fixed bilingual string or lesson content.
- No judging the drawing or the meaning of the code. That is F-011 (Postponed); the ladder leaves room for it.
- Hints never change stars, badges or progress, and hint use is not stored (decision D3: finishing is the learner's call).
- Robo never types into the code. A fix is shown as text for the learner to make.
- No full solution to a challenge (decision D-E).
- No new storage key in PR 1: the ladder lives in memory and starts over when the lesson changes.

## Decisions (maintainer, 2026-12-08)

The maintainer approved the recommended defaults.

| # | Decision | Decided |
| --- | --- | --- |
| D-A | F-024 said tips react to app events, never to the meaning of the learner's code. May Robo use a few plain facts? | Yes, only these: the kind of error and its line (from Python's own message), whether the code still equals the lesson's starter, and (PR 4) the command word on a line. Robo never judges whether the code is right |
| D-B | Does the error ladder ever show the corrected line? | Yes, as the third hint, as text only, never typed in, and only when the fix follows mechanically from Python's message (a missing colon, a missing indent, a colour name without quotes, a misspelled turtle command). Lessons 13 and 14 included |
| D-C | May Robo offer help on its own? | Yes, as an offer with Yes / No (PR 2). Quiet mode turns it off |
| D-D | A Teacher & Parent switch for hints? | Yes (PR 2) |
| D-E | May a challenge ladder show a full solution? | No |

Quiet mode keeps its meaning: only completions, and help the learner asks for. "You fixed it!" is dropped in Quiet mode.

## User experience (PR 1)

### Asking for help

- The robot menu gets a first item, **💡 Help me with this lesson**, focused when the menu opens.
- The error banner (`#debugInfo` in its error state) ends with a small link button, **Ask Robo for a hint** (the robot's chosen name), while the robot is shown (not hidden, not turned off). It goes away with the banner (an edit, a run, a lesson change).
- Either one opens Robo's speech bubble at the dock (no hop) with the current hint, a counter "Hint 1 of 3", and **Another hint** while more are left. Some hints add **Open Syntax Help**, which opens the Help panel on Syntax Help.
- Focus moves into the bubble (Another hint, else Open Syntax Help, else ✕). Another hint keeps focus on the next button. ✕ or Esc closes the bubble and returns focus to the robot.
- The bubble stays open while the learner edits (they read and type at the same time). Run, a lesson change or a replaced program (Load Example, Gallery, a project, Reset lesson code, Syntax Help Try it) closes it.
- Asking again in the same situation reopens the furthest hint reached, so the learner never has to click through hints they already saw. A different situation (a new error kind or line, the first successful run) starts its own ladder. A lesson change starts every ladder over.
- Help works in Quiet mode, during the tour (it ends the tour), and while a program runs (it describes the last finished run).

### Which ladder

| Situation | Hint 1 | Hint 2 | Hint 3 |
| --- | --- | --- | --- |
| The last run in this lesson ended with an error (until the next run, a replaced program or a lesson change; edits keep it) | Where to look: the error line ("Look at line 5…"), or "Read your code from the top…" without a line | What this kind of error means, with a one-line wrong/right example | The fixed line as text, or, when the fix is not mechanical, "Find the same command in Syntax Help…" with **Open Syntax Help** |
| No successful run yet in this lesson visit and the code equals the starter | Press Run first and watch | The lesson goal, then change one thing | The lesson hint |
| Otherwise (the challenge) | The challenge, one change at a time | The lesson hint | Syntax Help has an example of every command, with **Open Syntax Help** |

Two error kinds have short ladders: a time-limit error (what it means, then where to look) and a drawing-area error (one hint: not your fault, run again).

### "You fixed it!"

When a run succeeds right after a run that ended in an error (same lesson, program not replaced in between), Robo says one of three cheers from the dock, in turn, for 6 s, as a passing tip (closed by an edit or Run). The first successful run ever still gets the F-024 first-run tip instead. Dropped in Quiet mode.

### Strings

| Key | en | ar |
| --- | --- | --- |
| `buddyHelp` | 💡 Help me with this lesson | 💡 ساعدني في هذا الدرس |
| `askBuddy` | (n) => Ask ${n} for a hint | (n) => اطلب تلميحًا من ${n} |
| `helpMore` | Another hint | تلميح آخر |
| `helpDocs` | Open Syntax Help | افتح مساعدة الأوامر |
| `helpCount` | (i, n) => Hint ${i} of ${n} | (i, n) => تلميح ${i} من ${n} |
| `helpRunFirst` | Press Run first and watch what the turtle does. Then read the goal on the lesson card. | اضغط تشغيل أولًا وشاهد ما تفعله السلحفاة. ثم اقرأ الهدف في بطاقة الدرس. |
| `helpGoal` | (g) => The goal: ${g} Change one number, color or command, then press Run again. | (g) => الهدف: ${g} غيّر رقمًا أو لونًا أو أمرًا واحدًا، ثم اضغط تشغيل مرة أخرى. |
| `helpHint` | (h) => Lesson hint: ${h} | (h) => تلميح الدرس: ${h} |
| `helpChallenge` | (c) => Your challenge: ${c} Change one thing at a time and press Run after each change. | (c) => تحديك: ${c} غيّر شيئًا واحدًا في كل مرة، واضغط تشغيل بعد كل تغيير. |
| `helpDocsTip` | Still stuck? Syntax Help shows a small example of every command. Find the one you need and compare it with your code. | ما زلت عالقًا؟ في مساعدة الأوامر مثال صغير لكل أمر. ابحث عن الأمر الذي تحتاجه وقارنه بالكود الخاص بك. |
| `helpLook` | (n) => Look at line ${n}. Read it slowly, one word at a time. The mistake is on that line or the line just above it. | (n) => انظر إلى السطر ${n}. اقرأه ببطء، كلمة كلمة. الخطأ في هذا السطر أو في السطر الذي فوقه. |
| `helpLookAll` | Read your code from the top. The mistake is often near the last thing you changed. | اقرأ الكود من البداية. غالبًا يكون الخطأ قرب آخر شيء غيّرته. |
| `helpWhyColon` | Lines that start with for, while, if, elif, else or def end with a colon. Wrong: `for i in range(4)` Right: `for i in range(4):` | الأسطر التي تبدأ بـ for أو while أو if أو elif أو else أو def تنتهي بنقطتين. خطأ: `for i in range(4)` صحيح: `for i in range(4):` |
| `helpWhyIndent` | Lines inside a loop, if or def start 4 spaces further in than the line with the colon above them. Press Tab at the start of the line to add 4 spaces. | الأسطر داخل الحلقة أو if أو def تبدأ بعد أربع مسافات أكثر من السطر الذي ينتهي بنقطتين فوقها. اضغط Tab في بداية السطر لإضافة أربع مسافات. |
| `helpWhySyntax` | Python could not read this line. Every `(` needs a `)`, and every quote needs a closing quote. Wrong: `t.forward(50` Right: `t.forward(50)` | لم تستطع بايثون قراءة هذا السطر. كل `(` تحتاج إلى `)`، وكل علامة اقتباس تحتاج إلى علامة تغلقها. خطأ: `t.forward(50` صحيح: `t.forward(50)` |
| `helpWhyAttr` | After `t.` comes a turtle command, spelled exactly right. Wrong: `t.foward(50)` Right: `t.forward(50)` | بعد `t.` يأتي أمر للسلحفاة مكتوب بدقة. خطأ: `t.foward(50)` صحيح: `t.forward(50)` |
| `helpWhyName` | Python only knows its own words and names you made. Color names need quotes. Wrong: `t.color(red)` Right: `t.color("red")` | بايثون لا تعرف إلا كلماتها والأسماء التي أنشأتها. أسماء الألوان تحتاج إلى علامات اقتباس. خطأ: `t.color(red)` صحيح: `t.color("red")` |
| `helpWhyTime` | Your program ran for too long. Use a smaller number in `range()`, or make sure your `while` loop can stop. | استمر برنامجك وقتًا طويلًا جدًا. استخدم رقمًا أصغر في `range()`، أو تأكد أن حلقة `while` يمكن أن تتوقف. |
| `helpWhyCanvas` | This one is not your code's fault. Press Run again. If it keeps happening, refresh the page. | هذا ليس خطأ في الكود الخاص بك. اضغط تشغيل مرة أخرى. وإذا تكرر ذلك فأعد تحميل الصفحة. |
| `helpWhyDefault` | Compare your line with the same command in Syntax Help. Check the spelling, the brackets and the quotes. | قارن سطرك بالأمر نفسه في مساعدة الأوامر. تحقق من الكتابة والأقواس وعلامات الاقتباس. |
| `helpFix` | (n, c) => Here is line ${n} fixed: `${c}` Make the change yourself, then press Run. | (n, c) => هذا هو السطر ${n} بعد إصلاحه: `${c}` أجرِ التغيير بنفسك، ثم اضغط تشغيل. |
| `helpNoFix` | I can't see the exact fix for this one. Find the same command in Syntax Help and compare it with your line. | لا أستطيع رؤية الإصلاح بالضبط هذه المرة. ابحث عن الأمر نفسه في مساعدة الأوامر وقارنه بسطرك. |
| `tipFixed` | ["You fixed the bug! That's real coding. 🛠️", "Bug squashed! Nice debugging. 🐞", "It works now. Fixing mistakes is how coders learn!"] | ["أصلحت الخطأ! هذه برمجة حقيقية. 🛠️", "قضيت على الخطأ! تصحيح رائع. 🐞", "يعمل الآن. هكذا يتعلم المبرمجون: بإصلاح الأخطاء!"] |

Text between backticks is shown as code, left to right inside Arabic text (`<code dir="ltr">`, spaces kept). The live region reads the text without backticks.

RTL: the bubble follows the page direction, code stays LTR. High contrast: code in the bubble uses the high-contrast palette. Below 860 px the bubble keeps its existing width rules and placement.

## Technical design (PR 1)

- `friendly()` records the error kind as a key (`friendlyColon`, `friendlyIndent`, `friendlySyntax`, `friendlyAttr`, `friendlyName`, `friendlyTime`, `friendlyCanvas`, `friendlyDefault`), the line and the raw message in `helpErr` (not for Stop). When the robot is shown it appends the `.askBuddy` link button to the error banner; a delegated click on `#debugInfo` opens help.
- `run()` closes an open help bubble at the start. On success: `buddyEvent("runOk",{fixed:!!helpErr})`, then clears `helpErr` and sets `helpRanOk`. A program that starts listening clears `helpErr` too.
- `helpForget()` clears `helpErr` and closes help. It is called by `lessonFresh()` (which also resets `helpRanOk` and the ladder positions `helpAt`) and by every programmatic code replacement (`stopIfRunning();helpForget();E.code.value=…`).
- `helpLadder()` returns `{key, rungs, docs}` for the situation; each rung is a function, so a language switch re-renders it. `helpFix()` returns `{n, code}` or `null`: a missing colon (the error line or the non-blank line above, using `badInputHint`'s rules) gets `:` before any comment; a missing indent gets the previous colon line's indent plus 4 spaces; a `NameError` on a colour name in `HELP_COLORS` gets the name quoted; an `AttributeError` gets the closest name in `HELP_CMDS` (edit distance ≤ 2).
- `helpOpen()` / `helpShow(focus)` render the bubble through `buddySay(…,{sticky:true,actions:true})` with `buddyHome()`, and fill `#buddyActions` with the counter, **Another hint** (`data-help="more"`) and **Open Syntax Help** (`data-help="docs"`, `helpDocsOpen()`). `helpOn` is cleared by `buddyHush()`. `buddyUI()` re-renders help on a language switch.
- `buddySay` and `buddyUI` render text through `buddyRich()`: backticks become `<code dir="ltr">`, built with DOM nodes (no `innerHTML` of text). `#buddyLive` gets the text without backticks.
- `buddyTip("runOk")`: the first-run tip as before; otherwise, when `fixed` and not quiet, `tipFixed` in turn.
- New ids: `buddyHelp` (menu item). New strings as above in `I18N` `en` and `ar`. No storage change, no run-lifecycle change, no new dependency.

## Acceptance criteria (PR 1)

1. The robot menu's first item is Help me with this lesson, focused when the menu opens, in both languages.
2. With code at the starter and no run yet, Help gives hint 1 "Press Run first…", Another hint gives the goal, then the lesson hint; on hint 3 there is no Another hint. The counter reads Hint i of 3.
3. After a successful run, Help gives the challenge ladder; its third hint has Open Syntax Help, which opens Syntax Help.
4. Lesson 13 (missing colon), run: the banner has Ask Robo for a hint; it opens hint 1 naming the error line, hint 2 with the colon example as code, hint 3 with the line fixed (`for i in range(4):`), and the code is unchanged. Same for lesson 14 (indent: 4 spaces shown).
5. A misspelled turtle command (`t.foward(50)`) gets `t.forward(50)` as hint 3; an unquoted colour (`t.color(red)`) gets `t.color("red")`; an error with no mechanical fix gets helpNoFix with Open Syntax Help.
6. The help bubble stays open while typing, closes on Run, on a lesson change and on Reset lesson code; Esc and ✕ close it and focus returns to the robot. Asking again after closing reopens the furthest hint in the same situation; a lesson change starts over.
7. A run that succeeds after an error gets a fixed cheer (not in Quiet mode, not instead of the first-run tip); a success after a success gets nothing.
8. Help works in Quiet mode. The Ask Robo link is absent while the robot is hidden or turned off.
9. Arabic: strings translated, code LTR inside the RTL bubble; axe has no serious or critical issues with the help bubble open in both languages; high contrast legible.
10. No new network requests, no storage writes from help, all existing tests green.

## PR 2: offers and the Teacher & Parent switch

### User experience

- **After 3 failed runs in a row** in one lesson visit (runs that end in an error; Stop does not count, a successful run, a lesson change or a replaced program starts the count over), Robo offers help from the dock: "Want a hint? I can help you find the bug." with **Yes, a hint** and **No, thanks**. Yes opens the help ladder (focus moves into it); No, ✕ or Esc close the offer and give focus to the robot. The offer comes at most once per lesson visit, and not at all once the learner has asked for help in that visit. It is a tip: it waits while Robo is busy, never takes focus (the live region reads it), closes after 15 s or on Run, and is dropped in Quiet mode. The first error ever still gets the F-024 first-error tip.
- **The idle nudge** (same timing: 3 min idle, at most once per 5 min, not in Quiet mode) offers a hint for the lesson while it is unfinished: "Stuck on “title”? I have a hint for you." with the same two buttons. In a finished lesson, or with hints off, it gives one of the four general tips as before.
- **Teacher & Parent** gets a second switch under "Show the robot buddy": **The robot buddy may give hints** (on by default). Off hides Help me in the menu and the Ask Robo link (also one already in the banner), drops the offers, closes help or an offer that is open, and makes the idle nudge a general tip; the cheers and every other tip stay. A toast confirms each change. It persists.

| Key | en | ar |
| --- | --- | --- |
| `helpOffer` | Want a hint? I can help you find the bug. | هل تريد تلميحًا؟ يمكنني مساعدتك في إيجاد الخطأ. |
| `helpOfferIdle` | (t) => Stuck on “${t}”? I have a hint for you. | (t) => هل توقفت عند «${t}»؟ لدي تلميح لك. |
| `helpYes` | Yes, a hint | نعم، تلميح |
| `helpNo` | No, thanks | لا، شكرًا |
| `buddyHintsShow` | The robot buddy may give hints | يمكن للصديق الروبوت تقديم التلميحات |
| `hintsOnToast` | Robot hints are on | تلميحات الروبوت مفعّلة |
| `hintsOffToast` | Robot hints are off | تلميحات الروبوت متوقفة |

### Technical design

- `run()` counts failed runs in `helpFails` (reset on success, by `lessonFresh()` and `helpForget()`) and passes `{offer}` to `buddyEvent("runError")` when the count reaches 3, nothing was offered or asked in this visit (`helpOffered`, also set by `helpOpen()`) and hints are on. `buddyTip` shows `helpOfferShow("fails")` after the first-error tip has been seen; the idle branch shows `helpOfferShow("idle")` for an unfinished lesson. `helpOffer` marks an open offer (cleared by `buddyHush()`); `buddyUI()` re-renders it on a language switch; Run closes it.
- Storage: `tl.buddy.v1` gains an optional boolean `hintsOff` (default `false`), read by `sanitizeBuddy()` like the other flags. This is additive: no existing field changes meaning, a stored value without it reads as hints on, and an older build ignores it, so the key keeps its version and needs no migration. `buddyHints(on)` writes it; the Teacher panel's `#buddyHintsOn` checkbox calls it.

### Acceptance criteria

1. Two failed runs: no offer. The third: the offer with both buttons, announced, focus unchanged. Yes opens the error ladder at hint 1 with focus on Another hint; No closes it and focuses the robot.
2. No second offer in the same lesson visit, and none after the learner asked for help; a success restarts the count; after a lesson change a new offer can come.
3. Quiet mode drops the offer; the offer re-renders on a language switch and closes on Run.
4. Idle in an unfinished lesson: the lesson offer, whose Yes opens the ladder; idle in a finished lesson: a general tip.
5. The Teacher switch: on by default; off hides Help me (the menu focuses Customize), removes the Ask link and the offers, gives general idle tips, closes open help, keeps the fix cheer, shows a toast and persists across reload; on brings them back. A malformed `hintsOff` reads as `false`.
6. axe has no serious or critical issues with the offer open (Arabic) and on the Teacher & Parent panel in both languages; the two switches stack.

## PR 3: graded hints for every lesson

The challenge ladder said the same thing in every lesson (the challenge, the lesson hint, then Syntax Help). PR 3 gives each lesson its own hints toward its challenge.

### Content

- A new optional lesson field `hints`: 2 or 3 strings, graded. The first says where to look, the second gives the idea, and a third (when there is one) is a close nudge. None gives the whole answer (D-E): the learner still writes the last step. Code goes in `backticks` and shows as LTR code in the bubble (PR 1's `buddyRich`).
- `LESSON_AR[i].hints` translates them at the same index. Code inside backticks stays English and identical, as in starter code and Syntax Help (rule 3).
- All 51 lessons get hints (135 in each language). They are aimed at the challenge, not the starter: lessons 13 and 14 point at the broken line without writing it; the error ladder (with its fixed line) already covers a run that fails.
- Hints are short (at most 122 characters) so the bubble stays small at 390 px.

### UX

| Situation | Rung 1 | Rungs 2 to 3 or 4 |
| --- | --- | --- |
| After a successful run, or the code changed, in a lesson with `hints` | "Your challenge: …" (as before) | The lesson's hints, one per **Another hint**; the last has **Open Syntax Help** |
| The same, in a lesson without `hints` | The challenge (unchanged) | The lesson hint, then Syntax Help (unchanged) |

The start ladder (Run first, the goal, the lesson hint) is unchanged: before the first run, the challenge hints would come too early. (This corrects the earlier plan, which had the start ladder use `hints` too.) The counter reads "Hint i of n" with n = 3 or 4, and stays on one line beside the Syntax Help button. A language switch re-renders the same rung in the other language.

### Technical design

- `helpLadder()`: when `lessons[current].hints` is non-empty, the challenge rungs are `helpChallenge` followed by one rung per hint, each read through `lessonData(current)` (Arabic when selected, English as the fallback), with `docs` on the last rung.
- `tools/content.mjs` exports `validateHints(c)`, used by `validate()` (so `check` and `inject`) and by `tools/check.mjs`, like `validateGallery`. Errors: hints that are not 2 or 3 non-empty strings; an unpaired backtick; Arabic hints missing when the English lesson has them, present when it has none, a different number, or showing different `code` (the sorted backtick spans must match).
- CSS: `.buddyActions .tourCount { white-space: nowrap }`.
- No storage, I18N or markup change.

### Acceptance criteria (PR 3)

1. Every lesson has 2 or 3 hints in English and in Arabic, with the same code in each pair.
2. After a successful run, Help me shows the challenge and then the lesson's hints in order, with the counter "Hint i of n", code in LTR `<code>`, and Open Syntax Help on the last; in Arabic too; a language switch keeps the rung.
3. A lesson without `hints` keeps the generic challenge ladder.
4. `content.mjs check`/`inject` and `check.mjs` reject each malformed case above, leaving `app.html` unchanged.

## PR 4: What does this line do?

Approved by the maintainer on 2026-12-08 ("go ahead"). A learner reading a starter, an example or their own code can ask Robo what one line does, without leaving the editor.

### UX

- **🔍 What does this line do?** is the robot menu's second item, after Help me. It explains the line the text cursor is on, in the bubble at the dock: "Line N:" then 1 to 3 short sentences. Code is LTR `<code>`. **Open Syntax Help** (focused) opens the Syntax Help panel; ✕ or Esc gives focus back to the robot.
- It explains the first two known words on the line, in order, with the call's own value where that helps: `t.forward(size)` → "Moves the turtle forward `size` steps…". Turtle, screen and `random` commands count only after a dot (`t.left`), Python words only without one, so a learner's own `def left():` is explained as a new function, not as the turtle's turn.
- `def`, `for`, `import` and `global` name the word that follows (`for i …`: "Each time round, `i` holds the next value"); `t = turtle.Turtle()` names the turtle `t`; another assignment adds "The answer is stored in the variable `x`".
- Lines with no known word: a blank line, a comment, a variable (a value, a list, a new value from its old one, `+=`), a call of the learner's own function (when the program defines it), else "I don't know this line yet" with Syntax Help. Every line of the 51 lessons, 13 examples and 12 Gallery pieces gets an explanation.
- The bubble stays open while the learner types (the explanation is of the line as it was when asked), closes on Run, a lesson change or a replaced program, and re-renders in the other language on a switch. It stores nothing.
- It is not a hint: it explains code, as Syntax Help does, and never gives an answer. So it stays available in Quiet mode and with the Teacher & Parent hints switch off.

### Strings

`buddyLine` (menu), `lineHead(n)`, `lineBlank`, `lineComment`, `lineAssign(n)`, `lineList(n)`, `lineUpdate(n)`, `lineAugment(n)`, `lineStore(n)`, `lineCall(n)`, `lineUnknown`, and the glossary `lineWords` (63 words: turtle and screen commands, `random.choice`/`randint`, `append`, and Python words), in `I18N` `en` and `ar`. Entries that show a value are functions of the argument text, wrapped by `lineCode()` (code, cut to 28 characters).

### Technical design

- `lineOpen()` snapshots `{n, text, code}` from `E.code.selectionStart` and calls `lineShow()` (sticky bubble, actions, `lineOn` set; `helpOn`/`helpOffer` cleared, and `helpShow`/`helpOfferShow` clear `lineOn`). `buddyHush` clears `lineOn`; `run()`, `helpForget()` and `buddyClose()` treat it like open help; `buddyUI()` re-renders it.
- `lineExplain(line, code)` blanks string contents (keeping positions), drops a trailing comment, scans words with `LINE_BARE` (Python words, no dot) against the rest (dot words), reads arguments with `lineArgs()` (balanced brackets) and `lineFirst()` (first top-level argument, except `LINE_ALL_ARGS`), and names follow-on words for `LINE_NAMED` and assignment targets for `LINE_TARGET`.
- `check.mjs`: nested string tables in `I18N`/`DEBUG_I18N` (`lineWords`) need the same keys in both languages.
- No storage or content change.

### Acceptance criteria (PR 4)

1. The menu item explains the caret's line with its value, focuses Open Syntax Help, which opens Syntax Help; Esc gives focus back to the robot; the code is unchanged.
2. Each kind of line gets the right explanation (dot and bare words, the learner's own functions, variables, lists, updates, `+=`, comments, blank lines, strings and trailing comments ignored, unknown).
3. Every line of every lesson, example and Gallery piece is explained, in English and Arabic.
4. Arabic with LTR code; a language switch keeps the same line; open while typing; closed by Run and a lesson change.
5. Works with hints off, in Quiet mode and by keyboard; writes nothing to storage.
6. axe has no serious or critical issues with a line explained (English at 1440 px, Arabic at 390 px), and the bubble is on screen.

## Test plan

`tests/buddy-help.spec.js` (new): AC1–AC9 in Chromium, both languages for the menu, the error ladder and axe; 1440 px and 390 px for bubble placement (on screen, not over the error banner). Lessons 13 and 14 via `selectLesson`. Quiet mode uses the default fixture; the fixed cheer uses `{ toured: true }`. Existing `tests/fixes.spec.js` GAP-28 compares the banner text without the Ask Robo link. Manual: high contrast and < 860 px with help open.

## Documentation updates

PR 4: SPEC.md §3.3 (menu and ids), §4.2 (What does this line do?), §10.3 (focus), §12.1 (symbols), §14, baseline; ROADMAP F-037 done; AGENTS.md §3 test list.


PR 3: SPEC.md §4.2 (ladder table), §5.1 (the `hints` field and its Arabic), §12.2 (content tool), §14, baseline; ROADMAP F-037; AGENTS.md §3 test list, §4 (inject errors), §5 (Add a lesson).


- [x] SPEC.md §3.3 (robot row), §4.2 (help and the fixed cheer), §7.4 (the banner link), §10.3 (keyboard), §12.1 (symbols), §14 (test map), baseline
- [x] docs/ROADMAP.md: F-037 row and section
- [x] AGENTS.md §3 test list
- [x] README: unchanged (Robo already described)
