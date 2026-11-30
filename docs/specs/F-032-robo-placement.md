# F-032: Robo stays clear of what it helps with

| Field | Value |
| --- | --- |
| Status | Done |
| Priority | P2 |
| Size | S (1 PR) |
| Depends on | F-024 (robot buddy), F-028 (no-go areas), GAP-34 |
| Related gaps | — |
| Owner / agent | |

## Problem
The fourth design critique of `app.html` (2026-11-30, 27/40) found Robo still covering what it was helping with:
- The "Welcome to Level 4" bubble sat over the lesson card's heading for a whole Step run.
- The first-run tip covered the Turtle panel.
- On a phone, the first-error bubble covered **Mark challenge done**.
- In Arabic at 800 px, Robo's resting spot covered the code's line numbers.
- Tour step 7's bubble hid the "Learning Area" heading it introduces.

PRODUCT.md: Robo is "never in the way". F-028 kept hops off the drawing, the code and the toolbars, but not the lesson card, and tips lingered.

## Goals
- Every tip keeps the robot and its bubble off the thing it is about, and off the lesson card.
- Passing tips get out of the way once the learner acts.
- At rest, the robot does not sit on the code or the drawing.

## Non-goals
- No change to which events speak, tip texts, Quiet mode, the tour's steps or the dock's corner.
- The tour's ending scroll and target highlight (a separate P2 item).

## User experience
1. **Lesson card is a no-go area.**
   - The robot never stands on the lesson card. The one exception is a hop whose target is inside the card, such as the tour's step for ✓ Done!.
   - Bubbles avoid the card, and also avoid the Turtle panel.
   - Each tip names its subject as an area to avoid: the level welcome avoids the lesson card, the first-run tip the drawing, and the badge tip the Badges tab. A tour step avoids its target, plus the Learning Area heading for the tabs step.
2. **Passing tips close when the learner acts.**
   - A tip without buttons is passing news. The next Run, or an edit to the code, closes it.
   - The level welcome and the first-run tip close after 6 s instead of 8 s.
   - The tour and tips with a button (Try it on) are unchanged.
3. **Tucking at rest.**
   - At home, when the robot would sit on the code board or the drawing paper, it slides two thirds behind the window edge: right in English, left in Arabic.
   - It comes back on hover or keyboard focus, and whenever it speaks or its menu opens.
   - A robot the learner moved somewhere never tucks.

## Technical design
- `buddyNoGo()` adds `#lessonCard`, plus `#turtlePanel` while scoring a bubble (`buddyScoringBubble`, set by `buddyPlacePop`). `buddySkip` lets a hop stand inside the lesson card when its target is inside it.
- Tips pass `avoid` to `buddySay`. `tourStep` adds `.ltop` for targets inside the Learning Area.
- `buddyPassing()` is called at the start of `run()` and in the editor's `oninput`.
- `buddyTuck()` toggles `.tucked` on `#buddyDock`. It is re-checked, throttled to one per animation frame, on scroll, on resize, and on changes to the bubble, the menu or the dock. CSS `.buddyDock.tucked` uses `translateX(±64%)`, cleared by `:hover` and `:focus-within`.

## Acceptance criteria
1. The level welcome keeps the robot and the bubble off the lesson card. On a 390 px phone, the first-error bubble does not cover Mark challenge done.
2. A passing tip closes within 2 s of an edit or a Run; a tip with Try it on stays open after an edit.
3. In Arabic at 800 px, with the code under the corner, the robot is tucked (mostly behind the left edge). Focus brings it fully back, and its menu opens untucked. At 1280 px on load it is not tucked. A placed robot never tucks.
4. Existing tour, tip and GAP-34 tests stay green.

## Test plan
F-032 block in `tests/buddy.spec.js`.

## Documentation updates
- [x] SPEC.md §4.2 robot behaviour, §14, baseline.
- [x] AGENTS.md §3 test list.
- [x] DESIGN.md Robo.
- [x] docs/ROADMAP.md.

## Implementation notes
- At 1024 px the first-run bubble, from the dock, still overlaps the Turtle panel's title slightly: it is the spot that covers the least of the protected areas, and every other spot covers more.
- On a phone the speaking robot stays over the right end of the code while its bubble is open; tucking applies only at rest.

## Decisions (maintainer, 2026-11-30)
From the fourth critique: Robo placement is the second P1 item, after the completion moment.
