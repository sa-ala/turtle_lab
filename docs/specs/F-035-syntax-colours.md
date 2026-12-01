# F-035: Syntax colours on the code board

| Field | Value |
| --- | --- |
| Status | Done |
| Priority | P2 |
| Size | S |
| Depends on | F-033 |
| Related gaps | — |
| Owner / agent | Claude Code |

## Problem

The code board shows Python in one colour (SPEC.md §3.3, §11.2). Every approved F-033 board colours keywords, numbers and builtins, and the finish review listed the monochrome board as a cited departure (`.impeccable/surfaces/app.md`). Colour helps a 10–18-year-old see the shape of a program: which words are Python's own (`for`, `def`, `if`), which are numbers they can change, and which parts are text or comments.

## Goals

- Keywords, builtins, numbers, strings and comments get distinct colours from the Girih palette, on the dark board and in high contrast.
- The coloured text sits exactly where the typed text is, at every font size, while scrolling in both directions, in both UI languages, and in Chromium and Firefox.
- Typing, the caret, selection, undo, the line highlights and the gutter work as before.

## Non-goals

- No full Python parser: a line-by-line scanner is enough for the course's code.
- No colour in Syntax Help samples, Output or the Gallery.
- No theme switch and no setting.

## User experience

- Colours on the board (`#0f1433`): keywords saffron `#f5c26b` (`for`, `in`, `def`, `if`, `else`, `while`, `return`, `import`, `True`, `False`, `None` and the rest of Python's keywords); builtins indigo-300 `#a0a8db` (`print`, `range`, `input`, `int`, `str`, `len` …); numbers turquoise `#5eead4`; strings rose `#f0b4c3`; comments indigo-400 `#7c86c9` in italics; everything else indigo-100 `#e3e6f5`, as now. Each is at least 4.5:1 on the board.
- High contrast: keywords yellow `#ffe100`, numbers `#2ef2d8`, comments light grey italics, the rest white.
- The current-step line (saffron) and the error line (pomegranate) still tint the whole row behind the coloured text.
- Arabic UI: the code stays left to right, as now.
- No new strings.

## Technical design

- `pyColor(line)`: a small scanner returning escaped HTML for one line, wrapping tokens in `<span class="tk-k|tk-b|tk-n|tk-s|tk-c">`. Strings are single-line (`'…'`, `"…"`, with backslash escapes; an unclosed string runs to the end of the line; a line inside a triple-quoted block is not tracked across lines). Everything goes through `esc()`.
- `renderHighlights()` already writes one `.codeLineHL` row per line into `#highlightInner`, aligned with the textarea (same font, size, line height and padding, scrolled with `syncHighlightScroll()`). Each row now also carries `pyColor()` of its line, with `white-space: pre`.
- The textarea's text becomes transparent (the caret stays white, the selection a translucent indigo), so the coloured row shows through. Both layers turn off ligatures so their glyphs are identical.
- The layer stays `aria-hidden`; screen readers read the textarea as before.
- No storage and no run or step impact.

## Acceptance criteria

1. In lesson 16's starter, `import`, `for` and `in` are keyword-coloured, `range` builtin-coloured, `5`, `360` and `100` number-coloured, in both languages.
2. For every line of every lesson starter, the coloured row's text equals the textarea's line, and its left edge matches the textarea's text start within 1 px, after scrolling down and right, at 16 px and at the 13 px phone size.
3. Typing a character updates the colours immediately, and the caret, selection, undo, Tab indent and the step and error highlights behave as before (the editor tests pass in Chromium and Firefox).
4. axe reports no serious or critical issue, and the board's colours meet 4.5:1 in normal and high contrast.

## Test plan

- `tests/workbench.spec.js`: AC1 in both languages; AC2 over every lesson starter, including a scrolled board and the phone size; a typed edit updates the colours.
- `tests/editor.spec.js` (Chromium and Firefox) unchanged and green.
- `tests/a11y.spec.js` stays green.

## Documentation updates

- [x] SPEC.md §3.3 (code board), §11.2, §12.1
- [x] docs/ROADMAP.md row and section
- [x] `.impeccable/surfaces/app.md`: remove the cited departure

## Open questions

- None. The colours follow the approved boards.
