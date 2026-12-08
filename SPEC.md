# Turtle Lab: Business and Technical Specification
> How to work in this repo: see [AGENTS.md](AGENTS.md). Planned work: [docs/ROADMAP.md](docs/ROADMAP.md).

## 1. Purpose, authority, and scope

This is an implementation-derived reference for AI agents planning tests,
fixes, features, and enhancements. It describes the existing product, not an
approved roadmap or a guarantee of browser compatibility.

| Attribute | Baseline |
| --- | --- |
| Review date | 2026-12-08 |
| Source revision | `e8c09f7` (F-037 PR 3) plus F-037 PR 4 (What does this line do?) |
| Primary sources | [index.html](index.html), [app.html](app.html) |
| Supporting sources | [README.md](README.md), [LICENSE](LICENSE) |
| Product | Turtle Lab |
| Published entry point | <https://sa-ala.github.io/turtle_lab> |
| Repository | <https://github.com/sa-ala/turtle_lab> |
| Maturity | Early public educational prototype, as described in README |
| Review method | Static inspection of both complete pages, their embedded data, styles, and scripts; extraction of curriculum inventories |

**Interpretation rules**

- **Implemented** means present in the reviewed source. It does not imply
  interactive browser verification.
- **Product intent** describes educational or marketing statements, not extra
  functionality that agents should assume exists.
- **Known limitation** identifies a source-observed behavior or risk to verify.
  Do not silently turn these into desired acceptance criteria.
- Numbered lessons in this document are **one-based**; JavaScript arrays,
  saved lesson selections, completion records, and badge rules are **zero-based**.
- The source remains authoritative if it changes after this baseline. Update this
  reference alongside behavior changes.

## 2. Business context

### 2.1 Problem and value proposition

Turtle Lab introduces programming through immediate visual feedback: learners
write Python Turtle-style code, run it in a browser, and observe lines, shapes,
colors, and patterns. It draws educational inspiration from Logo and turtle
graphics, using Python syntax rather than Logo syntax.

The learning model is guided experimentation: run a starter program, predict
and change a number/color/command, run again, and compare the result with a goal.
The product teaches sequencing, geometry, values, variables, loops, decisions,
functions, lists, debugging, and creative composition.

### 2.2 Audiences and roles

| Audience | Need | Existing capability |
| --- | --- | --- |
| Beginner learner | A low-friction, visual introduction to coding | Browser editor, runnable starters, lessons, examples, hints, friendly errors |
| Parent or teacher | Guide exploration and explain concepts | Lesson-specific notes, challenges, printable syntax reference |
| Coding club or STEM facilitator | Reusable classroom activities | Ordered course, self-reported progress, badges, download options |
| Maintainer or contributing agent | Extend the experience consistently | Inline curriculum, translation dictionaries, source-level configuration |

README suggests ages **10-18**, with adult guidance for younger children. This
is positioning, not an enforced age restriction. There are no authenticated
roles, teacher accounts, permissions, classroom rosters, or separate dashboards.

### 2.3 Business rules and exclusions

| ID | Rule |
| --- | --- |
| BR-01 | Learning activities run client-side without installing Python or using an application backend. |
| BR-02 | All 51 lessons are freely selectable; no prerequisite lock or enforced sequence exists. |
| BR-03 | Completion is self-reported using **Mark challenge done** in the lesson card or the Challenges tab (F-030). Running code, meeting a drawing goal, or passing a test is not required. |
| BR-04 | Each distinct completed lesson contributes one star. Repeating completion does not add another star. |
| BR-05 | Completion and preferences belong to the browser storage context, not a user account. |
| BR-06 | Each lesson keeps its own saved draft (F-007), and learners can keep any number of named projects in My Projects (F-012). |
| BR-07 | Switching lessons restores that lesson's draft. Loading an example, Syntax Help Try it, and Reset lesson code ask before replacing code that differs from the lesson starter (F-007). |
| BR-08 | Resetting progress requires confirmation and removes completion/badges, but preserves the selected lesson, code, and preferences. |
| BR-09 | English and Arabic are supported, with different language-selection models on the two pages. On the first app visit (no `tl.lang.v1`), the app adopts the landing choice (`ar` gives Arabic; `en` or Both gives English); after that the two preferences are independent (F-014). |
| BR-10 | No grading, automatic goal checking, score beyond stars, certificate, collaboration, cloud sync, or gallery of learners' work is implemented. The Gallery tab (F-021) holds only curated, built-in pieces. Optional, non-grading goal feedback is designed in `docs/specs/F-011-challenge-checks.md` (postponed). |
| BR-11 | No monetization, subscription, payment, analytics event collection, or account-registration flow appears in the reviewed source. |

No conversion targets, lesson-duration targets, learning-outcome metrics,
performance service levels, or formal accessibility conformance target are
defined. Do not invent these as existing requirements.

## 3. Page structure and navigation

### 3.1 Entry points and boundaries

`index.html` is the informational landing page. `app.html` is the interactive
learning environment. They are separate HTML documents with inline CSS and
JavaScript; there is no router, SPA framework, module bundler, or shared asset
module.

All landing-page app links navigate to the relative URL `app.html` in the same
tab. **Try This in Turtle Lab** links to `app.html#example=square`, plus
`&lang=ar` while the landing page is in Arabic-only view. It loads the Square
example (a plain square; the landing preview also sets a blue color and pen
size). The other links carry no parameters.

**Deep links (F-008).** On startup, after stored state is restored, the app
reads the URL hash: `#lesson=<lesson id>`, `#example=<slug of the example name
or 1-based number>`, `#gallery=<gallery id>` (F-021) and `#lang=en|ar`. They can be combined with `&`, and are
applied in the order lang, lesson, example, gallery. Invalid or unknown values are
ignored silently. The hash is then removed with `history.replaceState`, so a
reload doesn't reapply it. The same handling runs on `hashchange`. A linked
example goes through the F-007 overwrite protection. A linked gallery piece
opens the Gallery tab and loads the piece through the same protection, without
running it. A linked lesson or
language is saved like a normal choice. Links never carry code (decision D4).

The app links back to the landing page from the header logo and the footer
(`index.html`; the offline bundle points both at the published site instead).
The footer also links to the GitHub repository (new tab, `rel="noopener
noreferrer"`), without an author credit. Learning-area tabs
and result tabs change CSS classes without changing the URL.

### 3.2 Landing-page inventory

| Anchor | Content and business purpose |
| --- | --- |
| `#top` | Hero, product promise, Start Coding and Learn More actions, decorative code/drawing illustration |
| `#about` | Playground description and Python/drawing/lessons/projects highlights |
| `#background` | Logo inspiration and visual-first educational approach |
| `#language` | Python introduction and illustrative Turtle code |
| `#technology` | Python, Turtle, Skulpt, HTML/CSS/JavaScript, Canvas/SVG, client-side execution |
| `#learn` | Eight learning themes: sequencing, movement/angles, loops, colors/creativity, variables, functions, projects, experimenting |
| `#how` | Choose lesson/example, edit code, run and observe; English and Arabic step cards |
| `#preview` | Static blue-square sample and a link that opens the app on the Square example (`#tryPreview`) |
| `#requirements` | Devices, JavaScript, screen space, CDN connectivity, no installed Python |
| `#browsers` | Chrome, Edge, Firefox, Safari, ChromeOS/Chromebook recommendations |
| `#parents` | Guided exploration and encouragement to change values and shapes |
| `#credits` | Attribution, non-affiliation notice, technology and repository links |
| `#start` | Final Open Turtle Lab call to action |

Header navigation exposes About, Background, Technology, Requirements, and
GitHub. The brand links to `#top`. Footer navigation exposes Start App, About,
Technology, Requirements, Credits & References, and GitHub Repository.
External links use a new tab and `rel="noopener noreferrer"`.

The landing page has an English skip-to-content link to `#main`, semantic
sections, a descriptive title/meta description, and a year populated with
`new Date().getFullYear()`. Its code previews and turtle illustration are static;
they do not execute Python.

### 3.3 App surface inventory

| Area | Controls/content | Main DOM identifiers |
| --- | --- | --- |
| Header (F-033) | A 56 px deep-indigo bar across the window: the 🐢 logo (no tile), **Turtle Lab** and the tagline (the tagline sits beside the name at 861-1180 px; at 860 px and below the bar is 48 px with the logo, name and language only, and the lesson bar continues it in the same indigo), linking to `index.html`; the English/Arabic selector at the far end. Scrolls with the page | `homeLink`, `brandName`, `brandSub`, `langSelect` |
| Footer | Turtle Lab home link (`index.html`), GitHub repository link; localized, hidden when printing | `footerNav`, `footerHome`, `footerRepo` |
| Rail (F-033) | A fixed deep-indigo column on the start side (left in English, right in Arabic), 76 px (64 px with icon-only buttons at 861-1180 px): Lessons, Gallery, Projects, Help and Badges (each `aria-expanded` and `aria-controls="sidePanel"`, turquoise while its panel is open), then Robo's home and the High contrast toggle (icon, accessible name and `aria-pressed`) at the bottom. At 860 px and below it is a 64 px bar along the bottom with three items: **Lessons**, **Code and drawing** (closes any panel and scrolls the code to the top; turquoise with `aria-current="true"` while no panel is open) and **More** (a menu, F-025 keyboard pattern, opening above the bar: Gallery, Projects, Help, Badges and High contrast as a `menuitemcheckbox`; turquoise while one of those panels is open, and it takes focus back when the panel closes) | `navRail`, `navLessons`, `navWork`, `navGallery`, `navProjects`, `navHelp`, `navBadges`, `navMore`, `navMoreMenu`, `moreHc`, `buddySlot`, `hc` |
| Lesson bar (F-033) | The lesson picker styled as the 20 px title (a real select, sized to the chosen lesson, with a chevron; a visually hidden `h1` carries "Lesson N: title"), a meta line (Lesson N · level · concept), girih rosettes (one per level, one kite petal per lesson; done petals filled, the current level larger with a saffron ring, a lesson finished in this page view a saffron petal; `role="img"` with a progress name), the done count ("15 / 51", hidden from screen readers), and Previous / Next lesson buttons (disabled at the ends). At 860 px and below it is indigo in two rows: the 18 px title with Previous / Next, then the meta line (without the concept) with the current level's rosette and the count | `lessonTitle`, `lessonSelect`, `chooseLessonLabel`, `lessonNumber`, `lessonLevel`, `lessonConcept`, `rosettes`, `lessonCount`, `prevLesson`, `nextLessonBtn` |
| Lesson strip (F-019, F-020, F-033) | One white row: **Goal** and **Challenge** (inline labels), **Mark challenge done** (saffron outline with a box; filled saffron with a tick and "Done!", `aria-pressed=true`, once complete), then **Next: ‹next lesson title› →** (indigo, F-027; **See the Gallery →** after the last lesson, which opens the Gallery panel). After a successful run the "Nice run! Did you finish the challenge?" nudge takes the place of the "More about this lesson" link (two lines at most, so the workbench does not move); the link opens the Lessons panel on This lesson. The F-031 win line replaces the goal. The card no longer collapses (`tl.lessonCard.v1` is not read) | `lessonCard`, `lessonCardGoal`, `lessonCardChallenge`, `lessonCardNudge`, `lessonCardWin`, `lessonCardDone`, `lessonCardNext`, `lessonCardMore`, `lessonCardBody` |
| Code toolbar (F-020, F-033) | **Run** (turquoise with ink text and a play triangle; tooltip and `aria-keyshortcuts` for Ctrl/⌘+Enter), **Stop** (a square; filled pomegranate with white text while it can stop, F-033 PR 3), the **Normal / Step-by-step** switch (`role="radiogroup"` of two `role="radio"` buttons, arrow keys switch; it writes the hidden `#runMode` value the code reads), an icon-only **More ⋯** menu with Copy code, Export .py and Reset lesson code. The example selector moved to the Projects panel; the visible "Ctrl+Enter to run" hint was removed. At 860 px and below the toolbar is one row under the code (Stop shows only its square, keeping its name), with the status banner under it | `runBtn`, `stopTop`, `modeSwitch`, `modeNormal`, `modeStep`, `runMode`, `stepSpeedControl`, `stepSpeed`, `moreBtn`, `moreMenu`, `copyBtn`, `pyBtn`, `resetBtn` |
| Execution controls | Explanation/status banner (hidden for the Normal-mode idle hint, F-020); the step bar (`debugbar`) appears only while a Step-mode run is active, with Pause / Next step / Continue (F-010) as pill buttons, Next step filled indigo while it can be pressed and a disabled one dashed (F-033 PR 3); the Step speed selector sits at the end of that row whenever Step mode is chosen (it moved out of the code toolbar in F-033 PR 3); the banner takes the full width above them, reads "Paused. Line N runs next" in amber (GAP-44) while paused, and shows the line's code in code type; Variables panel under the code while paused; screen-reader step announcements | `debugInfo`, `runMode`, `stepSpeedControl`, `stepSpeed`, `stepControls`, `pauseBtn`, `nextBtn`, `continueBtn`, `varsPanel`, `varsList`, `stepState` |
| Editor | A textarea on the dark code board (fills the code panel's height) whose own text is transparent over a row layer that draws the same text with syntax colours (F-035: keywords saffron, builtins indigo-300, numbers turquoise, strings rose, comments indigo-400 italic; yellow and cyan in high contrast), line-number gutter, current/error-line overlays; the save status and cursor position sit at the end of the Output/Errors tab row | `code`, `rail`, `codeHighlights`, `highlightInner`, `saveStatus`, `cursor` |
| Results below editor | Output and Errors tabs with separate content panels (the Errors label counts an error, "Errors · 1", and its panel holds only Technical details, F-034); while a program waits in `input()`, an answer row (label, text field, Enter button) under the output (F-023) | `output`, `errors`, `out`, `err`, `inputRow`, `inputLabel`, `inputField`, `inputSubmit`; `[data-run-tab]` |
| Drawing (F-033) | Header: Drawing, the zoom group (− 100% + ↺ Zoom), Clear and **Tools** (XY and Pointer as checkable items, Save PNG; a dot and a count in its name while XY or Pointer is on). The stage fills the rest of the panel: graph paper with minor lines every 10 and major lines every 100 crossing at the turtle's start, no margin; Skulpt's canvases keep the size they were created with, centred, so later layout changes crop or pad instead of stretching. The green start arrow (hidden once a run draws), the coordinates chip (F-022) and, at the bottom, the Turtle strip (the F-022 panel; its summary reads the first turtle, "(50, 20) · 90° · Pen up", F-036; its list opens over the paper). The "New output ↓" chip floats over the paper. At 860 px and below the header's controls float over the top of the paper (the Drawing heading stays for screen readers), the stage is 340 px high and the New output chip floats just above the bottom bar | `stage`, `target`, `coordOverlay`, `toolsBtn`, `toolsMenu`, `coordToggle`, `pointerToggle`, `pointerCoords`, `turtlePanel`, `turtleTitle`, `turtleList`, `turtleNone`, `zoomOut`, `zoomIn`, `zoomReset`, `zoomLabel`, `clearBtn`, `pngBtn`, `newOutput`, `drawTitle` |
| Side panels (F-033) | The Learning Area lives in one panel (`aside.learn#sidePanel`) that slides out next to the rail over the start of the workbench (460 px, 720 px for the Gallery; full width at 860 px and below) with a dimmed backdrop. Each rail button shows its group of tabs: **Lessons** (This lesson, Challenges, All lessons: progress text, stars, progress bar and the level list), **Gallery**, **Projects** (My Projects, then Load an example), **Help** (Syntax Help, Teacher & Parent), **Badges**. A group with one area has no tab row. Esc, the close button or the same rail button closes it (focus returns to the rail button); a press anywhere outside the panel and the rail closes it and still reaches what was pressed (the backdrop only dims). Focus goes to the panel heading on open. Choosing a lesson, or confirming an example, gallery piece, Syntax Help Try it or project, closes it; after the last lesson, Next opens the Gallery panel. In Step mode, the Gallery's Open and run shows the step tip in the loaded toast | `sidePanel`, `panelScrim`, `panelTitle`, `panelClose`, `[data-tab]`, `[data-group]`; `lesson`, `challenge`, `allLessonsPanel`, `gallery`, `projects`, `exampleRow`, `examples`, `syntax`, `teacher`, `badges`; `progressText`, `starText`, `fill`, `lessonList`, `levelBtn-N`, `levelItems-N`; `galleryTip` |
| Print-only area | Syntax Cheat Sheet title and all reference commands/explanations | `printDocs` |
| Notifications | Transient status messages | `toast` |
| Robot buddy (F-024) | Animated SVG robot (default name Robo / روبو) in a fixed dock at the bottom of the rail, above High contrast (F-033; above the bottom bar on phones), or wherever the learner dragged it. Clicking it opens a menu: 💡 Help me with this lesson (F-037, first and focused; hints in the bubble, §4.2), 🔍 What does this line do? (F-037 PR 4, §4.2), Customize… (dialog with live preview, name, body color, antenna, eyes, accessory; 7 parts unlock with badges, see §6), Replay tour, Quiet mode (`menuitemcheckbox`), Move robot (arrow keys), Return to corner (only after a move), Hide robot (leaves a 🤖 tab that brings it back). A speech bubble (`buddySay`) confirms a saved look, shows the move help, runs the welcome tour (§4.1) and gives event tips (§4.2); `#buddyLive` announces it. When the robot talks about a control it hops next to it (`buddyHop`), or into the top corner of a big one, and returns to its home when the bubble closes; it never hops while a program runs, waits for `input()` or listens, or while a dialog is open (`buddyBusy`). Teacher & Parent has a "Show the robot buddy" checkbox that removes the robot and the tab, and under it "The robot buddy may give hints" (F-037; off hides Help me, the Ask Robo link and the offers). Hidden when printing | `buddyDock`, `buddy`, `buddyMenu`, `buddyHelp`, `buddyLine`, `buddyCustomize`, `buddyReplay`, `buddyQuiet`, `buddyMove`, `buddyCorner`, `buddyHide`, `buddyTab`, `buddyBubble`, `buddyText`, `buddyActions`, `buddyTourName`, `buddyBubbleClose`, `buddyLive`, `buddyDialog`, `buddyForm`, `buddyPreview`, `buddyPreviewName`, `buddyNameInput`, `buddyPick-<kind>`, `buddyLockedHint`, `buddySave`, `buddyCancel`, `buddyTeacherOn`, `buddyHintsOn` |

The initial active tabs are This lesson (in the closed Lessons panel) and Output. Tab selection and the open panel are not persisted.
The source includes handlers/translation strings for `saveTop` and
`focusExamples`, but there are no matching controls in the current markup.
Do not describe explicit Save Code or a header Load Example button as visible
features.

## 4. User journeys and state transitions

### 4.1 First visit and resume

1. The landing page restores its language view, defaults to Both, and updates
   the footer year.
2. Start Coding navigates to `app.html`.
3. The app reads selected lesson, progress, and preferences from local storage.
4. `init()` builds lessons/examples/docs, binds handlers, restores run settings
   and contrast, and loads the selected lesson.
5. A nonempty saved draft replaces starter code. Without one, the selected
   lesson's starter is loaded and saved.
6. The drawing target is empty; drawings and console results do not survive a
   reload. Zoom and coordinate preferences are reapplied.
7. Run is enabled, Stop is disabled, and output/error placeholders are shown.
8. If the robot buddy's tour has never been finished or skipped (`toured` in
   `tl.buddy.v1`) and the robot is shown, the 8-step welcome tour (F-024) starts
   about 0.7 s later (after any deep link), or once no run or dialog is active.
   Steps: hello with a name field, lesson card, editor, Run, drawing, Mark
   challenge done, learning tabs, "click me to change my look". The tour is
   non-modal; Back / Next / Skip tour, ✕ and Esc (with focus in the bubble or on
   the robot) work, and finishing, skipping or closing saves `toured: true`.
   The area a step talks about has a saffron ring (`.tourTarget`, GAP-49), and
   when the tour ends from the bubble the page returns to the top with Run focused.
   During the tour the robot can't be dragged and clicking it focuses Next.
   Replay tour in the robot menu restarts it. With storage blocked, the tour
   shows on every visit.

On a clean storage context, defaults are lesson 1, English app UI, all side
panels closed, normal contrast, Normal run mode, Medium step speed, 100% zoom,
coordinates off, only Level 1 expanded in the lesson list, zero completions, all badges locked, and the robot buddy (F-024) shown in its default look at its home in the rail.

### 4.2 Learn, experiment, and complete

Selecting a lesson in either navigation surface sets `current`, saves its id,
loads that lesson's own draft (or its starter if it has none; F-007), updates metadata and all
lesson-specific learning panels, refreshes progress/badges, and marks the
active lesson button. It does not run the code. Since GAP-41 it starts the lesson clean: the drawing is cleared (the start arrow returns), Output and Errors show their placeholders, the status banner returns to its idle state, and Robo's open tip closes (`lessonFresh()`). A language switch or completing the lesson keeps them.

Lesson content shows goal, concept explanation, expected result, steps, hint,
and suggested changes. Challenges shows the lesson's challenge, creative
suggestion, badge tip, and completion button.

Clicking **Mark challenge done** (lesson card or Challenges tab, F-030; it reads ✓ Done! once complete and does nothing more) adds the lesson to a `Set`, persists it,
refreshes lesson checkmarks/progress/badges, preserves the draft, and celebrates in the lesson card (F-031): a win line "Great job! Lesson complete. ⭐" (`#lessonCardWin`, a polite status region, cleared on a lesson change) and a short star burst from ✓ Done! (none with reduced motion). The global toast is not used for completion. It does not advance to the next lesson by itself: once the lesson is done, the lesson card's **Next** button (F-027) opens the following lesson (its draft or starter, after stopping a run), focus the code editor and announce the new title; after the last lesson they lead to the Gallery. Completing from the card moves focus to Next.

The robot buddy (F-024) reacts to these moments (`buddyEvent` → `buddyTip`). Events
wait while a run, `input()`, a listening program, a dialog, the tour, a drag or the
robot menu is active, and only the latest is shown:

| Event | Shown | Robot hops to |
| --- | --- | --- |
| First successful run | once (`seen: first-run`) | none: speaks from the dock, off the drawing (F-028) |
| A run that works right after a run that ended in an error (F-037; same lesson, program not replaced in between; not the first successful run ever, which gets the tip above) | every time, one of three cheers in turn (`tipFixed`), 6 s, passing; dropped in Quiet mode | none: speaks from the dock |
| First friendly error | once (`seen: first-error`) | beside the editor at the red error line's height (the drawing side), or stays home when there is no room beside it; neither the robot nor the bubble covers the code or the error banner (GAP-34) |
| Lesson completed | every time: "You did it! ⭐", or for a new badge "New badge: … You unlocked a new look for me: …"; for a badge, a secondary **Try it on** button that opens Customize (15 s; F-031: the card's Next stays the one green action). Robo never offers Next: the lesson card owns moving on (GAP-40) | the Badges tab (badge only) |
| First lesson of a new level (from Level 2, after start-up) | once per level (`seen: level-N`) | the lesson card |
| Three failed runs in a row in one lesson visit (F-037; a success, a lesson change or a replaced program starts over), after the first-error tip | once per lesson visit, and not once the learner asked for help in it: "Want a hint?" with **Yes, a hint** (opens the help ladder) and **No, thanks** (closes, focus to the robot); 15 s; never takes focus; closed by Run; not with hints off | none: speaks from the dock |
| Idle nudge | after 3 min without typing, clicking or running, at most once per 5 min; in an unfinished lesson with hints on, an offer for it ("Stuck on “title”? I have a hint for you." with the same two buttons, F-037); otherwise one of four tips | none |

Tips close after 8 s (the level welcome and the first-run tip after 6 s); a tip without buttons also closes on the next Run or code edit (F-032). The robot only hops to a control that is on screen; tips
never scroll the page. At rest, while its corner would sit on the code or the drawing, it tucks two thirds behind the window edge and comes back on hover, focus, a tip or its menu; a robot the learner placed never tucks (F-032). It never lands on the drawing, the code, the editor toolbar, the drawing toolbar or the lesson card (F-028, F-032; a hop may stand inside the card when its target is in it; their outer 12 px of padding may be touched): it tries beside the target, then below, then above, and stays home when no spot is clear. The bubble takes the spot covering least of those areas and of the areas the tip names (the tour step's target; the error banner, weighted ten times, and the code). **Quiet mode** drops one-time tips and idle nudges and turns
off hopping; completions still get a bubble at the dock.

**Help on request (F-037).** **💡 Help me with this lesson** (the robot menu's first item) and **Ask Robo for a hint** (in the error banner, §7.4) open a ladder of hints in the bubble, from the dock without a hop, one hint per press of **Another hint**, with a counter "Hint i of n". The ladder depends on the situation (`helpLadder()`):

| Situation | Hint 1 | Hint 2 | Hint 3 |
| --- | --- | --- | --- |
| The last run in this lesson ended in an error (`helpErr`; kept through edits, forgotten by the next run, a lesson change or a replaced program: Load Example, Gallery, a project, Reset lesson code, Syntax Help Try it) | Where to look: "Look at line N…", or "Read your code from the top…" with no line | What that kind of error means, with a one-line wrong/right example (`helpWhy<Kind>`) | The fixed line as text (`helpFix()`), or `helpNoFix` with **Open Syntax Help** |
| No successful run yet in this lesson visit and the code equals the starter | Press Run first | The lesson goal, then change one thing | The lesson hint |
| Otherwise, for a lesson with `hints` (all 51, F-037 PR 3) | The lesson challenge, one change at a time | The lesson's first hint (where to look) | Its second hint (the idea), then a third where the lesson has one (a close nudge, never the whole answer); the last has **Open Syntax Help** |
| Otherwise, for a lesson without `hints` | The lesson challenge, one change at a time | The lesson hint | Syntax Help has an example of every command, with **Open Syntax Help** |

A time-limit error has two hints (what it means, then where to look) and a drawing-area error one. `helpFix()` shows a fix only when it follows from Python's message: a missing colon (the error line or the non-blank line above, `badInputHint()`'s rules; a trailing comment kept), a missing indent (the colon line's indent plus 4 spaces), a `NameError` on a colour name in `HELP_COLORS` (quoted), or an `AttributeError` whose name is within 2 edits of a command in `HELP_CMDS`. Robo never types into the code. Text between backticks shows as `<code dir="ltr">` with its spaces kept. The help bubble stays open while the learner edits, and closes on Run, a lesson change or a replaced program. Asking again in the same situation reopens the furthest hint reached (`helpAt`); a lesson change starts every ladder over. Help works in Quiet mode, ends the tour, and stores nothing. The Teacher & Parent switch "The robot buddy may give hints" (`hintsOff` in `tl.buddy.v1`) turns off Help me, the Ask Robo link and the offers, closes open help, and makes the idle nudge a general tip; the cheers stay.

**What does this line do? (F-037 PR 4).** **🔍 What does this line do?** (the robot menu's second item) explains the line the text cursor is on (`lineOpen()` takes a snapshot of its number, text and the program) in the bubble at the dock: "Line N:" and 1 to 3 short sentences from the glossary `lineWords` in `I18N` (`lineExplain()`). It explains the first two known words on the line, in order, with the call's value where it helps (`t.forward(100)`: forward `100` steps; only the first argument, except `goto`, `randint`, `color`, `range` and `append`). Turtle, screen and `random` commands count only after a dot, Python words (`for`, `if`, `def`, `range`, `print`, `input`, …) only without one, so a learner's own `left()` is not the turtle's. `def`, `for`, `import` and `global` name the word that follows; `turtle.Turtle()` and `turtle.Screen()` name the variable they are stored in; another assignment adds "The answer is stored in the variable `x`". A line with no known word is explained as a blank line, a comment, a variable (`lineAssign`, a list `lineList`, a new value from its old one `lineUpdate`, `+=` `lineAugment`), a call of the learner's own function (`lineCall`, when the program has its `def`), or `lineUnknown`. Every line of the shipped lessons, examples and Gallery pieces has an explanation. The bubble has **Open Syntax Help**, which takes focus; it stays open while the learner edits, closes on Run, a lesson change or a replaced program, re-renders on a language switch, and stores nothing. It works in Quiet mode and with hints off: it explains code like Syntax Help and gives no answers. `check.mjs` requires the same `lineWords` keys in both languages.

### 4.3 Replace or recover code

| Action | Effect |
| --- | --- |
| Reset lesson code | Ask first if the code differs from the starter; then load the selected lesson's original English starter, save, clear highlights, rebuild gutter/cursor, reset debug guidance |
| Load Example | Ask first if the code differs from the starter; then replace/save code, clear highlights, reset debug guidance, retain selected lesson and learning content. The example selector resets to its placeholder either way |
| Syntax Help: Try it | Ask first if the code differs from the starter; then replace/save code with the entry's sample and rebuild lines; retain selected lesson |
| Gallery: ▶ Open and run (F-021) | Ask first if the code differs from the starter; then stop any run, replace/save code with the piece, and run it in the selected Run Mode; retain selected lesson. In Step mode a tip suggests Normal mode (hidden again when Run Mode changes) |
| Gallery: lesson chip (F-021) | Stop any run, switch to that lesson (with its draft) and show the Lesson tab |
| Edit textarea | Save immediately per input event, clear highlights, rebuild line display; reset debug guidance when no run is active |
| Tab in editor | Insert four spaces; with a multi-line selection, indent every selected line (F-009) |
| Shift+Tab in editor | Outdent the current or every selected line by up to four spaces (F-009) |
| Enter in editor | New line keeping the current line's indentation, plus four spaces when the text before the caret ends with `:` (a trailing `# comment` is allowed) (F-009) |
| Esc, then Tab / Shift+Tab | Leaves the editor with normal focus navigation; explained by the screen-reader help text `#editorHelp` (`aria-describedby`) (F-009) |

**My Projects** (F-012, learning tab `projects`) stores named copies of code
in this browser (`tl.projects.v1`):

- **Save code as new project** asks for a name in the accessible `#nameDialog`.
  Empty names are refused, and Cancel or Esc creates nothing. It stores the
  editor code with timestamps and, if something was drawn, a 120×90 PNG
  thumbnail cropped to the drawing (dropped if over about 40 KB).
- **Import .py** creates a project from a file of up to 200 KB (CRLF
  normalized; it isn't opened automatically).
- Per project:
  - **Open** loads the code into the editor, asking first if the editor holds
    edited code (F-007).
  - **Save here** overwrites the project with the editor code, after a
    confirmation.
  - **Rename**, **Duplicate** ("name (copy)") and **Export .py**.
  - **Delete**, after a confirmation ("Keep it" is the default).

Every change is written at once. If the write fails, the change is rolled
back and a localized toast explains it (F-004). Buttons carry accessible names
that include the project name, and focus returns to a sensible button after
each action.

"Ask first" (F-007) opens a native modal `<dialog>` (`#replaceDialog`, via
`okToReplace()` and `askReplace()`) with localized "Replace your code?" text
and two buttons: **Keep my code** (focused by default; Esc does the same) and
**Replace**. Code identical to the lesson starter is replaced without asking.

All editor key edits go through `document.execCommand("insertText")` (with a
`setRangeText` and synthetic `input` fallback), so Ctrl+Z undoes each one, and
the normal input handler autosaves and refreshes the gutter, highlights and
cursor. There is no syntax coloring (an optional F-009 overlay was not
built; it needs a decision).

Code replacement does not automatically clear the drawing, output, or errors.
The Syntax Help Try it handler clears highlights and resets debug guidance,
like the example selector (GAP-11, fixed by F-006).

### 4.4 Run, inspect, and stop

Both Run buttons and Ctrl+Enter / Command+Enter invoke `run()`, which returns
immediately while another run is active (`activeRun`), so only one run exists at
a time (F-005). Output holds only the program's own output (F-030); after a successful run that printed nothing it reads "This run printed nothing. Text from print() shows up here." (`noPrint`). One success message is shown: the lesson card's "Nice run!" nudge while the lesson is not done and the card is open, otherwise the green banner (`success`). Errors are shown in the Errors tab,
with a friendly explanation and expandable technical details.

Stop is a cooperative stop request, not worker/process termination. It
invalidates the run token, requests tight Skulpt limits, clears the step timer
and rejects any pending step suspension (so the stopped `run()` call always
settles) and resets button states. Stop is not an error (GAP-47): the banner
turns neutral with "Stopped. Your drawing stays as it is; press Run to start
again.", Errors returns to its placeholder, the results stay on Output, and
the drawing and Turtle panel keep what was drawn (they no longer clear 150 ms
later). The next run starts on clean paper as usual.

On phones (860 px and below) a run never scrolls the page: since F-033 PR 2 the drawing sits under the code and the Run row, with the turtle's start on the first screen at 390 × 844, so F-026's jump to the drawing and its Back to code button were removed.

Switching lesson (the title picker, Previous / Next, or the Lessons panel), loading an example, Reset lesson code, Syntax
Help Try it, and changing language call `stopIfRunning()` first, so an active
run is stopped before the code, lesson or language changes. Editing the code,
Clear, and Mark challenge done do not stop a run.

### 4.5 Reset progress and classroom use

Reset progress is available in Teacher & Parent (Help panel).
Cancellation makes no changes. Confirmation stores `[]`, updates counts and
badges, retains the current draft, and shows a toast.

Teacher & Parent includes lesson notes, a Print syntax sheet action, a
**Share this lesson** card whose **Copy link to this lesson** button
(`#copyLessonLink`) copies `app.html#lesson=<id>` (plus `&lang=ar` in Arabic),
with a fallback that shows the link in a toast when copying fails,
progress-reset instructions, source-editing guidance for adding lessons, and
Debug Help. Printing calls `window.print()`; print CSS hides the interactive
workspace and shows all syntax cards in two columns without their runnable
examples or Try it buttons.

## 5. Curriculum and content model

### 5.1 Data contracts

`lessons` is an ordered array of **51** objects with these fields:

| Field | Type | Purpose |
| --- | --- | --- |
| `id` | string | Stable, unique, never-reused lesson id (`l<N>-<slug>`, F-002). Progress, saved lesson and badges use it. Never change or reuse an id |
| `level` | string | Group heading and lesson metadata |
| `title` | string | Navigation title, editor title, basis for .py filename |
| `concept` | string | Short metadata summary |
| `goal` | string | What the learner is trying to achieve |
| `explanation` | string | Teaching explanation |
| `starterCode` | string | Original Python source used on selection/reset |
| `expected` | string | Expected-result guidance, not an executable assertion |
| `steps` | string[] | Ordered learner instructions |
| `hint` | string | Help for the activity |
| `challenge` | string | Extension task |
| `tryThis` | string | Suggested experimentation/creative idea |
| `teacherNote` | string | Adult-facing teaching guidance |
| `hints` | string[] (optional) | 2 or 3 graded hints toward the challenge for Robo's challenge ladder (F-037 PR 3, §4.2); code in `backticks`. All 51 lessons have them |

All baseline lessons have the same expected-result text: "Run the code and
compare the drawing with the goal." All share three steps: run the starter;
change one number, color, or command; run again and observe.

`LESSON_AR` contains **51 index-aligned objects**, translating every lesson
field above except `id`, `level` and `starterCode` (`hints` exactly when the English lesson has them, the same number, with the same code in backticks). `LEVEL_AR` translates the ten
English level names. `lessonData(i)` merges the Arabic fields over the English
base when Arabic is selected, with the base available as fallback.

`docs` contains 16 initial entries plus 9 `extraDocs`, for **25** total.
Each entry has string fields `category`, `command`, `explanation`, and
`example`. `docCommand()` converts literal `\n` sequences in command labels
to actual newlines.

`examples` contains **13** objects with string fields `name` and `code`.
Lessons have stable ids (F-002); examples and syntax entries do not, and there
is no schema-validation layer beyond `tools/check.mjs`.

`DOCS_AR` (25 `{category, explanation}`, index-aligned with `docs` after
`extraDocs` is appended) and `EXAMPLE_NAMES_AR` (13 strings, index-aligned
with `examples`) hold the Arabic syntax-help and example-name text (F-014).
`tools/check.mjs` checks their alignment.

`V2_LESSON_IDS` is a frozen list of the 38 lesson ids in the pre-F-002
order. It only decodes progress saved by index (`tl.lesson.v2`,
`tl.progress.v2`) and must never be edited, reordered or extended.

### 5.2 Ordered lesson catalog

Each lesson's id is `l<N>-<slug of the English title>`, where N is the "Id number"
column (for example `l12-a-better-square-with-loops`). Ids keep their original
number even though lessons are reordered: F-018 moved the two debugging lessons
(`l26`, `l27`) to positions 13 and 14, so the first column is the current
position and the second is the permanent id number. The "Goal / exercise" column summarizes the implemented content; exact starter
programs, hints, teaching notes, and Arabic copy remain in the arrays above.

| Lesson | Id number | Level | Title | Goal / exercise |
| --- | --- | --- | --- | --- |
| 1 | l1 | 1 | Your First Line | `forward(100)`; compare distances 50, 150, 250 |
| 2 | l2 | 1 | Turn the Turtle | Draw a corner with 90-degree turns; experiment with 45, 60, 120 and left |
| 3 | l3 | 1 | Draw a Square Step by Step | Four manual forward/right pairs; enlarge or alter a side |
| 4 | l4 | 2 | Comments and Print Messages | `#` comments and `print()` output; add a personal message |
| 5 | l5 | 2 | Numbers and Text | Strings and arithmetic; compute a distance and print a message |
| 6 | l6 | 2 | Change Size with Variables | Square controlled by `size`; draw a second square with `size * 2` |
| 7 | l7 | 2 | Color and Pen Variables | Text/numeric variables controlling color and thickness |
| 8 | l8 | 3 | Colorful Lines | Red, blue, green lines; choose other colors |
| 9 | l9 | 3 | Thick Lines | Purple square using `pensize(8)`; compare thickness |
| 10 | l10 | 3 | Fill a Shape | Red outline/yellow filled square; adapt to a filled triangle or `circle(50)` |
| 11 | l11 | 3 | Move Without Drawing | Two lines separated with penup/pendown; add a third |
| 12 | l12 | 4 | A Better Square with Loops | `for`/`range(4)`/indentation; adapt to triangle or hexagon |
| 13 | l26 | 4 | Debug the Turtle: Missing Colon | Intentionally invalid `for i in range(4)`; add colon |
| 14 | l27 | 4 | Debug the Turtle: Indentation | Intentionally unindented loop body; fix indentation |
| 15 | l13 | 4 | Triangle with a Loop | Three sides and 120-degree turns; change color/thickness |
| 16 | l14 | 4 | Pentagon and Hexagon | `angle = 360 / sides`; vary polygon sides; `speed()` introduced |
| 17 | l15 | 4 | Shape Generator | Parameter-like variables for sides/size; try 36 sides of length 20 |
| 18 | l16 | 5 | True or False? | Print `size > 100` and `size == 100`; vary size |
| 19 | l17 | 5 | If: Choose a Color | Conditional red line when size exceeds 100 |
| 20 | l18 | 5 | If / Else: Big or Small Shape | Red or blue square based on size |
| 21 | l19 | 5 | Elif: Pick a Shape | Select polygon color using if/elif/else |
| 22 | l20 | 5 | Boolean Logic | Combine size and `use_red` with `and`; try `False` and `or` |
| 23 | l21 | 6 | Go to a Position | Coordinate-defined square; vary coordinates |
| 24 | l22 | 6 | Home and Heading | `home()` and `setheading()`; explore 90/180/270 degrees |
| 25 | l23 | 6 | Draw a Simple House | Combine square body and roof; add door/window |
| 26 | l24 | 7 | While Loop Counter | Square with a condition and incrementing counter |
| 27 | l25 | 7 | Stop the Loop Safely | Bounded loop; intentionally remove increment and practice Stop |
| 28 | l28 | 8 | Create a Square Function | Define/call `square(size)`; draw multiple sizes |
| 29 | l29 | 8 | Draw Many Squares | Function inside a rotation loop; change repetitions and angle |
| 30 | l30 | 8 | Draw Any Polygon Function | `polygon(sides, size, color)`; add calls and reposition |
| 31 | l31 | 9 | First List of Colors | Index a list of red/blue/green; add a fourth |
| 32 | l32 | 9 | Rainbow Polygon Art | Cycle colors with `% len(colors)` over 60 repetitions; `len()` and `%` explained |
| 33 | l33 | 9 | Star | Five repetitions with 144-degree turns; compare 72 degrees |
| 34 | l34 | 9 | Spiral | 80 iterations of increasing distance and 91-degree turns |
| 35 | l35 | 9 | Flower | 36 circles of radius 60, rotated by 10 degrees |
| 36 | l36 | 10 | Draw a Robot Face | Square head, coordinate-positioned eyes/mouth; add features |
| 37 | l37 | 10 | Design a Turtle Scene | Filled sun and house body using a function; extend scene |
| 38 | l38 | 10 | Final Project | Open template; suggested 3 colors, loop, function, filled shape, pattern |
| 39 | l39 | 11 | Random Colors | `import random`, `random.choice`, `random.randint`; random lengths and turns |
| 40 | l40 | 11 | A Grid of Shapes | Nested loops draw 3 rows by 4 columns of squares |
| 41 | l41 | 11 | Loop Through a List | `for color in colors` draws growing circles in each color |
| 42 | l42 | 11 | Counting by Steps | `range(20, 200, 20)` square spiral; count down with a negative step |
| 43 | l43 | 12 | Functions That Give Back | `return` in `turn_angle()`; `polygon(sides, size=80, color="blue")` defaults |
| 44 | l44 | 12 | Words on the Canvas | `screen.bgcolor()`, `write()`, `stamp()`, `hideturtle()` |
| 45 | l45 | 12 | f-strings and Running Totals | `f"Side {i + 1}"` output and `total += 50` |
| 46 | l46 | 12 | Recursion: Fractal Tree | Recursive `tree(length)` with a stop rule |
| 47 | l47 | 12 | Capstone: Random Art Studio | Function, list, `random` and loop combined into confetti art |
| 48 | l48 | 13 | Ask and Draw | `input()` for a color and `int(input())` for a size; filled square (F-023) |
| 49 | l49 | 13 | Drive with Arrow Keys | `screen.onkey()` for the four arrows and `screen.listen()`; keeps listening until Stop |
| 50 | l50 | 13 | Click to Draw | `screen.onscreenclick(go_here)` with `def go_here(x, y)`; dot at each click |
| 51 | l51 | 13 | Mini Game: Catch the Dot | Arrow keys, `ontimer` countdown, `global` score, `random`, `distance()` |

| Level | Exact English heading | Lessons |
| --- | --- | --- |
| 1 | Level 1: Meet the Turtle | 1-3 |
| 2 | Level 2: Values, Output, and Variables | 4-7 |
| 3 | Level 3: Colors, Style, and Pen Control | 8-11 |
| 4 | Level 4: Loops Make Magic | 12-17 |
| 5 | Level 5: Decisions and Logic | 18-22 |
| 6 | Level 6: Positions and Coordinates | 23-25 |
| 7 | Level 7: While Loops and Safe Stopping | 26-27 |
| 8 | Level 8: Functions and Reuse | 28-30 |
| 9 | Level 9: Lists and Pattern Art | 31-35 |
| 10 | Level 10: Creative Projects | 36-38 |
| 11 | Level 11: Randomness and Patterns | 39-42 |
| 12 | Level 12: Reuse, Text, and Recursion | 43-47 |
| 13 | Level 13: Make It Interactive | 48-51 |

Lessons 13 and 14 (ids `l26`, `l27`) must initially fail: their invalid code is a deliberate
teaching fixture, not a starter-code defect. Lesson 37's goal mentions ground,
sun, and house, but its starter only supplies the sun and house body; scene
completion is left to the learner.
Teacher notes no longer quote lesson numbers (F-018); the array order determines numbering.

Lessons 39-47 (F-018 "Beyond the basics") are always visible and have no lock or badge. Skulpt 1.2.0 has no `turtle.bgcolor()`, so lessons 44 and 47 use `turtle.Screen().bgcolor()`. Lessons 48-51 (F-023, "Make It Interactive") teach `input()` (§7.5) and key, click and timer events (§7.6); they always use a `Screen()` object because Skulpt has no module-level `turtle.onkey()`. Lessons 49-51 keep listening until Stop, so the starter test answers `input()` and stops listening programs (`finishInteractive` in `tests/fixtures.js`). Step mode on lesson 46 runs hundreds of lines, so use Normal mode or Stop.

### 5.3 Example library

In selector order: First Line, Square, Triangle, Pentagon, Colorful Square,
Filled Shape, Star, Spiral, Flower, House, Robot Face, Rainbow Art, and
Final Project Template.

The examples are complete snippets using `import turtle`, turtle construction,
and `turtle.done()`. Names and source remain English in Arabic UI.
Loading an example is not course navigation and does not award completion.

### 5.4 Syntax reference

| Category | Documented syntax |
| --- | --- |
| Getting Started | `import turtle`, `t = turtle.Turtle()` |
| Movement | `t.forward(100)`, `t.backward(50)` |
| Turning | `t.right(90)`, `t.left(90)` |
| Pen Control | `t.penup()`, `t.pendown()` |
| Colors | `t.color("red")`, `t.pencolor("blue")`, `t.fillcolor("yellow")` |
| Thickness | `t.pensize(5)` |
| Speed | `t.speed(1)`, `t.speed(5)`, `t.speed(10)`, `t.speed(0)` |
| Position | `t.goto(50, 100)`, `t.home()`, `t.setheading(90)` |
| Circles | `t.circle(50)` |
| Filling | `t.begin_fill()`, `t.end_fill()` |
| Clearing | `t.clear()`, `t.reset()` |
| Hide and Show | `t.hideturtle()`, `t.showturtle()` |
| Loops | `for i in range(4):` with indented body |
| Variables | `size = 100`, `t.forward(size)` |
| Functions | `def square(size):`, function call |
| Multiple Turtles | Separate `turtle.Turtle()` instances |
| Print and Comments | `print("Hello turtle!")`, `#` comments |
| Math Operators | `+`, `-`, `*`, `/`, `%` |
| If Statements | `if`, `elif`, `else` |
| Comparisons | `==`, `!=`, `>`, `<`, `>=`, `<=` |
| Boolean Logic | `and`, `or`, `not` |
| While Loops | `while` condition and changing counter |
| Lists | List literals |
| List Indexes | Zero-based indexing and modulo-based color cycling |
| Strings | Quoted text values |

Search lowercases/trims the query and performs substring matching over the
concatenated category, normalized command, and explanation. It does not search
the full runnable example, rank results, tokenize, or translate queries.
An empty query shows all entries; no matches shows localized feedback.
Printing always includes all 25 entries regardless of the search filter.

The reference documents intended teaching coverage, not complete CPython or
Skulpt API compatibility. Python Turtle documentation is an external reference,
not proof that every desktop Turtle API is supported in this browser runtime.

### 5.5 Gallery (F-021)

`gallery` holds **12** curated pieces `{id, level, uses, name, description,
remix, code}` and `GALLERY_AR` the index-aligned Arabic `{name, description,
remix}`. `id` is permanent (`g-<slug>`) and used by `#gallery=`. `level` is the
level number that makes a piece reachable, or `null` for "Beyond the lessons".
`uses` lists lesson ids, rendered as "Lesson N: title" chips. `remix` holds 2–3
ideas; text in backticks renders as LTR `<code>` after escaping. Code stays
Python (English). The Gallery tab shows them in this order:

| Piece | id | Level chip | Built with |
| --- | --- | --- | --- |
| Rainbow Spiral | `g-rainbow-spiral` | After Level 9 | lessons 12, 31, 34 |
| Spirograph | `g-spirograph` | After Level 9 | lessons 12, 31, 35 |
| Mandala | `g-mandala` | After Level 9 | lessons 28, 30, 35 |
| Sunset at Sea | `g-sunset` | After Level 11 | lessons 10, 21, 28, 41 |
| Starry Night | `g-starry-night` | After Level 11 | lessons 28, 33, 39 |
| City at Night | `g-city-night` | After Level 11 | lessons 24, 28, 39, 40, 42 |
| Blossom Tree | `g-blossom-tree` | After Level 12 | lessons 39, 46 |
| Koch Snowflake | `g-koch-snowflake` | After Level 12 | lesson 46 |
| Sierpinski Triangle | `g-sierpinski` | After Level 12 | lessons 10, 46 |
| Golden Galaxy | `g-golden-galaxy` | Beyond the lessons | lessons 41, 42 |
| Sketch Pad | `g-sketch-pad` | After Level 13 | lessons 28, 49 |
| Firefly Night | `g-firefly-night` | After Level 13 | lessons 39, 50, 51 |

Sketch Pad and Firefly Night (F-023) draw their first picture, then keep listening for keys, clicks and timers until Stop; their thumbnails are captured 2 s after the main program ends. Every other piece finishes in Normal mode within about 5 s and stays inside the
centered 320×320 box (the minimum canvas). Every piece animates: each one calls
`screen.tracer(n)`, with n from 2 to 80, so that it draws in about 2–5 s, and
ends with `screen.update()` where n is large. In Step mode they still finish under the
6,000-step limit (118 to 4,620 steps). Each card shows a
static thumbnail `assets/gallery/<id>.jpg` (240×240 JPEG, `loading="lazy"`),
generated by the dev-only `node tools/gallery-thumbs.mjs`. Gallery pieces award
no stars or badges and nothing new is stored.

## 6. Progress, stars, and badge semantics

`progress` is a `Set` of lesson ids (F-002); `lessonId(i)` and `lessonIndex(id)`
convert at the UI boundary. Completed count is `progress.size`;
stars equal that count; progress-bar width is `count / lessons.length * 100%`.
There is no separate badge persistence: badges are derived from progress.

Each badge unlocks when **any one** listed lesson is completed, not all of them.

Rules in `badges()` list lesson ids. The table shows the baseline positions
those ids had when they were introduced.

| Badge | Lessons at baseline zero-based positions | Displayed lesson numbers |
| --- | --- | --- |
| First Line Badge | `0` | 1 |
| Shape Builder Badge | `2, 11, 12, 13, 14` | 3, 12, 13, 14, 15 |
| Loop Hero Badge | `11, 12, 13, 14, 23, 24, 31, 32, 33, 34` | 12, 13, 14, 15, 24, 25, 32, 33, 34, 35 |
| Color Artist Badge | `7, 8, 9, 16, 19, 30, 31` | 8, 9, 10, 17, 20, 31, 32 |
| Function Master Badge | `27, 28, 29` | 28, 29, 30 |
| Turtle Creator Badge | `35, 36, 37` | 36, 37, 38 |
| Game Maker Badge (🎮, F-023) | `47, 48, 49, 50` | 48, 49, 50, 51 |

Earned badges use an `earned` class, a checkmark, and localized unlocked text.
Locked badges show a generic completion prompt. Completing all valid lessons
produces 51 stars and 100%; a run alone produces neither.

`badges()` renders the grid and returns its `[icon, name, earned]` rows. The robot
buddy (F-024) uses them to unlock one part per badge, with no separate storage:
First Line → star sticker, Shape Builder → square eyes, Loop Hero → spiral antenna,
Color Artist → gold and rainbow colors, Function Master → headphones, Turtle Creator
→ crown, Game Maker → gamer headset. In the Customize dialog a locked part shows 🔒
and the badge's icon, with the full requirement as a tooltip and for screen readers.
A reset that locks an equipped part keeps the stored choice and draws the default
part until the badge is earned again (`effectiveBuddy()`).

## 7. Execution architecture

### 7.1 Dependencies and runtime configuration

Only `app.html` loads executable dependencies: Skulpt 1.2.0, vendored in
`assets/libs/` (F-003). A small inline loader in the head (`SKULPT_FILES`,
`loadScriptOnce`, `loadSkulpt`, `skulptLoading`) loads `skulpt.min.js`, then
`skulpt-stdlib.js`. Each file is tried locally first. If that fails, or the
file does not define what it should (`Sk.importMainWithBody`, then
`Sk.builtinFiles.files`), the pinned CDN copy is loaded with `integrity`
(SHA-384) and `crossorigin="anonymous"`:

```text
https://cdn.jsdelivr.net/npm/skulpt@1.2.0/dist/skulpt.min.js
https://cdn.jsdelivr.net/npm/skulpt@1.2.0/dist/skulpt-stdlib.js
```

Loading is asynchronous and does not block rendering. `pyState` is
`loading`, `ready` or `failed`. Until it is `ready`, both Run buttons stay
disabled (`setRun`), Ctrl/Cmd+Enter shows a toast instead of running, and the
status banner shows the localized "Getting Python ready…" (`idleInfo`). On
failure the banner and the Errors tab show the localized runtime-failure
message with a Try again button (`#pyRetry`), which retries only the files
not yet loaded. `tools/check.mjs` verifies the CDN URLs are pinned and the
SRI values match the local files. The
landing page loads no external scripts, fonts, or image files. Font names are
CSS font stacks, not downloaded font dependencies.

The generated offline bundle (`offline/app.html`, see §12.2) is identical to
`app.html` apart from a banner and the landing-page links (see §3.1), and finds the same files in
`offline/assets/libs/`.

Skulpt executes Python in the browser using `Sk.python3`,
`Sk.importMainWithBody("<stdin>", false, code, true)`, and
`Sk.misceval.asyncToPromise`. This is not a native Python installation,
Pyodide, or a Web Worker execution service.

| Configuration | Value / behavior |
| --- | --- |
| Normal execution limit | `45000` ms |
| Step execution limit | `900000` ms |
| Step callback limit | `6000`; callback 6001 throws |
| `yieldLimit` | `100` during configuration |
| Loop interruption | `killableWhile: true`, `killableFor: true` |
| Turtle target | `target` |
| Turtle size | Measured target/stage dimensions, floored, minimum 320 per axis |
| Turtle animation | `animate: true` |
| Standard-library reads | From `Sk.builtinFiles.files`; missing paths throw `File not found: ...` |
| Output | Append text to `out.textContent` |
| Input (F-023) | `inputfun` returns a promise from `askInput(token)`; never the browser `prompt()` (§7.5) |
| Handler errors (F-023) | `uncaughtException: callbackError` (§7.6) |

These are configured limits, not verified wall-clock guarantees.

### 7.2 Run lifecycle

1. If the runtime is not ready (`pyState`), show a toast and stop. Then check
   `Sk` and standard-library availability. On failure show the localized
   runtime-failure message in Errors; do not attempt execution.
2. Increment `runToken`; choose editor code unless it is whitespace-only,
   in which case run `DEFAULT_CODE`, the blue-square sample.
3. For step mode, instrument code and retain its generated-to-original line map.
4. Record the active token, clear stop/timer/highlight state, save the draft,
   empty the target, and wait one animation frame.
5. Verify the target exists; otherwise show a drawing-readiness error.
6. Clear output, set errors to the literal `Running...`, activate Output,
   update debug guidance, and disable both Run buttons and both run selectors.
   Enable Stop.
7. Configure Skulpt, then execute asynchronously.
8. On success for the current token, clear highlights, append success text,
   set the no-errors success message, and show success debug styling.
9. On failure for the current token, render friendly error details and
   activate Errors.
10. Clean up the active timer/run marker and restore controls when the token
    is still current. Stale success/error results are ignored.

Whitespace-only execution uses the fallback without putting it into the
editor; saving/exporting still uses the actual editor contents.
Successful code execution never automatically completes a lesson.

### 7.3 Step-by-step implementation

Step mode runs with a timed delay per step and, since F-010, can be paused and
advanced manually. During a Step run, `stepTracer()` makes `screen.tracer(n)`
act as `tracer(1)` (F-021), so each turtle move is painted as its line runs
even in programs that buffer frames; Normal runs keep the program's value. While a Step-mode run is active, **⏸ Pause**, **⏭ Next step**
and **▶ Continue** appear in the debug bar (`#stepControls`):

- **Pause** sets `stepPaused` and cancels the pending timer, so execution halts
  before the highlighted line. If pressed while a line is still executing, it
  halts at the next step.
- **Next step** (enabled only while paused) releases exactly one step. Pressing
  it while a line is still executing does nothing.
- **Continue** clears the pause and resumes timed stepping at once.
- **Stop** works in every state (§4.4) and clears the pause.

Each suspension waits on a promise that the timer, Next or Continue resolves
(`activeStepResolve`); Stop rejects it (`activeStepReject`). A polite live
region (`#stepState`) announces "Paused before line N…" and "Continuing…".
Focus follows the action: Pause moves it to Next, Continue moves it to Pause,
and focus goes to Run when the controls hide. The visible banner matches the state (F-029, `stepInfo()`): "Running line N: ‹code› — ‹explanation›" in Lab Violet while stepping, "Paused. Line N runs next: ‹code› — ‹explanation› Use Next step or Continue." (GAP-44) in Challenge Amber while paused (the code fragment isolated as LTR in Arabic and set in code type, F-033 PR 3). The current line is on saffron with its number on a saffron chip in the gutter; when the code area changes size mid-run (the step row and Variables appear), the line is scrolled back into view, and the gutter can always scroll as far as the code so their numbers stay aligned. While paused, the **Variables**
panel (`#varsPanel`, LTR, under the code since F-029) lists simple globals (`int`, `float`, `str`, `bool`,
`list`) from `Sk.globals`, using Python `repr` truncated to 60 characters.
Dunder names, modules, functions and turtles are skipped, and Skulpt's
`_$rw$` suffix for reserved words is removed. A value that differs from the previous pause gets a small "changed" tag (`varChanged`, F-033 PR 3); a new run starts without tags.

**Turtle panel (F-022).** Even while it is closed, its summary line reads the first turtle: position, heading, pen and "+N more" (F-036, `turtleReadout()`), updated whenever the panel would be and emptied with it. Below the stage, a collapsible "🐢 Turtle" panel
(`<details id="turtlePanel">`, closed by default, open state not stored) lists
every Skulpt turtle held in a global variable (deduplicated by object, at most
4, then "+N more"): position `(x, y)` rounded to 0.1, heading in degrees plus
right/up/left/down for 0/90/180/270, pen down/up, and pen and fill colors with a
swatch. Values are read directly from the turtle objects (`$xcor`, `$ycor`,
`$heading`, `_down`, `_color`, `_fill`) without calling Python, and are
built with DOM text nodes; swatches use `style.backgroundColor`, so an
invalid color string is ignored. `renderTurtles()` runs at every Step-mode
step (state before the highlighted line) and when the current run ends
(success or error); while the panel is closed it only marks the state as
live and renders when the panel is opened. `resetCanvas()` clears it, so a new run, Clear and
lesson changes never show a previous run's turtle; after Stop it keeps the stopped run's last state, like the drawing (GAP-47). Turtles used only through
module functions (`turtle.forward()`) are not listed.

There are no breakpoints, call-stack viewer, or local-variable inspection.
Normal mode is unchanged: no instrumentation, and the controls never appear.

`instrumentCode()` inserts an indented `__tl_step__(originalLineNumber)`
before eligible source lines. It skips blanks, comments, `elif`, `else`,
`except`, `finally`, decorators, and lines inside bracket/backslash
continuations. It tracks bracket depth using a lightweight
string/comment-stripping routine, not a Python parser.

The callback checks cancellation, counts steps, highlights the original editor
line and gutter, scrolls the editor to it without moving keyboard focus (F-010;
error highlighting still focuses the editor), and shows the original line plus
a heuristic explanation. It suspends execution with a timer when supported;
the suspension's `reject` is kept in `activeStepReject` so Stop can settle it
immediately instead of leaving it pending.

| Speed label | Delay |
| --- | --- |
| Slow | 900 ms |
| Medium, default | 500 ms |
| Fast | 200 ms |

The delay is per callback, not per turtle animation frame. Instrumented body
lines recur in loops; a callback inserted before a loop header is not a Python
trace event for every condition evaluation. The feature must not be treated
as exact statement-level tracing for arbitrary Python syntax.

`extractErrorLine()` prefers the active line for time-limit errors, otherwise
the last traceback entry, then the last textual `line N` match. Generated
line numbers are mapped back to source when available.

### 7.4 Error presentation

Errors use an "Almost there!" lead, localized guidance and an optional
"Check line N" suffix, said once, in the status banner (F-034). The Errors tab
opens with its label counting the error ("Errors · 1", `errorsCount`, in
pomegranate) and holds only a closed Technical details disclosure with the
escaped raw error text; the label returns to "Errors" whenever the panel is
cleared (next run, lesson change, Reset lesson code, Stop, Clear), because
`errorsTabUI()` follows the panel's content. A resolved line receives pomegranate styling (the gutter number on a solid pomegranate chip, F-033 PR 3) and focus. The status banner above the editor carries the heading, guidance and line (GAP-28), with the "Almost there!" lead in bold. While the robot buddy is shown (not hidden or turned off), the banner ends with a small link button, **Ask Robo for a hint** (`.askBuddy`, the robot's chosen name; F-037), that opens Robo's error hints (§4.2). It goes when the banner changes (an edit, a run, a lesson change), and is hidden while the robot is.

| Match, in evaluation order | Guidance category |
| --- | --- |
| `expected ':'` | Missing colon (`friendlyColon`, GAP-48) |
| `invalid syntax` | Python could not read a line: look for a missing colon, bracket or quotation mark (`friendlySyntax`) |
| `indent` | Indentation |
| `attributeerror` | Unknown turtle command |
| `nameerror` | Unknown name / variable / missing quotes |
| `firstchild`, null-property error, drawing-readiness wording | Drawing surface readiness |
| `time` or `limit` | Execution taking too long / reduce loop |
| `stopped by user` | Stopped guidance |
| Otherwise | Generic check-and-retry guidance |

These are substring heuristics, not structured error-code classification.
Some errors may therefore receive broad or misleading advice. Skulpt 1.2.0
reports both a missing colon and a missing indent as `SyntaxError: bad input
on line N`. For that error `badInputHint()` inspects the reported line and the
previous non-blank line: a block header (`for`, `while`, `if`, `elif`, `else`,
`def`, `class`, `try`, `except`, `finally`, `with`) without a trailing colon
gives the colon guidance (`friendlyColon`), and a line not indented past a preceding line that
ends with a colon gives the indentation guidance (GAP-25, fixed by F-006).

### 7.5 Answering input() (F-023)

`input(prompt)` prints the prompt through `sys.stdout` (so it lands in the
Output panel like `print`), then Skulpt calls `inputfun`, which returns a
promise from `askInput(token)`; Skulpt suspends until it settles. While
waiting (`inputWaiting`):

- The Output tab is shown and `#inputRow` appears under the output with a
  labelled field (`dir="auto"`, so Arabic answers display correctly) and an
  Enter button. The field takes focus. The status banner and the polite live
  region say "Waiting for your answer…".
- Stop stays enabled and Run stays disabled. In Step mode the highlighted
  line stays on the `input()` line, and Pause and Next step are disabled.
- Enter or the button submits: the answer is echoed into the output as text
  followed by a newline, the row hides (focus moves to Stop), and the program
  continues. `Sk.execStart` is moved forward by the waiting time, so time
  spent typing does not count toward the run's time limit.
- Stop, and anything that stops a run first (lesson, example, Gallery piece,
  Reset lesson code, Try it, language), rejects the promise through
  `activeInputReject` and hides the row. A stale token rejects at once.

### 7.6 Key, click and timer programs (F-023)

Skulpt 1.2.0 supports `screen.onkey`, `screen.listen`, `screen.onscreenclick`,
`screen.onclick`, `screen.ontimer`, and turtle `onclick` / `onrelease` /
`ondrag` (module-level `turtle.onkey()` and friends do not exist; use a
`Screen()` object). `turtle.done()` / `mainloop()` return at once.

- **Listening.** When the main program finishes for the current token and
  `turtleEventsActive()` finds a key handler, a pending `ontimer`, or any
  screen or global-turtle mouse handler, `startListening()` keeps the run
  alive: `activeRun` stays set (so every F-005 stop-first path and the
  one-run-at-a-time guard apply), Stop stays enabled and Run disabled, the
  banner and Errors text say "Listening for keys and clicks… press Stop to
  end.", and the step bar is hidden. `#target` gets `tabindex="0"`,
  `role="application"` and the localized label "Drawing area, listening for
  keys", with a focus ring. If `listen()` was called it takes focus. Skulpt's
  key listeners sit on `#target`, so keys reach the program only while the
  drawing has focus; arrow keys and space do not scroll the page then.
  Clicking the drawing focuses it.
- **Handlers.** Skulpt calls every Python handler through
  `Sk.misceval.applyAsync`, which `installCallbackGuard()` wraps: a handler
  runs only while the current run is live and, for Python functions, only if
  its `func_globals` is the current run's `Sk.globals`, so handlers from a
  stopped or earlier run never run (GAP-04). Handlers run one at a time, in
  order, like Python's own turtle (Skulpt alone would overlap them, so a
  boundary or score check could interleave). A call is dropped while the same
  handler is already waiting, so holding a key never builds up lag; timers and
  other handlers are never dropped. While listening, each handler
  starts its own time limit (`Sk.execStart` is reset; the run's limit would
  otherwise end a game 45 s after Run), and the Turtle panel refreshes after
  it. In Step mode the main program is stepped as usual; handlers run at
  normal speed (`__tl_step__` returns at once while listening, without
  counting toward the step limit), and the banner adds "Step mode steps
  through your main program; key and click handlers run at normal speed."
- **Ending.** Stop and every stop-first action call `clearTurtleEvents()`
  (remove the screen's key listeners and key-repeat timers, cancel
  `ontimer`, reset screen and global-turtle mouse managers) and
  `endListening()` (remove the focus attributes). `run()` also calls
  `clearTurtleEvents()` for the previous program before configuring Skulpt.
  An error inside a handler goes to `callbackError()`, which ends the run like
  Stop but keeps the drawing and shows the friendly error on the handler's
  line. There is no idle auto-stop.

## 8. Drawing, coordinates, and exports

### 8.1 Drawing surface

`stage` contains Skulpt's `target`, a separate coordinate-overlay canvas, and
a small centered marker. The target is above the coordinate overlay; the
center marker is above both. Overflow is clipped with rounded borders.

With coordinates off, CSS supplies a center-aligned grid at 10 and 100 pixel
intervals. The turtle's intended origin is the center, positive x points
right, and positive y points up. Heading help describes 0 right, 90 up,
180 left, 270 down.

Clear empties target contents and resets error text to the initial
no-errors message. It does not clear the editor/output, change completion,
switch tabs, cancel an active run, or reset zoom/coordinates.
This differs from learner-code calls to `t.clear()` and `t.reset()`.

### 8.2 Zoom

Zoom buttons adjust by 0.1, rounded to one decimal place and clamped to
**0.5-2.5**: 50%-250% in 10-percentage-point increments. Reset returns to 100%.
The label displays the rounded percentage and has `aria-live="polite"`.

Zoom is a center-origin CSS transform on the target and coordinate overlay,
not a change to Python coordinates or Skulpt drawing dimensions. The stage
size stays fixed; enlarged content can be clipped. No pan, wheel zoom, pinch
handler, or fit-to-drawing calculation is implemented.

### 8.3 Coordinate helper

The XY item in the Tools menu (F-025) toggles the `coord-on` stage class and `aria-checked`, updates
the button checkmark, saves its state, and shows a localized toast.
When enabled, it replaces the CSS grid with a device-pixel-ratio-aware overlay:

- Fine lines every 10 units, stronger minor lines every 50 units.
- Numeric labels and intersection dots every 100 units.
- Strong x/y axes, a marked origin labeled `(0, 0)`, and axis labels.
- High-contrast-specific colors.

The overlay redraws on zoom application, coordinate changes, contrast changes,
and window resize. It uses target/stage dimensions and does not alter Python
code.

**Pointer coordinates (F-022).** The "🖱️ Pointer" toggle (`#pointerToggle`,
in the Tools menu, `aria-checked`, saved in `tl.pointer.v1`, off by default) adds
`#stage.pointer-on` (crosshair cursor, `touch-action: none`). While on,
`pointermove`/`pointerdown` over the stage show `#pointerCoords`, an
`aria-hidden` LTR chip reading `(x, y)` in whole turtle units, positioned
next to the pointer (above the finger on touch) and clamped inside the stage.
`stageToTurtle()` maps screen points with `canvas.width / rect.width` of
Skulpt's stretched, zoom-scaled canvas, so it is correct at every zoom level;
`setworldcoordinates()` is not taken into account. The chip hides on
`pointerleave`/`pointercancel`, and on `pointerup` for touch. Updates are
throttled to one per animation frame.

### 8.4 Copy and Python export

Copy attempts `navigator.clipboard.writeText()` and falls back on promise
rejection to selecting the textarea and `document.execCommand("copy")`.
It shows a copied toast. Clipboard permissions and secure-context policy can
affect behavior; fallback success is not checked.

Python export uses a Blob with type `text/x-python`, an object URL, and a
temporary anchor. The filename is the selected lesson's **English** title,
lowercased, with non-ASCII-alphanumeric runs replaced by underscores and edge
underscores removed, plus `.py`; empty names fall back to `turtle_lab.py`.
The content is exactly the editor draft, not a reconstructed starter.
The object URL is revoked after the click. Exporting an example still uses
the selected lesson's filename.

### 8.5 PNG export

Save PNG collects canvas/SVG descendants of the stage **excluding
`coordOverlay`**. If no drawing layers exist, it shows "Run a drawing first."
The output canvas uses stage bounding dimensions multiplied by device pixel
ratio, a white background, and a synthetic green grid every 40 CSS pixels.

Layers are sorted by parsed z-index, positioned from their current bounding
rectangles relative to the stage, and composited. SVG layers are cloned,
serialized, loaded as images, and drawn. The file is named
`turtle-lab-drawing.png` via a PNG data URL.

The export reflects transformed layer geometry, but it is not an exact
screenshot: it omits coordinate axes/labels, the DOM center marker, and CSS
chrome, and its 40-pixel grid differs from the on-screen grid. There is no
whole-drawing/offscreen export or export settings dialog.

## 9. Persistence and initialization contract

All persistence is `localStorage`, scoped by browser origin/storage policy.
There are no cookies, database, network save requests, or cross-device sync
in the app source. Different browser profiles, origins, ports, and
private-browsing contexts need not share data. `file:` storage behavior is
browser-dependent.

| Key | Stored representation | Default / consumer |
| --- | --- | --- |
| `turtleLabLandingLanguage` | `en`, `ar`, or `both` | `both`; landing only; invalid values normalize to `both` |
| `tl.drafts.v1` | JSON object `{ lessonId: code }` (F-007) | `{}`. A lesson with no entry shows its starter; any saved string, including an empty draft, is restored as-is. A draft equal to the starter is removed rather than stored. Non-string values are ignored |
| `tl.projects.v1` | JSON array of `{ id, name, code, created, updated, thumb? }` (F-012) | `[]`. Entries without string `id`/`name`/`code` are ignored; names are cut to 60 characters; `thumb` is kept only if it is a `data:image/png;base64,` URL |
| `tl.code.v1` | Legacy single draft (pre-F-007) | Read only to migrate: if `tl.drafts.v1` is absent, a draft that differs from the current lesson's starter becomes that lesson's draft. Never written or deleted |
| `tl.lesson.v3` | Selected lesson id | First lesson unless the id exists in `lessons` |
| `tl.progress.v3` | JSON array of completed lesson ids | `[]`; only string ids that exist in `lessons` are kept, de-duplicated; unknown ids are dropped on the next save |
| `tl.lesson.v2` | Legacy (pre-F-002) zero-based index | Read only to migrate: if `tl.lesson.v3` is absent, a valid index (0–37) is mapped through `V2_LESSON_IDS` and written to v3. Never written or deleted |
| `tl.progress.v2` | Legacy (pre-F-002) JSON array of indexes | Read only to migrate: if `tl.progress.v3` is absent, valid indexes are mapped through `V2_LESSON_IDS` and written to v3. Never written or deleted |
| `tl.hc.v1` | `true` / `false` strings | Off unless exactly `true` |
| `tl.lang.v1` | `en` / `ar` | `en`; unknown language falls back to English |
| `tl.side.v1` | `1` collapsed / `0` expanded | No longer read since F-033 removed the course sidebar; an existing value is left in place |
| `tl.runMode.v1` | `normal` / `step` | `normal`; any other value falls back to `normal` |
| `tl.stepSpeed.v1` | `900`, `500`, or `200` | `500`; any other value falls back to `500` |
| `tl.zoom.v1` | Numeric scale string | `1`; nonfinite/out-of-range values reset to 1, then rounded/clamped |
| `tl.coords.v1` | `1` on / `0` off | Off unless exactly `1` |
| `tl.pointer.v1` | `1` on / `0` off (F-022) | Off unless exactly `1` |
| `tl.lessonCard.v1` | `open` / `closed` (F-019) | No longer read since F-033 (the lesson strip does not collapse); an existing value is left in place |
| `tl.buddy.v1` | JSON object `{ name, color, antenna, eyes, accessory, quiet, hidden, off, toured, hintsOff, seen, pos }` (F-024; `hintsOff` added by F-037 PR 2, optional, so the version is unchanged) | Defaults: empty name (the localized default Robo / روبو is shown), teal, bulb, round, none, all flags `false`, `seen` `[]`, `pos` `null` (default corner). `sanitizeBuddy()` checks each field on its own: names lose control and bidi characters and are cut to 20 characters; part ids must be known; flags must be booleans; `seen` keeps unique `[a-z0-9-]` strings; `pos` is `{x, y}` with finite numbers clamped to 0–1, else `null`. `toured` is set when the welcome tour is finished, skipped or closed. `quiet` is Quiet mode; `hintsOff` is the Teacher & Parent "may give hints" switch turned off; `seen` lists one-time tips already shown (`first-run`, `first-error`, `level-N`) |

All app reads and writes go through `store.get(key, fallback, validate)` and
`store.set(key, value)` (F-004). Both catch storage exceptions, including a
`localStorage` getter that throws when site data is blocked. A read returns
the fallback when storage fails, the key is absent, or the validator rejects
the value. `store.set` returns `false` on failure. The landing page wraps its
two storage calls in `try`. `tools/check.mjs` rejects any `localStorage` use in
`app.html` outside `store`, and any landing-page call not inside `try`.

`save()` writes immediately and shows a localized Saved prefix plus a local
hour/minute timestamp, or the localized "Not saved" status when the write
fails. Initialization later displays the generic autosave message, or "Not
saved" if any storage call has failed. The first storage failure in a page
session shows one localized toast (8 s) warning that code and progress will be
lost when the page closes; it is not repeated. The status text is refreshed
on the next save, not on a language switch. There is no debounce, revision history, unsaved-change warning,
multi-tab conflict resolution, or storage migration routine.

Invalid stored values are ignored at read time and replaced on the next
write of that key; they are not proactively rewritten. Stored keys and value
formats were not changed by F-004, so no migration was needed. F-002 added the
v3 lesson/progress keys with the one-way, per-key migration from v2 described
above (`migrateV2()`, run once at startup before state is read). v2 keys are kept
for one release so a rollback finds its old data. Before F-004,
an empty draft was overwritten by the starter on the next load, so no stored
empty draft could carry an older meaning.

## 10. Localization and accessibility

### 10.1 Landing language behavior

English, Arabic, and Both toggle visibility of `.en` and `.ar` blocks.
`setLanguageView()` writes `data-view` to `main` and `body`, sets root
`lang`/`dir` to `ar`/`rtl` for Arabic and `en`/`ltr` otherwise, persists the
choice, and updates button `aria-pressed`. Both displays English and Arabic
content together and uses English/LTR document defaults.

Since F-014 the navigation, skip link, "Both" button, highlight chips, footer
links and copyright line use inline `.ui-en` / `.ui-ar` spans: English in the
English and Both views, Arabic in the Arabic view. The combined CTA buttons use
`.en`, a `.sep` " | " separator (shown only in Both) and `.ar`, so each
single-language view shows one language. Elements with `data-aria-ar` get
their Arabic `aria-label` in the Arabic view. Proper names in the credits
(Python, Skulpt, GitHub, MDN, browser names) and Python code stay English.

**Cross-page sync:** the first time the app opens with no saved app language
(`tl.lang.v1`), it adopts the landing choice (`turtleLabLandingLanguage`, read
through `K.landing`): `ar` gives Arabic; `en` or `both` gives English. That
choice is then saved, and after that the two preferences are independent. A
`#lang=` deep link still overrides (F-008).

### 10.2 App language behavior

The app offers only English or Arabic. `applyLang(true)` updates visible UI
strings, direction, lesson content, example selector, docs, progress, and
badges while preserving the editor draft. `T()` falls back in order:
selected DEBUG dictionary, English DEBUG dictionary, selected UI dictionary,
English UI dictionary, then the key itself.

Arabic translates lesson prose, level headings and, since F-014, syntax
categories and explanations (`DOCS_AR`), example names (`EXAMPLE_NAMES_AR`),
the printed sheet and its title, the cursor position, the "Running..." status,
the save status and the language label. Commands, starter code and examples
stay Python (decision D5). Syntax search matches English and Arabic text in
either UI language. On a language switch, the save status, cursor text and
the output/error placeholders are re-rendered in the new language; program
output and error details are not translated. With Arabic selected, the only
English-only UI text left is "XY" (coordinate axes) and the "English"
language option. `tests/localization.spec.js` checks this.

Code, output, and preformatted examples remain LTR in Arabic UI. The editor
gutter moves to the right with matching textarea/highlight padding.

### 10.3 Existing support and limits

Existing support includes semantic buttons/selects/textarea, a labeled code
editor, a screen-reader-only app language label, run-mode/speed labels,
landing skip navigation, visible navigation focus states, rail buttons with
`aria-expanded` and `aria-controls` (F-033), the run-mode radio group, the More and Tools menus (F-025: `role="menu"`, arrow keys, Esc returns focus) with XY and Pointer as `menuitemcheckbox`, hidden decorative/highlight canvases, and
the live zoom label.

High contrast toggles a persisted `body.hc` theme for the app; it is not
available on the landing page. The landing page respects reduced motion for
smooth scrolling and CTA transitions.

Since F-013:

- **Tabs** (learning area and run results) follow the ARIA tablist / tab /
  tabpanel pattern (`setupTabs()`, `syncTabs()`). There are ids,
  `aria-controls`, `aria-selected` and a roving `tabindex`. ArrowLeft and
  ArrowRight move between tabs with automatic activation, mirrored in RTL;
  Home and End jump to the ends. Panels are focusable.
- **Course progress** is a `progressbar` with `aria-valuemin`, `aria-valuemax`,
  `aria-valuenow`, `aria-valuetext` and a localized `aria-label`.
- **Announcements:** the toast is a polite, atomic live region. The `#stepState`
  status region announces run start ("Running your code…"), success, and the
  friendly error text with its line. Stop is announced by its toast.
- **Reduced motion:** `prefers-reduced-motion: reduce` disables CSS
  transitions and animations, and the turtle draws without animation
  (`Sk.TurtleGraphics.animate = false`).
- **Localized accessible names** for the code editor, language picker, example
  picker, zoom controls, result tabs and learning tabs. The lesson picker is
  labelled by its visible label.
- **Contrast:** buttons with the `danger` class use `#c9184a` (white text about
  5.6:1); in high contrast, tags (`.pill`) are white on black.
- Step execution doesn't move focus into the editor (F-010). Tab indents inside
  the editor, and Esc then Tab leaves it (F-009).
- **Robot buddy (F-024):** the robot is a `<button>` with a localized name
  ("Robo, your robot buddy. Open menu"), `aria-haspopup="menu"` and
  `aria-expanded`. Its menu is `role="menu"` with ArrowUp/ArrowDown (wrapping),
  Home/End and Esc (focus returns to the robot). Move robot is the keyboard
  alternative to dragging (WCAG 2.5.7): arrows move 16 px, Shift 64 px, Enter or
  Esc finish and `#buddyLive` announces "Robot moved". The Customize pickers are
  native radio groups; locked parts are disabled radios whose label carries the
  requirement. Names are rendered as text and wrapped in Unicode isolates inside
  sentences. The welcome tour does not move focus on first load (its text is
  announced and the bubble is the next Tab stop after the robot); Replay tour
  moves focus to Next, and focus stays in the bubble from step to step. Esc
  closes the bubble only while focus is in it or on the robot, so Esc then Tab
  in the editor (F-009) never ends the tour. Help (F-037) moves focus into the
  bubble (Another hint, else Open Syntax Help, else ✕), Another hint keeps it
  there, and ✕ or Esc gives it back to the robot; `#buddyLive` reads "Hint i of
  n." and the hint without backticks. What does this line do? (PR 4) focuses
  Open Syntax Help, and `#buddyLive` reads the explanation. Idle moves (blink, a small bob) are short and timer-driven, never an
  always-running animation; reduced motion turns off the bob, wave, bounce and
  dangle.

`tests/a11y.spec.js` runs **axe-core** (`@axe-core/playwright`, dev-only) on
the landing page (all three views) and the app in English and Arabic across
its main states: each tab, high contrast, an error shown, an open dialog, and
Step mode paused. It requires no serious or critical violations. There is still
no formal WCAG conformance claim or manual screen-reader audit.

## 11. Visual, responsive, and print requirements

The visual language is child-friendly: turtle emoji, rounded cards/buttons,
soft sky/mint/yellow accents, gradients, shadows, readable headings, dark
monospace editing/output areas, and encouraging feedback. No image assets
or official technology logos are used.

### 11.1 Landing page

The content shell has a maximum width of 1180px. Desktop uses a sticky,
translucent header, multi-column hero/content grids, and smooth anchors
with a 96px section scroll margin.

| Breakpoint | Effective adjustments |
| --- | --- |
| Width <= 1040px | Wrapped header; navigation below controls; hero, split layouts, and all content grids become single-column; footer stacks |
| Width <= 640px | Narrower margins, less section padding, hidden brand tagline, full-width language controls and CTA buttons, horizontally scrolling no-wrap navigation, simplified step-card spacing |

### 11.2 App

F-033 (Girih workbench) replaced the earlier grid, sidebar and Learning Area
layout. Its rules are one block at the end of the `<style>` element; the
rules for the removed structure were deleted with it. Later CSS blocks still
override earlier ones, so read the cascade before changing dimensions.

Palette (F-033): an indigo ramp from `#070a1f` to `#f4f5fb` (`--g-950` to
`--g-50`); the frame `#1b2160`; the code board `#0f1433`; turquoise `#14b8a6`
for Run (ink text `#070a1f`); saffron `#f5a524` for the challenge and the
current level; pomegranate `#d6365c` for errors. Tints used more than once are tokens too (`--g-wash`, `--g-gutter`, `--g-grid-major`, `--g-run-wash`, `--g-run-edge`, `--g-saffron-glow`, `--g-saffron-done-ink`, `--g-pom-edge`; GAP-50). The older names (`--bg`,
`--brand`, `--accent`, `--danger`, `--line`, `--violet`, `--muted`) map onto
these, so older components follow. Fonts: Readex Pro (interface, Latin and
Arabic) and JetBrains Mono (code), self-hosted in `assets/fonts/` with
`font-display: swap`.

| Width | Effective layout |
| --- | --- |
| Above 1180px | 56px header across; 76px rail fixed on the start side; the work area is `100dvh - 56px` high (600px minimum): lesson bar (68px), lesson strip, then the workbench with the code panel `minmax(0,560px)` and the drawing panel taking the rest, both at full height |
| 861-1180px | 64px icon-only rail; tagline beside the name; code and drawing `1fr 1fr`; smaller rosettes; the save status is hidden |
| <= 860px | F-033 PR 2: a 48px header and the indigo lesson bar (two rows, only the current rosette); one column in the order of the loop: strip (without More about this lesson), the code (200px, 13px text, 20px lines), the Run row and status banner under it, the drawing (340px, controls over the paper), then Output and Errors as their own card. `phoneLayout()` moves the Run and step rows after the code and the results after the drawing, so the focus order matches, and moves them back above 860px. The rail is a 64px bar of three items fixed along the bottom (z-index 30, so the More menu opens over a panel); side panels cover the screen above it. At 380px and below the Run row and drawing controls tighten to stay on one row |

Syntax colours (F-035): `renderHighlights()` writes one `.codeLineHL` row per line with `pyColor()` of that line (a one-line scanner: comments, single-line strings, numbers, keywords, builtins; all escaped), behind the textarea, whose text is transparent; both turn ligatures off so the glyphs match, and the layer is clipped at the gutter. The layer is `aria-hidden`.

The code board fills its panel's height between the toolbar and the results,
with 16px monospace text, 24.8px line height, 15px top padding, and a 56px
gutter allowance shared by text/gutter/highlights. Output/error panels are
64px to 150px high. The drawing stage fills its panel (280px minimum); the
graph paper is drawn by the stage background and centred on the start point.

Skulpt sizes its canvases from the stage when a run starts. They keep that
size and are centred in `#target`, so a later change in the stage's size crops
or pads the paper instead of stretching the drawing. The New output chip and
the open Turtle list float over the paper and never change the stage's size;
the success nudge takes the place of the More link in the lesson strip, so a
run does not move the workbench.

Side panels are `position: fixed` under the header next to the rail (z-index
26, backdrop 25, rail 27, header 28, menus 30). The robot buddy (F-024) is
`position: fixed` (z-index 40, the toast 50, dialogs in the top layer): 64×72
px at the bottom of the rail above High contrast (52×58 px at 1180px and
below; 10px from the end edge above the bottom bar on phones). A dragged
position is stored as a fraction of the space the robot can move in, so it
stays fully inside the window after a resize.

Print styles hide the header, rail, work area, panels and footer, then show the
separate syntax sheet. The robot buddy, its menu and bubble are hidden too.
Interactive screen and print layouts are different deliverables.

## 12. Technical organization and operating constraints

### 12.1 Source map for agents

Line ranges refer to the reviewed baseline and will drift after edits.
Function/constant names are better long-term search anchors.

| Source surface | Baseline location / symbols |
| --- | --- |
| Landing styling and language visibility | `index.html` styles, lines 10-795 |
| Landing structure/content | `index.html` lines 798-1303 |
| Landing behavior | `setLanguageView`, `savedView`, year update, lines 1305-1339 |
| App styling and successive overrides | `app.html` lines 8-1248 |
| App markup and accessible control IDs | `app.html` lines 1250-1260 |
| Content and storage keys | `DEFAULT_CODE`, `lessons`, `LESSON_AR`, `LEVEL_AR`, `docs`, `extraDocs`, `examples`, `K`, lines 1262-1274 |
| Localization dictionaries | `I18N`, `DEBUG_I18N`, lines 1275-1282 |
| DOM/state/utilities | `store`, `isIndex`, `oneOf` (after `K`), `$`, `E`, `safeParse`, limit constants, state, `esc`, `toast`, `storageWarn`, `tab`, `runTab`, `T`, lines 1283-1292 |
| Debugger/highlights/instrumentation | `updateDebugControls`, `lineExplanation`, `renderEditorLines`, `instrumentCode`, `extractErrorLine`, `installStepBuiltin`, lines 1294-1308 |
| Localization and learning UI | `applyLang`, `buildLessons`, `buildExamples`, `buildDocs`, `loadLesson`, lines 1309-1315 |
| Gallery (F-021) | `gallery`, `GALLERY_AR` (content); `galleryData`, `galleryIndex`, `remixHtml`, `buildGallery`, `openGallery`, `galleryClick`; thumbnails in `assets/gallery/` from `tools/gallery-thumbs.mjs` |
| Saving/progression/badges | `save`, `cursor`, `progressUI`, `complete`, `badges`, `resetProgress`, lines 1316-1322; ids and migration: `V2_LESSON_IDS`, `lessonIndex`, `lessonId`, `migrateV2` |
| Drawing/zoom/coordinates | `resetCanvas`, `clampZoom`, `applyZoom`, `drawCoordinateOverlay`, `applyCoordinates`, `clearDrawing`, `stageToTurtle`, `applyPointer`, `togglePointer`, `renderTurtles`, `clearTurtles` (F-022), lines 1323-1332 |
| Python lifecycle and errors | `output`, `builtinRead`, `nextFrame`, `run`, `friendly`, `stop`, `setRun`, lines 1333-1341 |
| Robot buddy (F-024) | `BUDDY_SVG`, `BUDDY_PARTS`, `BUDDY_DEFAULT`, `sanitizeBuddy`, `loadBuddy`, `saveBuddy`, `effectiveBuddy`, `renderBuddy`, `buddyUI`, `buddySay`, `buddyHush`, `buddyClose`, `buddyBusy`, `buddySpot`, `buddyHop`, `buddyHome`, `buddyHomeRect`, `buddyFollow`, `buddyEvent`, `buddyDrain`, `buddyTip`, `buddyTipHop`, `buddySeen`, `buddyIdleWatch`, `buddyQuietToggle`, `TOUR`, `tourStep`, `tourAction`, `startTour`, `endTour`, `maybeStartTour`, `buddyMenu`, `buddyApplyPos`, `buddySetPx`, `buddyDown`/`buddyDragMove`/`buddyUp` (drag), `buddyMoveStart`/`buddyMoveEnd`/`buddyKey` (keyboard move), `buddyCustomize`, `buddyDialogDone`, `buddyTeacher`, `buddyBind`, `buddyInit` (just before `init`) |
| Robo helps (F-037) | `helpErr`, `helpRanOk`, `helpAt`, `helpOn`, `HELP_COLORS`, `HELP_CMDS`, `editDist`, `buddyRich`, `askBuddyLink`, `helpForget`, `helpFix`, `helpLadder`, `helpShow`, `helpOpen`, `helpMore`, `helpDocsOpen`, `helpFails`, `helpOffered`, `helpOffer`, `helpOfferShow`, `buddyHints`; PR 4: `lineOn`, `LINE_BARE`, `LINE_NAMED`, `LINE_TARGET`, `LINE_ALL_ARGS`, `lineCode`, `lineArgs`, `lineFirst`, `lineExplain`, `lineShow`, `lineOpen`, and `lineWords` in `I18N`; `friendly()` records `helpErr`; `buddyTip("runOk")` cheers a fix (`tipFixed`) |
| Turtle readout (F-036) | `turtlesNow`, `turtleReadout`, `renderTurtles`, `clearTurtles` |
| Syntax colours (F-035) | `pyColor`, `PY_KW`, `PY_BI`, `renderHighlights` |
| The error said once (F-034) | `errorsTabUI` (Errors label from the panel's content, kept current by a `MutationObserver` on `#err`), `friendly()` |
| Girih workbench (F-033) | `rosettesUI`, `kitePath`, `KITE`, `freshDone` (rosettes); `PANELS`, `panelOpen`, `panelOf`, `navUI`, `openPanel`, `closePanel`, `togglePanel`, `openLearnTab` (side panels); `PHONE`, `phoneLayout`, `showWork`, `moreMenuClick`, `phoneNavUI`, `toggleHc` (phones); `stepLesson`, `sizeLessonSelect` (lesson bar); `modeUI`, `setMode` (run-mode switch); fonts in `assets/fonts/` (`FONTS` in `tools/build-offline.mjs`) |
| Export/integration/startup | `copyCode`, `py`, `imgFromSvg`, `png`, `bind`, `init`, lines 1342-1348 |
| Offline bundle generation | `tools/build-offline.mjs` (`LIBS`, `offlineHtml`); output in `offline/` |

`E` caches key DOM elements. Script-level state holds the current lesson,
completion set, run token/cancellation state, step timer/map/count,
highlight state, zoom, coordinate visibility, and language. Handlers mutate
the DOM directly. This is not a component architecture with a centralized
reactive store.

### 12.2 Hosting and local operation

The tracked implementation has two HTML pages, README, and MIT license;
there is no build pipeline, application server, API configuration, or service
worker. A `package.json` exists for dev-only tooling (the Playwright test
suite in `tests/`, run with `npm test`); the site never requires `npm install`. README's suggested `assets/` and
`images/` structure is not the current implementation.

Content editing has a dev-only helper, `node tools/content.mjs` (F-017). `extract`
writes the content arrays to a git-ignored `content/` folder as pretty JSON.
`check` validates them. `inject` writes them back as single-line literals in the
exact existing format, so an unedited round trip is byte-identical. Invalid
JSON, misaligned Arabic arrays, missing lesson fields, levels without Arabic,
bad or duplicate ids, and invalid gallery pieces (unknown lesson ids or levels,
not 2–3 remix ideas), and invalid lesson `hints` (not 2–3 strings, an unpaired
backtick, or Arabic hints that are missing, a different number, or show
different code; F-037) abort `inject` with `app.html` unchanged; `check.mjs`
runs the same hint checks. The site never
needs this tool.

The only build-like step is `node tools/build-offline.mjs`, which generates
`offline/`: `offline/app.html` (a copy of `app.html` with a banner, its `index.html` links pointed at the published site),
`offline/assets/libs/` (a copy of the vendored Skulpt 1.2.0 files and license
from `assets/libs/`, SHA-256 verified), `offline/assets/gallery/` (a copy of
the Gallery thumbnails), and `offline/README.txt`. The folder can be copied
and opened by double-clicking `offline/app.html` with no network access.
`tools/check.mjs` fails if `offline/app.html` is stale, a library hash
differs, or a Gallery thumbnail is missing, orphaned or not copied. Because browser storage is per origin, the offline copy (a `file://`
origin) does not share progress or drafts with the hosted site.

Open `index.html` directly for a basic entry point, or serve the repository
using a local static HTTP server such as `python -m http.server 8000`, then
open `http://localhost:8000`. HTTPS/localhost is preferable for Clipboard API
behavior. Static hosting must preserve both relative page paths.

JavaScript is required for the coding environment and dynamic language
controls. The hosted `app.html` needs no CDN access: it loads Skulpt from
`assets/libs/` and uses the CDN only as a fallback (§7.1). Use without any
network is supported through the generated `offline/` bundle, or by opening a
copy of the repository. There is no service worker or installable PWA.

Modern browser features include async functions, promises, optional chaining,
`matchAll`, Set, Blob/object URLs, SVG serialization, Canvas 2D, CSS grid,
CSS variables, clamp/min, and dynamic viewport units. Recommended browser
names on the landing page are not a verified version-support matrix.

### 12.3 Privacy, trust, and licensing

The source defines no account system, telemetry pipeline, tracking pixel,
or backend submission of code. Code/progress remain in local storage unless
the user copies or exports them. Shared-device users therefore share the
same draft and completion history in the same browser context.

CDN script requests still contact a third party, and those scripts execute
in the page context. With the vendored files present, the app makes no third-party requests. The
CDN fallback uses SRI. The vendored copies in `assets/libs/` and
`offline/assets/libs/` are checked against pinned SHA-256 hashes by the build
and `tools/check.mjs`. No CSP configuration or network-isolation mechanism is
declared.
Client-side execution is not a claim of a hardened sandbox or a
children's-privacy compliance assessment. Evaluate runtime capabilities
before adding untrusted-code sharing or classroom management.

Dynamic lesson/doc/error HTML generally uses `esc()` for text interpolation;
print output uses `textContent`. Preserve these rendering boundaries.
Do not replace them with raw HTML insertion for learner input.

Project code is MIT-licensed, copyright 2026 sa-ala. Skulpt and other
third-party material retain their own licensing obligations. Credits state
no official affiliation with Python, the PSF, Skulpt, or Pyodide; Pyodide is
mentioned for disclaimer purposes, not used as the runtime.

## 13. Known limitations and enhancement decision points

The following are source-derived observations, not fixes made by this
documentation change. Browser-dependent effects must be reproduced before
filing or implementing a fix.

| ID | Observation | Impact / decision for future work |
| --- | --- | --- |
| GAP-01 | **Fixed by F-007 and F-012.** Drafts are kept per lesson; examples, Try it and Reset lesson code ask before replacing edited code; named projects can be saved | There is still no undo history beyond the editor's own Ctrl+Z |
| GAP-02 | **Fixed by F-004.** Empty drafts are preserved; lesson, progress, mode, speed, zoom and language are validated on read (§9) | Covered by `tests/storage.spec.js` |
| GAP-03 | **Fixed by F-004.** Storage failures are caught; the app keeps working, warns once, and shows "Not saved" (§9) | No retry or export fallback; see F-016 for progress export |
| GAP-04 | **Mostly fixed by F-005 and F-023.** `run()` ignores calls while a run is active (keyboard included). Turtle event handlers are removed on Stop and before each run, and the `applyAsync` guard runs only the current run's handlers (§7.6). Remaining: Stop is still cooperative (no worker termination) and Skulpt state is global. In testing, a stopped program printed nothing after a new run started, but isolation is not guaranteed | True isolation would need a worker or per-run interpreter |
| GAP-05 | **Partly fixed by F-005.** Lesson switching, examples, Reset lesson code, Try it and language changes stop an active run first. Editing and Clear remain usable during a run by design | Revisit with F-010 if the debugger needs a locked editor |
| GAP-06 | **Fixed by F-005.** Stop rejects the pending step suspension, so the stopped run settles and no timer or promise is left behind | Covered by `tests/run-lifecycle.spec.js` |
| GAP-07 | **Fixed by F-005.** Stop's delayed target reset only runs if no newer run has started | Covered by `tests/run-lifecycle.spec.js` |
| GAP-08 | Source rewriting is not parser-aware across all Python syntax, notably multiline/triple-quoted strings and decorator relationships | Compare Normal and Step semantics before broadening supported Python constructs |
| GAP-09 | **Fixed by F-006.** `lineExplanation()` checks `print(` before the generic function-call rule | Covered by `tests/fixes.spec.js` |
| GAP-10 | **Fixed by F-006.** Debug Help names the current-line colour in both languages: green, then orange since F-033 PR 3 made the highlight saffron | Copy-only change; colors unchanged |
| GAP-11 | **Fixed by F-006.** Syntax Help Try it clears highlights and resets the status, like the example selector | Covered by `tests/fixes.spec.js` |
| GAP-12 | **Fixed by F-006.** Copy uses the `execCommand` fallback when the Clipboard API is absent or rejects, and the toast reports the real result ("Code copied." or the localized `copyFailed`) | Covered by `tests/fixes.spec.js` |
| GAP-13 | **Fixed by F-006.** PNG export counts layers that fail to draw: some failed → saves and shows the localized partial-save toast; all failed (or the canvas cannot be exported) → no download and a failure toast | Covered by `tests/fixes.spec.js` |
| GAP-14 | PNG omits coordinates and uses a different grid; it captures the stage viewport rather than complete artwork | Decide whether export should preserve visual overlays, be clean artwork, or offer both |
| GAP-15 | Resize redraws the overlay, not existing Skulpt dimensions | Verify coordinate/drawing alignment after orientation or layout changes |
| GAP-16 | **Fixed by F-014.** Landing navigation, chips, footer, CTA buttons and accessible names follow the view; app syntax help and example names are translated (D5: code stays English) | Proper names in credits stay English |
| GAP-17 | **Fixed by F-006.** English How It Works cards carry `.en`, so the Arabic-only view shows exactly the three Arabic cards | Covered by `tests/fixes.spec.js` |
| GAP-18 | **Fixed by F-006.** The Arabic whole-body font rule targets `body[data-view="ar"]` and now applies | Covered by `tests/fixes.spec.js` |
| GAP-19 | **Fixed by F-013 and F-014.** ARIA labels, cursor wording, print heading, status texts and the language label are localized and re-translated on switch | — |
| GAP-20 | Completion is self-declared (unchecked). **Positional part fixed by F-002:** progress, saved lesson and badges use stable lesson ids, with a migration from v2 indexes | Unchecked completion is by design (D3); see F-011 for optional checks |
| GAP-21 | Some teacher notes use old numbering; several early starters introduce loops before the formal loops level | Review pedagogy separately from fixing runtime behavior |
| GAP-22 | **Fixed by F-009 and F-013.** Tab escape, ARIA tabs, progressbar, live announcements, reduced motion, localized labels and contrast fixes; axe-core reports no serious or critical issues | No manual screen-reader audit or WCAG conformance claim yet |
| GAP-23 | No verified browser matrix or performance budgets. Automated Chromium smoke tests and CI were added by F-001 (`tests/`, `npm test`) | Extend coverage per §14; add other browsers or budgets only with explicit scope |
| GAP-25 | **Fixed by F-006.** `badInputHint()` maps Skulpt's `bad input` error to the colon or indentation guidance from the source lines | Lessons 13/14 show their specific guidance; covered by `tests/app.spec.js` |
| GAP-26 | **Fixed by F-006.** Below 860 px the single-column app grid used `1fr`, which cannot shrink below its content, so the page was wider than phone screens (508 px of content at 420 px in English, 457 px in Arabic) | Grid now uses `minmax(0,1fr)`; covered by `tests/fixes.spec.js` |
| GAP-24 | **Fixed by F-003.** Skulpt is vendored in `assets/libs/` with an SRI-checked CDN fallback, a loading state and a Retry control | Dependency failure is detected on Run; classroom/offline reliability needs explicit scope |
| GAP-27 | **Fixed.** No `:disabled` style existed, so disabled buttons looked enabled (Stop stayed bright red while idle) | Disabled buttons and selects are dimmed with a not-allowed cursor; `tests/fixes.spec.js` |
| GAP-28 | **Fixed.** With a known error line, the status banner said only "Almost there! Check line N."; the guidance was in the Errors tab, often below the fold | `errorLine(n, m)` now includes the friendly message in both languages; `tests/fixes.spec.js` |
| GAP-29 | **Fixed.** The zoom reset button showed "100%" next to the zoom label, so the percentage appeared twice | The button reads a word (`zoomResetShort`; since F-030 "↺ Zoom" / "↺ التكبير", so it is not a second "Reset", and disabled at 100%); `tests/fixes.spec.js` |
| GAP-30 | **Fixed.** Long lesson titles widened the sidebar grid, so the lesson select and Reset progress overflowed the sidebar | `.controls` uses `minmax(0, 1fr)`; `tests/fixes.spec.js` at 1440 and 900 px |
| GAP-31 | **Fixed.** In high contrast, sidebar lesson numbers were light on a light circle | `body.hc .num` is white on black; the toast gets a white border; `tests/fixes.spec.js` |
| GAP-32 | **Open.** In a heavily loaded parallel test run, a Step-mode run with a 1 ms step delay (test-only; the UI's fastest is 200 ms) sometimes stalls inside a turtle call and never finishes, with no error (lessons 43 and 46). It never happens when the test runs alone | Not reproduced by learners. `tests/curriculum.spec.js` retries those tests twice; investigate Skulpt turtle animation suspensions in Step mode before removing the retry |
| GAP-33 | **Fixed.** In Arabic (RTL) the sidebar lesson number circles touched the title, because `.num` used `margin-right` | `.num` uses `margin-inline-end`; `tests/fixes.spec.js` in both languages |
| GAP-34 | **Fixed.** On the first error the robot buddy's tip covered the error banner and the first code lines, and the robot sat on the gutter beside the red line. A tip without buttons also kept the previous tip's button (for example **Try it on** inside the error tip), because `.buddyActions` had no `[hidden]` rule. The tip said the message was *under* the code; it is above | The error tip names areas to keep clear (`#debugInfo`, `.editwrap`): the robot hops beside the editor at the error line's height or stays home, and the bubble takes the spot that covers the least of them and not the robot (`buddyAvoid`, `buddyCover`, `buddyTargetRect`). `.buddyActions[hidden]` is hidden and `buddySay` clears old buttons. Copy says "above" / "فوق". `tests/fixes.spec.js` at 1440 px in both languages, 1280 px and 800 px |
| GAP-36 | **Fixed.** In Arabic the line numbers sat on the right of the left-to-right code board, and in both languages they were flush left against the board's edge with a wide gap before the code (DESIGN.md: the code board, its rail and output stay LTR) | `.editwrap .rail` stays on the left in both directions, right-aligned with 12 px before the code; the textarea and highlight padding are the LTR values in Arabic. `tests/fixes.spec.js` |
| GAP-37 | **Fixed.** The collapsed sidebar at 861-1180 px was a bare ▶ (the Run symbol) named only by the arrow, and in Arabic the open sidebar's ◀ pointed away from its edge | Collapsed shows 📚 named "Show lessons"; open shows ◀ (▶ in Arabic) named "Hide lessons" (`aria-label` and `title`). `tests/fixes.spec.js` |
| GAP-38 | **Fixed.** In the Arabic missing-colon message the quoted `:` was reordered around its backticks by the bidi algorithm | The fragment is wrapped in LRI/PDI (U+2066/U+2069). `tests/fixes.spec.js` |
| GAP-40 | **Fixed.** Robo's congratulation offered its own **Next lesson →** (F-027). It stayed up after the learner used the card's Next, and pressing it then skipped a lesson (2 to 3) | Robo's tip has no Next; the card owns moving on, and a lesson change closes Robo's tip. `tests/next-lesson.spec.js` |
| GAP-42 | **Fixed.** In high contrast the progress track was light, so 0/51 read as a full bar; the High contrast toggle had no on state; Clear, Tools and the Learning Area More had no visible edge on the dark trays | Dark track with a white edge; the toggle is `aria-pressed` and an inverted white pill when on (`hcUI()`); those pills get a 2 px white border. `tests/fixes.spec.js` |
| GAP-43 | **Fixed.** "No errors. The turtle understood your code!" sat on the error-pink Errors panel | The panel is neutral (Pill Wash) and berry only when it holds an error (`.err:has(h3)` for a friendly error, `:has(button)` for Python failing to load). `tests/fixes.spec.js` |
| GAP-44 | **Fixed.** The paused banner read "Paused before line N … Python is reading this instruction", which contradicts itself; the Ctrl+Enter hint showed on touch screens | "Paused. Line N runs next: …" (`pausedLine`); the hint is hidden under `(hover: none) and (pointer: coarse)`. `tests/fixes.spec.js` |
| GAP-45 | **Fixed.** The collapsed lesson rail (861-1180 px) was a bare 📚 | The button shows 📚 with a small visible "Lessons" / "الدروس" (`lessonsWord`). `tests/fixes.spec.js` |
| GAP-50 | **Fixed.** Drift left after F-033, found while documenting it: eight tints reused as raw hex in the F-033 block, and old-palette colours still rendering (the #eef4ff wash on Gallery level pills, Syntax Help tags and menu and level hovers, the old #101827 code background in Syntax Help, and Robo's old navy outline once moved off his dock) | Named tokens (`--g-wash`, `--g-gutter`, `--g-grid-major`, `--g-run-wash`, `--g-run-edge`, `--g-saffron-glow`, `--g-saffron-done-ink`, `--g-pom-edge`) and indigo replacements; covered by `tests/fixes.spec.js`, which scans every panel and Robo off the dock for old-palette colours. Robo's own body colour stays his |
| GAP-47 | **Fixed.** Stop was shown as an error (pomegranate banner, Errors tab, "try a smaller loop") and erased the drawing 150 ms later | Stop is neutral, stays on Output and keeps the drawing; covered by `tests/fixes.spec.js` (Normal and Step) |
| GAP-48 | **Fixed.** Error copy hedged ("expected a colon or found syntax it could not read") and showed literal backticks, in both languages; lesson 13's Arabic topic ended in a stray colon | A missing colon has its own message (`friendlyColon`); `code` spans render as `<code>` in the banner and the Errors tab and are not read out; the topic says "missing colon"; covered by `tests/fixes.spec.js` |
| GAP-49 | **Fixed.** The welcome tour highlighted nothing and ended scrolled down with focus on the page | Each step rings its area; ending from the bubble returns to the top with Run focused; covered by `tests/fixes.spec.js` |
| GAP-46 | **Fixed.** Drift left after GAP-39: a generic green (`rgba(34,197,94,.16)`) on the current gutter line, `.sub` at .92rem and the Variables list at .9rem | Turtle Green at 22%, and both at the .86rem label size. `tests/fixes.spec.js` |
| GAP-41 | **Fixed.** A new lesson opened with the previous lesson's drawing on the paper (no start arrow) and its Output and Errors; F-027's Next made lesson changes frequent, so the leftover read as a broken starter | A lesson change (dropdown, sidebar, Next, Gallery chip, deep link) clears the drawing, Output, Errors and status (`lessonFresh()`); a language switch keeps them. `tests/fixes.spec.js` |
| GAP-39 | **Fixed.** Design-token drift found by the detector: card titles (`.box h3`) at the browser's 18.7 px, larger than panel headings; off-palette colours (start arrow `#10b981`, Step blue `#2775d1`, earned badge `#06d6a0`, new-output dot `#e11d48`, status text `#23435e`, warn text `#3b2a00`); near-duplicate sizes (.9, .92, .95, 1.15rem) and 10 px field radii; a lone last word on phones | Fixed where each value is declared: Turtle Green, Lab Violet and Navy Ink for the colours; 1rem titles and status, a 1.05rem dialog heading, a .86rem footer; the 14 px field radius for the name and answer fields. An appended rule sets `.box h3` to 1rem and `text-wrap: pretty` on paragraphs and list items. The disabled Stop greys stay (documented in DESIGN.md). `tests/fixes.spec.js` |
| GAP-35 | **Fixed.** `.primary` buttons (Run, dialog confirms, I did it!, New project, Robo's Save, Next and Try it on) had white text on the green gradient: 3.1:1 to 1.9:1, and 1.6:1 on the high-contrast neon green. axe skips text on gradients, so it was not reported | `.primary` text is Navy Ink `#14213d` (5.2:1 to 8.3:1), black in high contrast (12.8:1); the gradient is unchanged. `tests/fixes.spec.js` checks every primary button against each gradient color in both themes |

## 14. Test-planning reference

This section is a coverage map for test plans. The automated suite in
`tests/` (F-001, F-004) currently covers persistence resilience (storage
denial/quota, malformed values for every key, empty draft), landing languages, first app load, every
lesson starter and example, teaching errors, step execution and Stop, Arabic
localization, progress, and the offline bundle; the remaining rows are not
yet automated. Separate existing behavior from proposed fixes
for the limitations above.

| Area / requirement | Minimum observable checks |
| --- | --- |
| Landing navigation | Every internal anchor resolves; all app CTAs reach `app.html`; external references use correct URLs/new-tab isolation; preview CTA opens the Square example (covered by `tests/deep-links.spec.js`) |
| Landing languages | Clean default Both; English/Arabic/Both visibility, root direction/language, pressed states, reload persistence, invalid preference normalization; inspect GAP-17/18 |
| First app load / resume | Clean defaults, 51 selectable lessons, 13 headings, 7 badges, 13 examples, 25 docs, 12 gallery pieces; restore draft/lesson/preferences; drawing/results not persisted |
| Lesson content | Matching titles/metadata/prose/starter on sidebar and selector changes; no automatic run/advance; complete lesson overlays in both languages |
| Teaching errors | Lesson 13 missing colon and lesson 14 indentation fail intentionally; corrected versions draw the square |
| Code editing | Immediate storage write, gutter line count, caret line/column, scroll alignment, four-space Tab replacement, reset behavior, no implicit outdent |
| Code replacement | All 13 examples and 25 Try it samples replace/save draft without lesson navigation; reset restores current starter; identify stale highlight case |
| Gallery (F-021) | Every piece opens and runs; card content in both languages; overwrite dialog; lesson chips; Step tip and Stop; stop-then-run; `#gallery=` links; thumbnails online and offline (covered by `tests/gallery.spec.js`, `tests/offline.spec.js`) |
| Normal execution | First line, square, loops, conditionals, functions, lists, multiple turtles, print output, empty/whitespace fallback; success does not grant completion |
| Step execution | Delays 900/500/200ms, speed control hidden in Normal, control disabling, original-line mapping, multiline expressions, repeated body highlights, focus/scroll behavior |
| Execution boundaries | Configured 45000/900000ms limits and 6000 callbacks; callback 6001 errors; measure actual behavior with deterministic fixtures and tolerances rather than hard wall-clock assumptions |
| Error handling | Syntax/indent/name/attribute/time/default categories, expandable escaped raw details, red source-line mapping, CDN failure, missing drawing target |
| Cancellation / concurrency | Stop during drawing and step delay, rerun after stop, repeated keyboard Run, clear/reset/lesson/language changes during run; inspect token/timer races |
| Drawing clear | Clears target/error text but preserves code, output, selection, progress, zoom and coordinates |
| Zoom boundaries | Repeated decrement/increment clamps at 50%/250%, intermediate 10-point changes, reset 100%, persistence, centered overlay/drawing alignment |
| Coordinates | Off/on state/ARIA, origin and sign conventions, 10/50/100 spacing, high contrast, zoom, resize, pixel ratios 1 and 2 |
| Progress | Self-complete without running; no duplicate stars; all 51 => 51 stars/100%; each badge's OR condition, reset confirm/cancel, retained draft/preferences |
| Syntax search | Empty query, mixed case, whitespace trim, matching category/command/explanation, example-only text excluded, no-match text, Arabic query limitations |
| Export | Exact draft in .py with English-derived filename; clipboard permitted/rejected/absent; PNG no-layer guard, canvas/SVG layers, grid/overlay contract, zoom and DPR |
| Localization | LTR code/output in RTL layout, right gutter, translated lesson panels and controls, preserved draft, independent landing/app preferences, known untranslated strings |
| Responsive layout | Widths around 640/860/1040/1180 boundaries, collapsed/expanded sidebar, narrow screens, long code/content, orientation changes, print-only sheet |
| Accessibility | Keyboard/focus traversal, Tab escape behavior, ARIA state correctness, screen-reader labels/status, zoom announcement, contrast, reduced motion, print readability |
| Robo placement (F-032) | Level welcome off the lesson card; phone first-error bubble off Mark challenge done; a passing tip closes within 2 s of an edit or Run, a tip with Try it on stays; tucks over the code in Arabic at 800 px, comes back on focus and with its menu, not at 1280 px on load, never when placed (covered by `tests/buddy.spec.js`) |
| Completion moment (F-031) | Win line in both languages as a status region and not in the toast, cleared on lesson change and not shown again on return, filled from the Challenges tab too; star burst removed after it plays, none and no pop with reduced motion; Robo's Try it on secondary with only Run and Next primary; toast colors in light and high contrast (covered by `tests/completion.spec.js`) |
| Fewer choices (F-030) | One success message per run (nudge or banner), Output only from the program, the Challenges tab's Mark challenge done and no "I did it!", the zoom reset label and disabled state in both languages, five visible tabs, More menu by mouse and keyboard with the opened tab selected and focused, Esc and print (covered by `tests/fewer-choices.spec.js`) |
| Next lesson (F-027) | Next hidden until done, label from the next lesson in both languages, opens it with focus on the code and an announcement, shown after reload and relabeled on a language switch, Gallery after the last lesson, Robo's tip without a Next (only Try it on for a badge) and closed by the card's Next (GAP-40), axe (covered by `tests/next-lesson.spec.js`, `tests/a11y.spec.js`) |
| Robo stays clear (F-028) | Every tour step at 1280 and 1024 px in both languages clear of the drawing, code and toolbars, bubble off the step's target; first-run tip from the dock with its bubble off the drawing toolbar at 1440, 1024 and 800 px (covered by `tests/buddy.spec.js`, GAP-34 in `tests/fixes.spec.js`) |
| Step status (F-029) | Paused banner and hint while paused in both languages, still paused after Next step, running after Continue; Variables under the code without pushing it down; high contrast; axe while paused (covered by `tests/step-debugger.spec.js`, `tests/a11y.spec.js`) |
| Phone and tablet flow (F-026, F-033) | Lesson picker, All lessons and Run on the first screen at 390 and 800 px in both languages; a stored sidebar value ignored; the phone order (code, Run row, drawing with the turtle's start above the bottom bar, Output), one Run row, no horizontal scroll and a matching focus order; no scroll after a run, an error or `input()`; the layout moving back above 860 px; the three-item bottom bar, the More menu (keyboard, panels, focus back to More, High contrast) and Code and drawing (closes the panel, code to the top, instant with reduced motion); code beside drawing at 1024 px; axe at 390 px (lesson list, More menu after a run) and 1024 px (covered by `tests/responsive.spec.js`, `tests/a11y.spec.js`) |
| Calmer first screen (F-025) | Header at most 72 px and one-row drawing controls at 1280 and 1440 px in both languages; Copy, Export, XY, Pointer and Save PNG from the More and Tools menus; XY/Pointer `aria-checked`, persistence and the Tools indicator in both languages; menu keyboard, Esc focus return, one menu at a time with the robot menu, closed by a click outside, Tab, a run or a language switch; menus inside the viewport at 390, 800 and 1280 px; print; axe with each menu open (covered by `tests/toolbars.spec.js`, `tests/a11y.spec.js`) |
| Girih workbench (F-033) | At 1440/1280/1024 px in both languages the frame, lesson bar, whole code board and drawing fit the window and the paper fills its pane; each rail button opens its panel (tabs, title, focus) and Esc, close, a second press and the backdrop close it; rosettes (one petal per lesson, progress, reload, reset); previous/next; choosing a lesson in the panel; the run-mode radio group; Run and frame colours; same-origin fonts; Robo in the rail (`tests/workbench.spec.js`) |
| Robot buddy (F-024) | Dock side per language, menu by mouse and keyboard, Customize preview/Save/Cancel, plain-text names and default per language, badge unlocks and reset behavior, malformed `tl.buddy.v1`, drag with click threshold and persistence, clamping on resize, keyboard move, Return to corner, Hide and the Teacher switch, print, axe with menu/dialog/bubble in both languages; welcome tour steps, hops beside each target, name field, Back/Next/Skip/✕/Esc, persistence, Replay, deep link, Arabic at 800 px, no drag during the tour, axe on tour steps; first-run and first-error tips beside their targets and only once, no tip during a Step run, completion and badge messages with Try it on, level welcome once, menu placement while away, Quiet mode, idle nudge timing with a fake clock (covered by `tests/buddy.spec.js`) |
| Robo helps (F-037) | Help me first and focused in the robot menu in both languages; the start ladder (Run first, goal, hint) with the counter, focus and announcement; the challenge ladder and Open Syntax Help; lessons 13 and 14 from Ask Robo with the rule as code and the fixed line (4 spaces kept), the code unchanged; a misspelled or capitalised command and an unquoted colour fixed, no fix for an unknown name or a missing bracket; open while typing, closed by Run, Reset lesson code and a lesson change, Esc back to the robot, the furthest hint kept; Quiet mode, no storage writes, Ask Robo hidden with the robot; cheers after a fix only, in turn, not instead of the first-run tip, not in Quiet mode; Arabic with LTR code and a re-render on a language switch; axe and placement at 1440 and 390 px in both languages; high contrast; PR 2: the offer on the third failed run (not before, once per visit, none after asking, a success restarts the count, Yes/No, focus unchanged, Quiet mode, Arabic, closed by Run), the idle offer and the general tip in a finished lesson, the Teacher hints switch (hidden Help me and Ask link, no offers, open help closed, cheer kept, toast, persistence) and axe on the Teacher panel; PR 3: every lesson's hints in both languages with the same code, the challenge ladder from a lesson's hints in Arabic with LTR code and a language switch, the generic ladder for a lesson without hints; PR 4: the caret's line with its value, Open Syntax Help and Esc, the explanation of each kind of line (dot and bare words, own functions, variables, comments, blank), every shipped line explained in both languages, Arabic and a language switch, open while typing and closed by Run and a lesson change, hints off, Quiet mode, keyboard, no storage writes, axe at 1440 and 390 px (covered by `tests/buddy-help.spec.js`; the hint validation errors by `tests/content-tool.spec.js`) |
| Persistence resilience | Malformed JSON, non-array progress, duplicate/invalid indexes, fractional selection, invalid mode/speed/zoom, empty draft, storage denial/quota, multiple tabs |

Use isolated storage contexts for independent scenarios and named fixtures for
intentional errors, infinite loops, nested/multiline Python, and export layers.
Assert DOM/state/content contracts before relying on pixel screenshots.
Allow for asynchronous turtle animation, promise settlement, browser download
policies, and print dialogs.

Tests should distinguish three separate outcomes: **Python execution succeeded**,
**the drawing matches the learner's goal**, and **the learner marked the lesson
complete**. Only the first and third have implemented app status mechanisms;
drawing-goal correctness has no built-in evaluator.

## 15. Change guidance for future agents

Before implementing a feature, map it to the relevant rules and limitations
above and identify any behavior intentionally being changed. Do not treat
README suggestions or gaps as approval to add unrelated scope.

| Change type | Surfaces that must remain consistent |
| --- | --- |
| Add/reorder/remove lessons | `lessons`, aligned `LESSON_AR`, `LEVEL_AR`, starter/error expectations, badge index rules, persisted lesson/progress semantics, counts in this spec |
| Add syntax entry/example | Content arrays, search/print behavior, bilingual expectations, execution compatibility, inventories |
| Add user-facing control | Markup ID, `E` cache when needed, handler binding, `applyLang`, both translation dictionaries, keyboard/ARIA, responsive and contrast styles |
| Change run/debug behavior | Run lifecycle, Skulpt configuration, source maps, timer/cancellation cleanup, button states, friendly errors, Normal/Step parity |
| Change editor geometry | Textarea, rail, highlight padding/font/line height, RTL overrides, scroll/focus logic |
| Change drawing behavior | Skulpt target sizing, CSS transforms, coordinate overlay, resize behavior, PNG composition and high contrast |
| Change persistence | Explicit key/schema/version policy, migration and invalid-data behavior, shared-device and multi-tab implications |
| Change product claims | Landing copy in both languages, README, dependency/offline/privacy claims, this specification |

Preserve English Python source and safe text rendering unless a deliberate
requirement changes them. Prefer targeted modifications over unrelated
framework migration; the current architecture is two standalone static pages.
New architecture, grading, accounts, per-project persistence, comprehensive
offline support, or automated tracing require explicit design decisions rather
than assumptions about the current product.
