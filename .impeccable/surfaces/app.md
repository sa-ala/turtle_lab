# Surface brief: app.html (the workbench)

Mode: Operate. The learner completes a task: read the goal, change code, run, compare the drawing.

## Direction contract

THESIS: The workbench owns the window: code and drawing side by side at full height, framed by an indigo L (header plus rail). It refuses the category default of stacked white cards with a sidebar, a tab area below the fold and a drawing boxed inside a card.

OWN-WORLD: Girih tilework translated to an interface. Deep indigo frame `#1b2160` with an 11-step indigo ramp (`#070a1f` to `#f4f5fb`); pale indigo ground `#f4f5fb`; white panels with 1 px `#e3e6f5` hairlines and 14 px radii; code board `#0f1433`; turquoise `#14b8a6` run with ink text; saffron `#f5a524` challenge and current level; pomegranate `#d6365c` error. Readex Pro (Latin and Arabic) for the interface, JetBrains Mono for code. Signature: one girih rosette per level, one kite petal per lesson.

STORY: The learner sees which lesson they are on and where it sits in the course, reads one goal and one challenge, presses Run, and watches the turtle draw on paper that fills the pane. Everything else (lesson list, gallery, projects, help, badges) slides out from the rail and goes away again.

FIRST VIEWPORT: 1440 × 900. 56 px indigo header across (🐢, Turtle Lab, tagline, language). 76 px indigo rail on the start side (five labelled icons; Robo, then High contrast at the bottom). White lesson bar, 68 px: lesson title picker, meta line, 13 rosettes, 16 / 51, previous and next. Lesson strip card: goal, challenge, Mark challenge done. Workbench: 560 px code panel (toolbar with turquoise Run first; dark board; Output/Errors below) and the drawing panel taking the rest, graph paper edge to edge. Primary action: Run, top-left of the code panel.

FORM: A · Girih workbench, first on the presented list. seed:d1148a9c95ac3b43

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance

Approved boards (private Claude Design canvas): https://claude.ai/artifact/4KfuUtHKkCZLey7KrWAH9b. User pins from review: Robo's tips are bubbles beside Robo; Variables is a plain list; the drawing fills its pane; header carries the existing 🐢 logo without a tile; High contrast lives in the rail under Robo; on phones the drawing sits under the code.

## Cited departures from the boards (finish review, 2026-12-01)

- Syntax colours: the boards colour keywords, numbers and builtins; the build keeps the code monochrome. A highlight layer behind the textarea is a feature with its own alignment and performance work, deferred to a follow-up spec.
- Error message: the boards show one banner and an "Errors · 1" tab; the build keeps GAP-28's banner and also opens the Errors tab with the same guidance and Technical details (tests and the a11y check rely on that). Reducing it to one message is a follow-up.
- Turtle strip: the main board shows a live x / y / heading / pen line; the build keeps the F-022 panel (a "Turtle" summary with a chevron that opens the list).
- Lesson number: the title keeps "16." because it is the lesson picker and the list needs numbers; the meta line drops "Lesson 16" instead.
- Language stays a dropdown; on phones the board's extra progress bar is left out and the drawing controls float over the paper; the error board's "Need a hint?" button and dashed colon marker are not built.
