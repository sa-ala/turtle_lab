# F-036: The Turtle strip reads the turtle

| Field | Value |
| --- | --- |
| Status | Done |
| Priority | P3 |
| Size | S |
| Depends on | F-022, F-033 |
| Related gaps | — |
| Owner / agent | Claude Code |

## Problem

Under the drawing, the F-022 Turtle panel is a closed strip that says only "Turtle" (SPEC.md §3.3, §7.3). To see where the turtle is, which way it faces and whether its pen is down, the learner must open it, and its list then covers part of the paper. The approved F-033 main board shows that information on the strip itself, and the finish review listed the missing line as a cited departure (`.impeccable/surfaces/app.md`).

## Goals

- The closed strip shows the first turtle's position, heading and pen state next to its "Turtle" label.
- It updates when the panel does (the end of a run, each Step, key and click handlers) and empties when the panel empties.
- The open panel works as before.

## Non-goals

- No live update during a Normal-mode run's animation; the readout, like the panel, shows the state when the run settles.
- No colours or fill in the readout; the open panel keeps them.

## User experience

- Closed strip: **Turtle** `(50, 20) · 90° · Pen up`. Numbers are rounded to one decimal, as in the panel.
- With several turtles, the readout shows the first and adds " · +2 more" (the existing `turtleMore` string).
- With no turtle (before a run, after a lesson change or Clear) the readout is empty.
- Stop keeps the last state, like the drawing (GAP-47).
- Arabic: "السلحفاة (50, 20) · 90° · القلم للأعلى"; the position and heading are isolated left to right in code type, and the words use the interface font.
- Narrow strips cut the readout with an ellipsis. High contrast: white text.
- No new strings: it reuses `turtlePen`, `penUp`, `penDown` and `turtleMore`.

## Technical design

- Markup: the summary keeps `id="turtleTitle"` and now holds `#turtleName` (the label `applyLang()` sets) and `#turtleRead`.
- `turtlesNow()` (moved out of `renderTurtles()`) finds the turtles in `Sk.globals`. `turtleReadout(found)` writes the readout with text nodes (`bdi dir="ltr"` for numbers). `renderTurtles()` calls it before its early return for a closed panel, so the readout updates whether or not the panel is open. `clearTurtles()` empties it.
- No storage and no run or step impact.

## Acceptance criteria

1. After `t.forward(50); t.left(90); t.penup(); t.forward(20)`, the closed strip reads "(50, 20) · 90° · Pen up" in English and the Arabic equivalent, with the numbers left to right.
2. In a paused Step run, the readout shows the state before the highlighted line, and with two turtles it adds "+1 more".
3. Stop keeps the readout; a lesson change empties it.
4. Pressing the strip still opens the panel; axe stays green.

## Test plan

- `tests/canvas-helpers.spec.js`: AC1 in both languages, plus AC2 and AC3.
- The existing F-022 panel tests and `tests/a11y.spec.js` stay green.

## Documentation updates

- [x] SPEC.md §3.3 (Drawing row), §7.3 (Turtle panel), §12.1
- [x] docs/ROADMAP.md row and section
- [x] `.impeccable/surfaces/app.md`: remove the cited departure
