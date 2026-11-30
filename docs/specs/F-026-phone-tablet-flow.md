# F-026: Phone and tablet flow (code, Run and drawing close together)

| Field | Value |
| --- | --- |
| Status | Done |
| Priority | P2 |
| Size | M (1 PR) |
| Depends on | F-019 (lesson-first layout), F-025 (calmer first screen) |
| Related gaps | GAP-26 (narrow grid), GAP-30 (sidebar width) |
| Owner / agent | |

## Problem
The 2026-11-30 design critique of `app.html` found the drawing far from Run on smaller screens. PRODUCT.md calls the drawing the learner's reward, and a learner alone on a tablet or phone has to scroll to find it after every run. Measured on `main` after F-025 (SPEC.md §11.2):

| Width | Lesson sidebar | Run | Drawing (stage top) |
| --- | --- | --- | --- |
| 390 px phone | 147–636 px (full level list) | 967 px | 1,963 px (about 2.3 screens) |
| 800 px | 148–637 px | 932 px | 1,797 px |
| 1024 px tablet | sidebar column beside the editor | 380 px | 1,247 px (drawing under the editor) |

Below 860 px the order is header, the whole lesson sidebar, lesson card, editor (a fixed 402 px code area), output, drawing. Between 861 and 1180 px the drawing sits under the editor because the sidebar takes the first column.

## Goals
- Phones (≤ 860 px): Run is on the first screen, and after a run that draws, the drawing is in view without the learner hunting for it.
- Tablets (861–1180 px): code and drawing side by side by default, like desktop.
- No change above 1180 px.

## Non-goals
- No Code / Drawing view switcher or tabs.
- No change to the Learning Area tabs, Robo's dock or the lesson card's content (Robo covering the card's ▾ toggle at 390 px and the Learning Area tabs scrolling sideways are separate items).
- No new storage keys; `tl.side.v1` keeps its values.
- Step mode keeps its current behavior (no automatic scrolling while stepping).

## User experience

### Phones (≤ 860 px)
1. **Lesson picker.** The sidebar shows only its heading, the progress line and bar, and the lesson dropdown. The level list is hidden behind an **All lessons ▾** button (`aria-expanded`, `aria-controls="lessonList"`), which opens it in place (still at most 260 px, scrolling inside) and reads **Hide lessons ▴** while open. The open state is not stored. The sidebar's collapse button (◀) is hidden at this width; a stored `tl.side.v1 = 1` does not hide the picker on phones.
2. **Shorter code area.** The code area is 280 px tall (about 10 lines at the current size) instead of 402 px. It still scrolls inside.
3. **Jump to the drawing.** After a **Normal-mode** run that **finishes without error** (or starts listening for keys and clicks, F-023) **and has drawn something**, the page scrolls so the drawing is in view, unless at least half of the stage is already visible. It scrolls smoothly, or instantly with `prefers-reduced-motion`. Not after an error (the learner stays at the red line), not while a program waits for `input()` (the answer row is under the code), not in Step mode.
4. **Back to code.** After an automatic jump, an **↑ Back to code** button appears in the drawing card's header. It scrolls back to the code area and focuses the editor, then hides. It also hides when the learner edits the code or the next run starts. Phones only.

Resulting positions target, at 390×844 in English: Run within the first screen (≤ 844 px, estimated about 700 px); the stage top about 1,500 px (from 1,963 px), reached automatically after a run.

### Tablets (861–1180 px)
5. **Code beside drawing.** When the learner has never chosen (no `tl.side.v1`), the sidebar starts collapsed to its 68 px rail at this width, and the grid becomes rail | editor | drawing, with the Learning Area under the editor and drawing. Expanding the sidebar (◀/▶) restores today's tablet layout and stores the choice, as now. A stored `0` keeps it expanded; a stored `1` keeps it collapsed. At 1024×768 the drawing starts beside the editor, level with the lesson card.

### RTL and high contrast
Everything mirrors in Arabic (the rail on the right; the drawing on the left of the editor on tablets). The new buttons have high-contrast styles. The jump and Back to code work the same in both languages.

### Strings

| Key | en | ar |
| --- | --- | --- |
| `allLessons` | All lessons ▾ | كل الدروس ▾ |
| `hideLessonList` | Hide lessons ▴ | إخفاء الدروس ▴ |
| `backToCode` | ↑ Back to code | ↑ العودة إلى الكود |

## Technical design
- Markup: `#allLessons` button after the lesson select in `.controls`; `#backToCode` button in the drawing card header (hidden by default).
- CSS: one commented block appended at the end of `<style>`: the phone picker (`body:not(.phone-lessons-open) .side .lessons {display:none}` at ≤ 860 px, the collapse button hidden there, the collapsed-class rules neutralized there), the 280 px code area at ≤ 860 px, the tablet three-column grid for `body.lessons-collapsed` at 861–1180 px, `body.hc` and `[dir="rtl"]` variants.
- JS:
  - `init()`: if `store.get(K.side)` is `null` and the viewport is 861–1180 px wide, add `lessons-collapsed` without storing it.
  - A `phoneJump()` helper called from the run-settled path (Normal mode, success or listening, drawing present, ≤ 860 px, stage less than half visible). It uses `scrollIntoView` with `behavior` from `prefers-reduced-motion` and shows `#backToCode`.
  - `#backToCode`, `#allLessons` handlers in `bind()`; labels in `applyLang()`.
- No run/step changes beyond the post-run hook; the `runToken` guard decides whether the result still belongs to the current run.

## Acceptance criteria
1. At 390×844 and 800×1000, in English and Arabic: the level list is hidden, the dropdown and progress show, and Run's top is within the first screen.
2. All lessons ▾ opens and closes the level list with correct `aria-expanded` and label; picking a lesson from the list or the dropdown works as before.
3. At 390×844, after running lesson 1 in Normal mode, the stage is at least half in view; Back to code then brings the code area into view, focuses the editor and hides itself.
4. No jump after an error (lesson 13), during an `input()` wait, in Step mode, or when the stage is already at least half visible. No jump above 860 px.
5. With `prefers-reduced-motion: reduce` the jump is instant.
6. At 1024×768 with no stored `tl.side.v1`: the sidebar is a rail, the drawing is beside the editor, and the stage top is within the first screen. Expanding the sidebar stores `0` and restores the stacked tablet layout after a reload; a stored `0` is respected on first load.
7. Above 1180 px nothing changes (existing layout tests pass).
8. axe: no serious or critical issues at 390 and 1024 px in both languages, with the lesson list open and with Back to code shown. Localization test stays green.

## Test plan
- New `tests/responsive.spec.js` for AC1–AC6 (390, 800, 1024 px; English and Arabic; reduced motion via `page.emulateMedia`).
- `tests/a11y.spec.js`: AC8.
- `tests/storage.spec.js`: the stored `tl.side.v1` cases at 1024 px.
- Existing `layout.spec.js` (1280/1440) unchanged.
- Manual: a real phone if available (touch scrolling, the jump with the on-screen keyboard closed), high contrast, landscape phone (about 844×390).

## Documentation updates
- [ ] SPEC.md §3.3 (Course sidebar, Drawing), §4.4 (after a run on phones), §9 (`tl.side.v1` default by width), §11.2 (responsive table), §14 test map, baseline.
- [ ] AGENTS.md §3 test list.
- [ ] DESIGN.md Layout (phone and tablet behavior).
- [ ] docs/ROADMAP.md status.

## Decisions (maintainer, 2026-11-30)
From the critique follow-up: reflow plus an automatic jump to the drawing on phones (not a Code / Drawing switch); the phone sidebar becomes a lesson picker with progress and an All lessons button; tablets (861–1180 px) put code beside the drawing by starting with the sidebar collapsed; spec first, then one implementation PR.

## Implementation notes
- Measured at 390×844 in English: Run at 745 px (from 967) and the stage at 1,619 px (from 1,963); after a run the drawing card is scrolled into view. At 1024×768 the stage starts at 222 px, beside the editor.
- The first-error tip (GAP-34) now also tries spots just above and below the areas it avoids, and weighs covering the error message ten times more than covering code. With the shorter code area at 800 px, every spot next to the robot touched the error banner.
- Tests that need a specific sidebar state at narrow widths (GAP-26 collapsed at 420 px, GAP-30 expanded at 900 px) now seed `tl.side.v1`.

## Open questions
None.
