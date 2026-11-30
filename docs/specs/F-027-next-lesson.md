# F-027: Next lesson after finishing one

| Field | Value |
| --- | --- |
| Status | Done |
| Priority | P2 |
| Size | S (1 PR) |
| Depends on | F-019 (lesson card), F-020 (Mark challenge done), F-024 (robot buddy) |
| Related gaps | — |
| Owner / agent | |

## Problem
The second design critique of `app.html` (2026-11-30, 27/40) found that finishing a lesson leads nowhere. After **Mark challenge done** the learner sees "✓ Done!", a toast and, for a new badge, Robo's **Try it on** (a cosmetic). Nothing offers the next lesson: a kid working alone has to find it in the sidebar at the moment they are most motivated. PRODUCT.md: the primary user works on their own, and success means they keep going without help.

## Goals
- One obvious next step whenever the current lesson is done.
- ~~The same step from Robo's congratulation.~~ Removed by GAP-40 (see Implementation notes).

## Non-goals
- No automatic advance (the learner may want to keep playing with the finished lesson).
- No change to how completion is stored (`tl.progress.v3`), stars or badges.
- No merge of "I did it!" and "Mark challenge done" (a separate P2 item).

## User experience
1. When the current lesson is done, the lesson card shows a primary **Next: ‹next lesson title› →** button (Arabic **التالي: ‹title› ←**) after "✓ Done!". It is shown on load for a finished lesson too, and relabels on a language switch.
2. Clicking it stops a running program, opens the next lesson (its draft or starter, as choosing it in the sidebar does), scrolls the card back into view if it was above the screen, focuses the code editor and announces the new lesson title.
3. When Mark challenge done is pressed from the card, focus moves to Next.
4. After the last lesson the button reads **See the Gallery →** (**شاهد المعرض ←**) and opens the Gallery tab.
5. Robo's congratulation (every completion) offers **Next lesson →** as its primary button. For a new badge, **Try it on** stays as the secondary button. The bubble stays 15 s when it has a button. Quiet mode keeps it (celebrations are not tips).

### Strings
| Key | en | ar |
| --- | --- | --- |
| `cardNext` | Next: ${title} → | التالي: ${title} ← |
| `cardGallery` | See the Gallery → | شاهد المعرض ← |
| `tipNext` | Next lesson → | الدرس التالي ← |

## Technical design
- Markup: `#lessonCardNext` (`button.small.primary.lcNext`, hidden) in `.lcActions`.
- `lessonCardUI()` shows and labels it from `progress`; `nextLesson()` opens `current+1` or the Gallery tab; `complete()` moves focus to it when the click came from `#lessonCardDone`.
- `buddyTip("done")` adds a `data-tip="next"` button; `buddyBind()` routes it to `nextLesson()`.
- No storage change.

## Acceptance criteria
1. Next is hidden until the lesson is done, then shows the next lesson's localized title, in both languages.
2. Next opens the next lesson with its starter code, focuses the editor and announces the title; focus moves from Mark challenge done to Next.
3. A finished lesson shows Next after a reload; a language switch relabels it.
4. After the last lesson, Next opens and focuses the Gallery tab.
5. Robo's congratulation offers Next lesson first (primary) and Try it on second (secondary, only with a new badge); Next lesson opens the next lesson and closes the bubble.
6. axe: no serious or critical issues with Next and Robo's tip shown, in both languages.

## Test plan
`tests/next-lesson.spec.js` (AC1–AC5) and `tests/a11y.spec.js` (AC6).

## Documentation updates
- [x] SPEC.md §4.2, §14, baseline.
- [x] AGENTS.md §3 test list.
- [x] DESIGN.md Components.
- [x] docs/ROADMAP.md.

## Implementation notes
- **GAP-40 (third critique, 2026-11-30):** Robo's Next lesson (UX 5, AC5, `tipNext`) was removed. Its bubble stayed up after the card's Next, and pressing it skipped a lesson. The card is the one way forward; Robo celebrates and offers Try it on for a new badge, and a lesson change closes its tip.

## Decisions (maintainer, 2026-11-30)
From the second critique: fix the three P1 items, Next lesson first; run all of them in one go.
