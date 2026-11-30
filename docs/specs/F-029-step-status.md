# F-029: Step mode says Paused when paused

| Field | Value |
| --- | --- |
| Status | Done |
| Priority | P2 |
| Size | S (1 PR) |
| Depends on | F-010 (Pause / Next step / Continue), F-020 (editor header bar) |
| Related gaps | — |
| Owner / agent | |

## Problem
The second design critique (2026-11-30) found that while a Step run is paused the visible status still reads "Running line 5: …". The correct "Paused before line 5. Use Next step or Continue." existed only in the screen-reader live region (`#stepState`), so sighted learners got the wrong state, and the two channels disagreed. The status line, the step buttons and the Variables panel also stacked above the code, pushing it about 200 px down at the moment the learner needs code and drawing together.

## Goals
- The visible status matches the step state.
- Pausing does not push the code down.

## Non-goals
- No automatic page scrolling while stepping (F-026 keeps Step mode still).
- No change to stepping semantics, speeds or the live-region announcements.

## User experience
1. While paused, `#debugInfo` reads **Paused. Line N runs next: ‹code› — ‹explanation› Use Next step or Continue.** (wording changed by GAP-44; it first read "Paused before line N") in Challenge Amber (cream background, amber border, amber ink, semi-bold). After **Next step** it stays paused at the next line; after **Continue** it returns to **Running line N: …**.
2. Running uses Lab Violet (guidance) instead of an off-palette blue; the current code line uses a green-to-violet wash.
3. In Arabic the code fragment is isolated as left-to-right text.
4. The status and the step buttons share one flexible row that wraps when the editor column is too narrow for both (at most desktop widths the paused message needs its own line).
5. The **Variables** panel opens under the code (after the save status line), so it no longer pushes the code down.
6. High contrast: white text, a yellow border while paused, white while running.

### Strings
| Key | en | ar |
| --- | --- | --- |
| `pausedLine` | Paused. Line ${n} runs next: ${code} | متوقف. السطر ${n} يعمل بعد ذلك: ${code} |
| `pausedHint` | Use Next step or Continue. | استخدم الخطوة التالية أو متابعة. |

## Technical design
- `stepInfo(line)` writes the running or paused status; it replaces the inline status in `installStepBuiltin()` and is called from `pauseStep()` and `continueStep()`.
- `setDebugInfo()` clears the new `paused` class; `applyLang()` keeps a paused status.
- Markup: `.stepRow` wraps `#debugInfo` and `#debugbar`; `#varsPanel` moves after `.status`.

## Acceptance criteria
1. While paused, `#debugInfo` has the `paused` class and shows the paused line text and hint, in both languages; after Next step it is still paused; after Continue it is `running`.
2. Pausing does not move the code down by the Variables panel's height; the panel is below the code.
3. High contrast keeps the paused text white.
4. axe: no serious or critical issues while paused, in both languages.

## Test plan
`tests/step-debugger.spec.js` (F-029 block) and `tests/a11y.spec.js`.

## Documentation updates
- [x] SPEC.md §7.3, §14, baseline.
- [x] DESIGN.md Components.
- [x] docs/ROADMAP.md.

## Decisions (maintainer, 2026-11-30)
From the second critique: Step mode status is the third P1 item. The one-row status and buttons fit only when the editor column is wide enough, so the row wraps instead of shrinking the buttons.
