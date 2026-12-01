# F-033: Girih workbench (new layout and new look)

| Field | Value |
| --- | --- |
| Status | Done |
| Priority | P1 |
| Size | L (three PRs) |
| Depends on | F-019, F-020, F-024, F-025, F-026, F-030, F-031, F-032 |
| Related gaps | — |
| Owner / agent | Claude Code |

## Problem

After four rounds of critique and fixes, the app works well, but its look and layout are the sum of many small decisions. The first screen stacks a course sidebar, an editor column, a drawing column and a Learning Area below them. Every surface uses the same white rounded cards and green, so nothing guides the eye to the loop that matters: read the goal, change the code, run, look at the drawing. On a 1440 × 900 screen the drawing is a fixed 420–640 px box inside a card, with empty space around it, and the Learning Area pushes the page into a long scroll (SPEC.md §3.3, §11.2).

The maintainer asked for "a good shift": a new layout and a new look in one move. They kept three things: Robo, the dark code board and the graph-paper drawing. A design round in Claude Design produced direction **A · Girih workbench**. The maintainer reviewed it with eight rounds of comments and approved it on 2026-12-01. Design canvas (private): https://claude.ai/artifact/4KfuUtHKkCZLey7KrWAH9b

## Goals

- A **workbench** that fills the window: code and drawing side by side, with the drawing's graph paper filling its whole pane.
- A **frame** of deep indigo: a brand header (🐢 logo, Turtle Lab, tagline, language) and a side **rail** (Lessons, Gallery, Projects, Help, Badges; Robo and High contrast at the bottom).
- Everything that lived in the course sidebar and the Learning Area moves into **side panels** that slide out from the rail over the workbench, so the code and drawing never leave the screen.
- A **lesson bar** above the workbench with the lesson title, level progress drawn as **girih rosettes** (one petal per lesson, one rosette per level), previous/next, and a lesson strip with the goal, the challenge, Mark challenge done and Next.
- A new palette and type with meaning kept: turquoise = run, saffron = challenge and the current level, pomegranate = error, deep indigo = the frame and "go on" actions.
- Self-hosted fonts: **Readex Pro** (Latin and Arabic) for the interface, **JetBrains Mono** for code. No new third-party requests.
- Phones: code, Run, then the drawing on one screen, with a bottom bar instead of the rail.

## Non-goals

- No change to lessons, examples, gallery pieces, syntax help content, progress, badges or stored code.
- No change to Skulpt, the run lifecycle, Step mode semantics, input(), events or deep links.
- No new features beyond the layout: the panels hold today's content.
- The landing page (`index.html`) keeps its current look; a follow-up can align it.

## User experience

### Frame

- **Header** (56 px, indigo `#1b2160`, spans the window): the 🐢 logo with no tile, **Turtle Lab**, and the tagline (Learn Python by drawing with a turtle / تعلّم بايثون بالرسم مع السلحفاة), together linking to `index.html`; on the far side the language selector. It replaces the white header.
- **Rail** (76 px, same indigo, under the header on the start side: left in English, right in Arabic): five labelled icon buttons, Lessons, Gallery, Projects, Help and Badges. Below them, at the bottom of the rail, Robo's home and then the High contrast button (icon only, with a name and `aria-pressed`).
- The footer stays below the workbench for the home and repository links.

### Side panels

- Pressing a rail button opens its panel (about 440 px wide, the full height under the header) next to the rail, over the start of the workbench. The rest of the workbench dims. The button shows as current and `aria-expanded="true"`. Pressing it again, pressing Esc or the panel's close button closes it and returns focus to the rail button. A press anywhere outside the panel and the rail closes it and still reaches what was pressed (one press, not two). Focus moves to the panel heading when it opens.
- Contents (today's sections, moved, not rewritten):
  - **Lessons**: tabs **This lesson** (today's Lesson tab), **Challenge** (today's Challenges tab) and **All lessons** (progress, stars, the progress bar and the lesson list by level).
  - **Gallery**: the Gallery.
  - **Projects**: My Projects, then **Load an example** (the example picker).
  - **Help**: tabs **Syntax help** and **Teacher & Parent**.
  - **Badges**: the badges.
- Opening a panel never stops a run; choosing a lesson, or confirming an example, gallery piece, Syntax Help Try it or project, closes it (they already stop a run first). Cancelling the Replace dialog keeps the panel open.
- "More about this lesson" in the lesson strip opens Lessons on This lesson. Gallery links and `#gallery=` deep links open the Gallery panel.

### Lesson bar

- **Title row** (white, 68 px): the lesson picker as the title (a real select, styled as the 20 px title with a chevron), the line "Lesson 16 · Level 4 · Loops make magic" in normal case under it, the girih rosettes, "16 / 51", and Previous / Next lesson buttons.
- **Rosettes**: one per level. Each petal is a lesson of that level; filled petals are done. The current level's rosette is larger with a saffron ring. A lesson finished this session gets a saffron petal. The group is `role="img"` with a name such as "Progress: 15 of 51 lessons. Level 4: 4 of 6 lessons done."
- **Lesson strip** (white card): Goal, Challenge (saffron label), **Mark challenge done** (saffron outline; filled saffron with "✓ Done" once complete), and **Next: ‹title› →** (indigo) once done. The F-020 nudge and the F-031 win line and star burst stay; the win line takes the goal's place. The strip has no collapse toggle any more (the `tl.lessonCard.v1` value is ignored, not deleted).

### Workbench

- **Code panel** (about 560 px on desktop): a toolbar with **Run** (turquoise, ink text), **Stop**, a **Normal / Step by step** switch, the step speed in Step mode, the save status and **More ⋯** (Copy code, Export .py, Reset lesson code). The dark code board fills the panel. Under it are the **Output** and **Errors** tabs, the input() answer row, and the cursor position. The step bar, explanation banner and Variables list keep their F-010/F-029 behavior; Variables is a plain `name = value` list that scrolls when long.
- **Drawing panel** (the rest of the width): a toolbar with Drawing, zoom (− 100% + and ↺ Zoom), Clear and **Tools ⋯** (XY, Pointer, Save PNG). The graph paper fills the panel with no margin. The Turtle panel is a slim mono strip at the bottom (x, y, heading, pen) that still opens for several turtles.
- Robo's tips are speech bubbles beside Robo, with the tail pointing at him (F-024 and F-032 rules unchanged).

### Widths

- **≥ 1181 px**: as above.
- **861–1180 px (tablet)**: rail 64 px with icons only (names as tooltips and accessible names), code and drawing side by side (about 45 / 55), tagline on one line.
- **≤ 860 px (phone)**: a slim brand row and the lesson title and progress on the same indigo; lesson card; code (13 px), the Run row under it; the drawing under that, with the turtle's start on the first screen at 390 × 844; then Output and Errors. A bottom bar with **Lessons**, **Code and drawing** and **More** (More opens Gallery, Projects, Help, Badges, High contrast). The F-026 jump to the drawing after a run and the Back to code button go away, because the drawing is already on screen. The Run row and Output move in the DOM (not only visually), so the focus order matches what is seen.

### High contrast and RTL

- High contrast: black ground, white 2 px borders, `#2ef2d8` run, `#ffe100` focus and current, white text everywhere; the drawing paper stays white.
- Arabic: the rail and panels sit on the right, the arrows mirror, and code, output and the turtle strip stay LTR.

### New strings

| Key | en | ar |
| --- | --- | --- |
| `navLessons` | Lessons | الدروس |
| `navGallery` | Gallery | المعرض |
| `navProjects` | Projects | مشاريعي |
| `navHelp` | Help | مساعدة |
| `navBadges` | Badges | الأوسمة |
| `navMore` | More | المزيد |
| `navWork` | Code and drawing | الكود والرسم |
| `panelClose` | Close | إغلاق |
| `tabAllLessons` | All lessons | كل الدروس |
| `prevLesson` | Previous lesson | الدرس السابق |
| `nextLessonBtn` | Next lesson | الدرس التالي |
| `lessonMeta` | Lesson N · Level L · name | الدرس N · المستوى L · الاسم |
| `rosettes` | Progress: D of 51 lessons. Level L: d of n lessons done. | التقدم: D من 51 درسًا. المستوى L: d من n دروس مكتملة. |
| `modeNormal` / `modeStep` | Normal / Step by step | عادي / خطوة بخطوة |
| `drawingTitle` | Drawing | الرسم |
| `loadExample` | Load an example | حمّل مثالًا |

## Technical design

- **Markup**: replace `header`, `aside.side`, the editor/canvas card heads and `section.learn` wrapper with `header.appBar`, `nav.rail`, `div.lessonBar`, `div.workbench` (`section.codePane`, `section.drawPane`) and `aside.sidePanel` (holding today's `.content` sections). Existing ids that tests and code use stay: `lessonSelect`, `lessonList`, `progressText`, `starText`, `fill`, `runBtn`, `stopTop`, `runMode` (kept as the model behind the switch), `stepSpeed`, `examples`, `hc`, `langSelect`, every lesson card id, every drawing id, `[data-tab]` sections.
- **JS**: `openPanel(name, tab)` / `closePanel()`; `openLearnTab()` becomes a call to it; `buildRosettes()` from `lessons`, `progress` and `LEVEL_AR`; the run-mode switch sets `E.runMode.value` and fires `change`. The `tl.side.v1` sidebar collapse and the lesson card toggle go. `buddyHome` moves to the rail. The F-026 phone jump goes in PR 2.
- **CSS**: one new block at the end of `<style>` with the tokens (`--g-*`), layout, panels, HC and RTL. Older rules that the new layout no longer reaches are deleted in the same PR, so the cascade does not grow two layers.
- **Fonts**: `assets/fonts/` with `readex-pro-latin.woff2`, `readex-pro-arabic.woff2`, `jetbrains-mono-latin.woff2` (variable, OFL 1.1, licence files beside them), loaded with `@font-face` and `font-display: swap`. `tools/build-offline.mjs` copies them to `offline/assets/fonts/` and pins their SHA-256 hashes; `tools/check.mjs` verifies both copies.
- **Storage**: none new. `tl.side.v1` and `tl.lessonCard.v1` stop being read; they are left in place.

## Phasing

1. **PR 1, the frame and the desktop/tablet workbench**: tokens, fonts, header, rail, side panels, lesson bar with rosettes, lesson strip, workbench, Robo's home in the rail, HC and RTL for all of it. Phones keep a working one-column flow.
2. **PR 2, phones**: the phone layout, bottom bar, and removal of the F-026 jump. Two choices made while building: the board's extra progress bar was left out (the current rosette and the count fit beside the lesson line, saving a row), and the drawing's controls float over the paper instead of taking a header row.
3. **PR 3, states**: error, Step and completion states aligned with the boards, plus DESIGN.md rewritten from the built result. Built: Stop filled pomegranate while it can stop; Pause / Next step / Continue as pill buttons with Next step filled; the Step speed moved to the end of the step row (the toolbar no longer wraps in Step mode); the current line on saffron and the error line on pomegranate, each with a solid chip in the gutter; the highlighted line re-scrolled into view when the code area changes size, and the gutter given room to scroll as far as the code (their numbers had drifted apart when the code scrolled); a bold lead in the error banner and the paused line's code in code type; a "changed" tag in Variables. The completion state already matched the board. Left out of the boards: the error board's "Need a hint?" button (a new feature, not a state) and its dashed marker where the colon belongs.

## Acceptance criteria

1. At 1440 × 900 and 1280 × 800, in both languages, the header, rail, lesson bar, the whole code board with its toolbar and the drawing pane are visible without scrolling; the graph paper fills the drawing pane edge to edge.
2. Each rail button opens its panel with the content listed above, sets `aria-expanded`, moves focus into the panel, and closes on Esc, the close button or a second press (focus returns to the button), or on a press outside, which still reaches its target.
3. Every lesson, example and gallery piece can still be opened, run and completed; deep links work; no test loses coverage.
4. Rosettes show one petal per lesson and match the progress count after Mark challenge done, reload and Reset progress.
5. Run is turquoise with ink text (≥ 4.5:1); every text on the indigo frame is ≥ 4.5:1; axe reports no serious or critical issue in both languages, normal and high contrast.
6. Arabic puts the rail and panels on the right, keeps code LTR, and has no English-only text.
7. The page loads only same-origin fonts; the offline bundle works with no network.
8. Robo rests in the rail and his bubbles open beside him without covering the lesson strip or Run.

## Test plan

- Update `tests/fixtures.js` (`openLearnTab`, `openLearnMore`, run-mode helper) and every spec whose selectors moved.
- New `tests/workbench.spec.js`: viewport fit at 1440/1280/1024, panels open/close/focus/Esc in both languages, rosette petals and names, drawing fills its pane, fonts are same-origin.
- `tests/a11y.spec.js` gets the panel open states.
- PR 2: `tests/responsive.spec.js` covers the phone order, the bottom bar, the More menu, Code and drawing, and no scroll after a run; `tests/a11y.spec.js` runs axe with the More menu open at 390 px. `openLearnTab()` reaches Gallery, Projects, Help and Badges through More on phones (`pressRail()` in `tests/fixtures.js`).
- Manual: HC both languages, print sheet, < 860 px usable.

## Documentation updates

- [ ] SPEC.md §3.3, §4.1, §10, §11.2, §12.1, §14
- [ ] README credits (fonts, OFL)
- [ ] docs/ROADMAP.md status
- [ ] DESIGN.md rewritten from the build (PR 3)

## Open questions

- None open. Navigation model (side panels) decided by the maintainer on 2026-12-01.
