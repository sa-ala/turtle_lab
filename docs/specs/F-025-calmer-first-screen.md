# F-025: Calmer first screen (slim header, More and Tools menus)

| Field | Value |
| --- | --- |
| Status | Done |
| Priority | P2 |
| Size | M (1 PR) |
| Depends on | F-019 / F-020 (lesson-first layout, editor header bar), F-022 (canvas helpers) |
| Related gaps | — |
| Owner / agent | |

## Problem
A design critique of `app.html` (2026-11-30, 26/40) found the first screen crowded for the primary user, a learner aged 10–18 working alone (PRODUCT.md):

1. **About 38 interactive controls above the fold** at 1440×900. The editor header bar has 7 controls (Run, Stop, Run mode, Reset lesson code, Copy code, Export .py, Load Example; SPEC.md §3.3 "Editor actions"), and the drawing header has 8 (−, 100%, +, Reset, XY, Pointer, Clear, Save PNG; §3.3 "Drawing").
2. **The drawing toolbar wraps** at 1280 and 1440 px, leaving Save PNG alone on a second row.
3. **The header uses about 140 px** (58 px logo, a title up to 3 rem, a subtitle line) and says nothing about the lesson. It pushes the code and the drawing down.

Copy code, Export .py, the coordinate helper (XY), pointer coordinates and Save PNG are used rarely by a beginner. They are always visible, though, and as loud as the controls used on every run.

## Goals
- A slim one-row header (≤ 72 px at ≥ 860 px).
- Editor header bar: Run, Stop and Run mode stay; Reset lesson code and Load Example stay visible; Copy code and Export .py move into a **More ⋯** menu.
- Drawing header: the start hint, the zoom group (− 100% + Reset) and Clear stay; XY, Pointer and Save PNG move into a **Tools ⋯** menu. The drawing header fits on one row at 1280 and 1440 px in both languages.
- Nothing is removed. Every moved action keeps its behavior, persistence and keyboard access.

## Non-goals
- No changes to the phone layout order (sidebar, editor, drawing) below 860 px. That is a separate item (`/impeccable adapt`).
- No change to the lesson sidebar, the lesson card, the Learning Area tabs or Robo.
- No new storage keys. XY and Pointer keep their existing persistence (F-022).
- No renaming of the zoom Reset (GAP-29 decided "Reset").

## User experience

### Header
One row: the logo (40 px) and "Turtle Lab" (about 1.5 rem) linked to `index.html` as today, the subtitle on the same line in muted text, then High contrast and the language selector on the end side. Between 560 and 860 px the subtitle may wrap under the title; below 560 px it is hidden (the landing page carries it). RTL mirrors the row. High contrast is unchanged.

### More ⋯ (editor header bar)
- A quiet secondary button **More ⋯** at the end of the file group, after Load Example.
- It opens a small menu below the button, aligned to its end side (mirrored in RTL), containing **📋 Copy code** and **⬇ Export .py**. Choosing one runs the action exactly as the old buttons did (the copy toast, the `.py` download) and closes the menu.

### Tools ⋯ (drawing header)
- A small button **Tools ⋯** after Clear.
- Its menu contains **📍 XY** and **🖱️ Pointer** as checkable items (✓ shown when on, not by color alone), and **🖼 Save PNG**. Toggling XY or Pointer keeps the existing behavior and persistence; Save PNG works as before.
- While XY or Pointer is on, the Tools button shows a small dot and its accessible name says how many tools are on, so a learner who turned one on can find it again.

### Menu behavior (both menus)
- The button has `aria-haspopup="menu"` and `aria-expanded`. Opening by keyboard focuses the first item.
- ArrowDown/ArrowUp move (wrapping), Home/End jump, Enter/Space activate, Esc closes and returns focus to the button. Tab, a click outside, a run starting or a language switch closes it.
- Only one menu is open at a time; opening one closes the other and Robo's menu.
- The menu stays inside the viewport at every width (clamped, never cut off).
- Hidden when printing. In high contrast: black panel, white border and text, white focus outline.

### Strings

| Key | en | ar |
| --- | --- | --- |
| `moreMenu` | More ⋯ | المزيد ⋯ |
| `moreMenuName` | More file actions | المزيد من إجراءات الملف |
| `toolsMenu` | Tools ⋯ | أدوات ⋯ |
| `toolsMenuName` | Drawing tools | أدوات الرسم |
| `toolsMenuOn` | `(n) => Drawing tools, ${n} on` | `(n) => أدوات الرسم، ${n} مفعّلة` |

Menu items reuse their existing labels (Copy code, Export .py, XY, Pointer, Save PNG and their Arabic forms).

## Technical design
- Markup: wrap `copyBtn` and `pyBtn` in a `role="menu"` panel opened by a new `moreBtn`; wrap `coordToggle`, `pointerToggle` and `pngBtn` in a panel opened by a new `toolsBtn`. **Keep the existing ids**, so the handlers in `bind()` stay. The items become `role="menuitem"`, and XY and Pointer become `role="menuitemcheckbox"` with `aria-checked` in place of `aria-pressed` (update the code that sets it in the F-022 toggles).
- One shared helper pair, `toolMenu(btn, open)` and `toolMenuKey(e)`, modelled on `buddyMenu` / `buddyMenuKey`. Close on outside `pointerdown`, `focusout` leaving the menu, `run()` start and `applyLang()`.
- `applyLang()`: set the two button labels and accessible names, and recompute the Tools "n on" name.
- CSS: one commented block appended at the end of `<style>` for the slim header, the two menu buttons and panels, `body.hc`, `[dir="rtl"]`, the 560/860/1180 px rules and `@media print`.
- Storage: none. Run/step: none (menus only close when a run starts).

## Acceptance criteria
1. At 1280×720 and 1440×900, in English and Arabic, the header is at most 72 px tall, the logo and title still link to `index.html`, and High contrast and the language selector work as before.
2. The editor header bar shows Run, Stop, Run mode (Step speed in Step mode), Reset lesson code, Load Example and More ⋯. Copy code and Export .py are in More ⋯ and work by mouse and keyboard (toast; `.py` download).
3. The drawing header shows the start hint, − 100% + Reset, Clear and Tools ⋯ on **one row** at 1280 and 1440 px in both languages. XY, Pointer and Save PNG are in Tools ⋯ and work by mouse and keyboard; XY and Pointer report `aria-checked` and still persist across reloads.
4. With XY or Pointer on, the Tools button shows the dot and its accessible name reads "Drawing tools, 1 on" / "أدوات الرسم، 1 مفعّلة".
5. Menu keyboard behavior as described; Esc returns focus to the menu button; only one menu (including Robo's) is open at a time; a run start or a language switch closes an open menu.
6. At 390, 800 and 1280 px both menus open fully inside the viewport, in both languages.
7. axe reports no serious or critical issues with each menu open, in both languages and in high contrast; the localization test finds no English in Arabic mode.
8. The lesson card and Run stay above the fold at 1280 and 1440 px in both languages (F-019), and the welcome tour still reaches all 8 stops.
9. Printing hides both menus.

## Test plan
- New `tests/toolbars.spec.js`: AC1–AC6 and AC9 (header height, bar contents, one-row drawing header, menu keyboard, focus return, one menu at a time, close on run/language, Tools indicator, viewport fit at 390/800/1280).
- Update existing tests that click the moved controls (`a11y`, `app`, `canvas-helpers`, `fixes`, `storage`) to open the menu first, through a shared helper in `tests/fixtures.js`.
- `tests/a11y.spec.js`: axe with each menu open, both languages and high contrast (AC7).
- Manual: high contrast, RTL, < 860 px, keyboard only, Print syntax sheet.

## Documentation updates
- [ ] SPEC.md §3.3 (Header, Editor actions, Drawing), §8.3 (XY and Pointer now in Tools), §11.2 (layout and header), §14 test map, baseline.
- [ ] AGENTS.md §3 test list (`tests/toolbars.spec.js`).
- [ ] DESIGN.md: header and the menu component.
- [ ] docs/ROADMAP.md status.

## Decisions (maintainer, 2026-11-30)
Taken from the critique follow-up: a slim one-row header; Copy code and Export .py into More ⋯ (Reset lesson code and Load Example stay visible); XY, Pointer and Save PNG into Tools ⋯ (the zoom group and Clear stay visible); spec first, then one implementation PR. This revises F-019 / F-020's "all file actions visible" choice for Copy and Export only.

## Implementation notes
- The Arabic accessible name of More is "المزيد من إجراءات الملف" (not "إجراءات أخرى للملف"), so it contains the visible label "المزيد" (WCAG 2.5.3, label in name).
- The drawing header puts the title and the start hint on the first row and the controls on a second row: title, hint and every control do not fit on one row in the 1280 px column.

## Open questions
None.
