# F-028: Robo stays off the drawing, the code and the toolbars

| Field | Value |
| --- | --- |
| Status | Done |
| Priority | P2 |
| Size | S (1 PR) |
| Depends on | F-024 (robot buddy), GAP-34 |
| Related gaps | 34 |
| Owner / agent | |

## Problem
The second design critique (2026-11-30) found Robo covering the learner's reward and controls. After the first run it hopped into the top corner of the drawing and its bubble covered the zoom buttons and Tools; during the tour it stood on Stop and its bubble hid the lesson card it described. PRODUCT.md and DESIGN.md say the drawing is the reward and Robo is "never in the way". GAP-34 fixed this only for the first-error tip.

## Goals
- When Robo hops, it never lands on the drawing, the code, the editor toolbar or the drawing toolbar.
- Its bubble covers as little of them, and of the control it is talking about, as it can.

## Non-goals
- The dock's resting place does not change. A fixed dock can still sit over content as the page scrolls; the learner can move or hide Robo (F-024).
- No new storage, no change to which events speak.

## User experience
1. **No-go areas:** the drawing (`#stage`), the code (`.editwrap`), the editor toolbar (`.editor .actions`) and the drawing toolbar (`.canvas .head`). Robo may touch their outer 12 px of padding, never what they hold.
2. **Hops:** Robo tries, in order, beside the target (the reading-direction side first), then below it, then above it. It takes the first spot that is fully on screen, off the target and clear of the no-go areas; if none is, it stays in its dock and speaks from there. Large targets no longer get Robo inside their top corner.
3. **After the first successful run** Robo speaks from its dock instead of hopping to the drawing.
4. **Bubble:** it takes the spot that covers least of the no-go areas and of the areas a tip names (the tour's target, the first-error banner and code; the error banner weighs ten times). Candidates are above or below the robot, beside it, and just above or below each of those areas; never over the robot.

## Technical design
- `buddyNoGo()` lists the areas. `buddyCover()` scores a rectangle against `buddyAvoid` plus the no-go areas (inset 12 px).
- `buddySpots(t)` replaces `buddySpot(t)` and returns candidate spots; `buddyHop()` takes the first with `buddyClear()`.
- `buddyPlacePop()` always ranks bubble spots by cover and adds spots beside the robot and around every area.
- `tourStep()` sets the step's target as the area to avoid; `buddyTip()` clears stale areas.

## Acceptance criteria
1. At 1280×900 and 1024×768 in both languages, at every tour step the robot does not overlap a no-go area (inset 12 px), and the bubble does not cover the step's target (except the code and the drawing steps, whose targets fill the column).
2. The first-run tip speaks from the dock; its bubble does not cover the drawing toolbar, at 1440, 1024 and 800 px (Arabic).
3. Tour steps still land within 20 px of their targets when there is room; the first-error tip lands beside the editor at the red line's height (GAP-34 tests stay green).

## Test plan
`tests/buddy.spec.js` (F-028 block; AC7 updated: first-run tip from the dock, first-error tip beside the editor) and `tests/fixes.spec.js` (GAP-34).

## Documentation updates
- [x] SPEC.md §4.2 robot table, §14, baseline.
- [x] DESIGN.md Robo rules.
- [x] docs/ROADMAP.md.

## Decisions (maintainer, 2026-11-30)
From the second critique: Robo placement is the second P1 item.
