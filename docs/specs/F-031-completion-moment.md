# F-031: The completion moment

| Field | Value |
| --- | --- |
| Status | Done |
| Priority | P2 |
| Size | S (1 PR) |
| Depends on | F-020 (Mark challenge done), F-027 (Next lesson), GAP-40 |
| Related gaps | — |
| Owner / agent | |

## Problem
The fourth design critique of `app.html` (2026-11-30, 27/40) found the completion moment split and under-celebrated:
- **The toast:** "Great job! Lesson complete. ⭐" appeared as a toast. The toast is the same navy as the code board, so it read as loose white text floating on the code.
- **Two green actions:** Robo's badge tip showed a full-width green **Try it on** next to the card's green **Next**, breaking DESIGN.md's "one primary per view".

PRODUCT.md says small wins drive a learner working alone. This is the win.

## Goals
- The lesson card owns the moment: it says the lesson is complete and briefly celebrates.
- The card's Next is the only green action at that moment.
- Toasts are readable on any surface.

## Non-goals
- No new strings, no storage change, no change to stars, badges or Robo's tip text.
- No celebration on the drawing paper. The critique asked about it as an open question, not as a fix.

## User experience
1. **Win line.** After Mark challenge done (in the lesson card or the Challenges tab), the card shows **Great job! Lesson complete. ⭐** (the existing `complete` string) in Deep Turtle Green, above ✓ Done! and Next.
   - The win line is a polite live region, so screen readers hear it in place of the old toast.
   - It belongs to this visit's completion: a lesson change clears it, and returning to a finished lesson shows ✓ Done! without it.
   - The completion no longer uses the global toast.
2. **Star burst.** ✓ Done! pops (scale 1.1, 0.45 s), and seven small stars burst outward from it and fade (0.75 s, exponential ease-out). The stars are decorative (`aria-hidden`) and removed after 0.9 s. With `prefers-reduced-motion` there is neither burst nor pop.
3. **One green action.** Robo's **Try it on** is a secondary (white) button.
4. **Toasts.** All toasts are a Tray White chip with Navy Ink text and a Hairline Blue border, instead of navy. High contrast keeps black with a white edge.

## Technical design
- Markup: `#lessonCardWin` (`p.lcWin`, `role="status"`) after `#lessonCardNudge`; `.lcWin:empty` is hidden.
- `cardWin` holds the id of the lesson completed in this visit. `complete()` sets it and calls `cardBurst()`. `loadLesson(i, false)` clears it. `lessonCardUI()` writes the line.
- `cardBurst()` adds `.pop` to the done button and, unless reduced motion is on, appends a `.lcBurst` of seven stars centered on it.
- CSS block appended for `.lcWin`, `.lcBurst` and `@keyframes lcBurst` / `lcPop`; the `.toast` base rule is changed in place.

## Acceptance criteria
1. Mark challenge done shows the win line with the `complete` text in both languages. The line is a status region, and the toast does not show it. It clears on a lesson change and does not reappear when the learner returns to the lesson. The Challenges tab's button fills it too.
2. Seven decorative stars burst from the done button and are removed; the button pops. With reduced motion there is no burst and no animation.
3. Robo's Try it on is not primary; the visible primary buttons are Run and the card's Next.
4. Toasts are white with ink text, and black with white text in high contrast.

## Test plan
`tests/completion.spec.js` (AC1–AC4); `tests/next-lesson.spec.js` GAP-40 updated for the secondary Try it on.

## Documentation updates
- [x] SPEC.md §4.2 and the robot table, §14, baseline.
- [x] AGENTS.md §3 test list.
- [x] DESIGN.md Components.
- [x] docs/ROADMAP.md.

## Decisions (maintainer, 2026-11-30)
From the fourth critique: the completion moment first, then Robo placement; P1s only this round. Stop keeping the drawing was approved for a later item.
