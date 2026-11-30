# F-030: Fewer equal choices

| Field | Value |
| --- | --- |
| Status | Done |
| Priority | P2 |
| Size | S (1 PR) |
| Depends on | F-012 (My Projects), F-019, F-020, F-025 (menus), F-027 |
| Related gaps | 29 |
| Owner / agent | |

## Problem
The second design critique of `app.html` (2026-11-30, P2 "too many equal-weight choices and duplicated controls") found:
- **Four success messages per run:** the card nudge, a green banner, Robo's first-run tip and "Great job! Your code ran successfully." appended to Output, where it looked like the learner's own `print()`.
- **Three names for one action:** **Mark challenge done** in the lesson card, a gradient-green **I did it!** in the Challenges tab (competing with Run), and "Mark it done" in the tour.
- **Two "Reset" buttons with different meanings:** the zoom reset beside the drawing, and Reset lesson code.
- **Seven Learning Area tabs,** two of them (Teacher & Parent, My Projects) not for the lesson at hand.

## Goals
- One success message per run.
- One name for finishing a lesson.
- No two controls with the same label and different jobs.
- Five tabs in the kids' row.

## Non-goals
- No change to completion storage, stars, badges, My Projects or Teacher & Parent content.
- Robo's one-time first-run tip stays (it shows once per learner).
- The sidebar's level list is unchanged.

## User experience
1. **Success.** Output shows only the program's own output; when the program printed nothing it reads "This run printed nothing. Text from print() shows up here." The green banner is shown only when the card's "Nice run!" nudge is not visible (the lesson is already done, or the card is closed). The Errors tab and the screen-reader announcement are unchanged.
2. **Completion.** The Challenges tab's button is the same amber **☐ Mark challenge done** (**✓ Done!** with `aria-pressed=true` once complete), no longer a primary green button. "I did it!" is gone. Tour step 6 says "Press Mark challenge done to earn a star."
3. **Zoom.** The zoom reset reads **↺ Zoom** (Arabic **↺ التكبير**), is named "Back to 100% zoom", and is disabled while the zoom is already 100%. It stays a word, not a second percentage (GAP-29).
4. **Tabs.** The row shows Lesson, Syntax Help, Challenges, Gallery and Badges. A **More ⋯** button in the Learning Area header (named "More areas: Teacher & Parent, My Projects") opens a menu with those two areas. Choosing one opens its tab, which then shows in the row (selected and focused) until another tab is chosen. The menu works like the F-025 menus: arrow keys, Esc returns focus, closes on scroll, outside click or Tab, hidden in print. Arrow keys in the tab row move through the visible tabs only.

### Strings
| Key | en | ar |
| --- | --- | --- |
| `noPrint` | This run printed nothing. Text from print() shows up here. | لم يطبع هذا التشغيل شيئًا. يظهر هنا النص من print(). |
| `learnMoreName` | More areas: Teacher & Parent, My Projects | أقسام أخرى: المعلم والوالد، مشاريعي |
| `zoomResetShort` | ↺ Zoom | ↺ التكبير |
| `zoomReset` | Back to 100% zoom | العودة إلى تكبير 100% |
| `tour6` | Finished the challenge? Press Mark challenge done to earn a star. | أنهيت التحدي؟ اضغط «أكملت التحدي» لتربح نجمة. |

`didIt` is removed.

## Technical design
- Run success path: no `T("success")` in Output (`noPrint` when empty); the banner is hidden when `#lessonCardNudge` is visible and the card is open.
- `loadLesson()` renders `#done` as `button.small.lcDone` with the card's labels and `aria-pressed`; it completes only once.
- `applyZoom()` disables `#zoomReset` at 100%.
- Markup: `#learnMoreBtn` and `#learnMoreMenu` (`#openTeacher`, `#openProjects`) in `.ltop`; the two tabs get `.extraTab`, hidden unless active. `TOOL_MENUS` gains `learnMoreMenu`; `openLearnTab(id)` selects and focuses the tab; the tablist arrow keys skip hidden tabs.

## Acceptance criteria
1. A first run of an unfinished lesson shows the card nudge and no banner; Output holds only program output or the `noPrint` line; after the lesson is done, or with the card closed, the banner shows the success message.
2. The Challenges tab shows the amber Mark challenge done (not primary), completes once, then reads ✓ Done!; no "I did it!" text remains.
3. The zoom reset is labeled and named for zoom in both languages and is disabled at 100%.
4. Five tabs are visible; More opens Teacher & Parent and My Projects by mouse and keyboard, the opened tab is selected and focused, leaving it hides it again; Esc returns focus to More; print hides the menu.
5. Existing tests that open these tabs use `openLearnTab()`; axe, localization and keyboard tab tests stay green.

## Test plan
`tests/fewer-choices.spec.js` (AC1–AC4); helpers `openLearnTab()` and `openLearnMore()` in `tests/fixtures.js`; `expectRunSucceeded()` now checks the Errors tab instead of the Output echo.

## Documentation updates
- [x] SPEC.md §2.3 BR-03, §3.3, §4.2, §4.4, §14, baseline; GAP-29 note.
- [x] AGENTS.md §3 test list.
- [x] DESIGN.md Components; PRODUCT.md wording.
- [x] docs/ROADMAP.md.

## Decisions (maintainer, 2026-11-30)
From the second critique: moving Teacher & Parent and My Projects out of the kids' tab row is approved. The zoom reset keeps a word (GAP-29) and is disabled at 100% rather than hidden, so the toolbar does not shift.
