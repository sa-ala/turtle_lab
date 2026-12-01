# F-034: The error is said once

| Field | Value |
| --- | --- |
| Status | Done |
| Priority | P2 |
| Size | S |
| Depends on | F-033, GAP-28, GAP-48 |
| Related gaps | GAP-28 (SPEC.md §13) |
| Owner / agent | Claude Code |

## Problem

When a run fails, the learner reads the same message twice. GAP-28 put the friendly message and the line in the status banner above the code, because the Errors tab was often below the fold. The Errors tab still opens with the same heading ("Almost there!") and the same message, then Technical details (SPEC.md §4.4, §7.4). On the 1024 px workbench the second copy takes about 150 px from the code board. On phones it sits under the drawing. The F-033 error board shows one banner and an **Errors · 1** tab, and the finish review listed the duplicate as a cited departure (`.impeccable/surfaces/app.md`).

## Goals

- The friendly message appears once, in the banner above the code, as it does now.
- The Errors tab says that there is an error (**Errors · 1**, in pomegranate) and holds only what the banner does not: Technical details (the raw error).
- Screen readers still hear the message once, at the moment of the error.

## Non-goals

- No change to the wording of any error (GAP-48 settled it), to the line highlight, or to how errors are detected.
- No "Need a hint?" button.
- No change to Output.

## User experience

1. A run fails. The banner shows "**Almost there!** ‹message› Check line N." (unchanged), and the line is highlighted (unchanged).
2. The results switch to the Errors tab, as now. Its label reads **Errors · 1** in pomegranate.
3. The Errors panel shows only a **Technical details** disclosure, closed, holding the raw Python error.
4. The next run, a lesson change, Reset lesson code or an edit to the code (which returns the banner to its idle text) set the tab back to **Errors** and the panel back to "No errors yet…".
5. Stop is not an error (GAP-47): the label stays **Errors**.
6. High contrast: the count label is white text with a yellow underline when the tab is selected, like the other tabs. Arabic: "الأخطاء · 1"; the number stays a Western digit, as elsewhere in the app.

| Key | en | ar |
| --- | --- | --- |
| `errorsCount` | Errors · N | الأخطاء · N |

## Technical design

- `friendly()`: `E.err.innerHTML` becomes the Technical details `<details class="errDetails">` only (the raw text through `esc()`). The banner (`setDebugInfo`) and `announce()` are unchanged.
- New `errorsTabUI()`: reads the panel (an `.errDetails` inside `#err` means one error) and sets the Errors tab's text to `T("errorsCount")(1)` with a `has-error` class, or back to `T("errorsTab")`. A `MutationObserver` on `#err` calls it, so every path that fills or clears the panel (friendly errors, run start, `lessonFresh()`, Reset lesson code, Stop, Clear, a language switch) keeps the label right without each one remembering to. `applyLang()` also calls it. The panel keeps its pomegranate tint while it holds the details (GAP-43).
- CSS (F-033 block): `.runTabs .tab.has-error { color: var(--g-pom-ink); font-weight: 600 }`; in high contrast, `#fff`.
- No storage and no run or step impact.

## Acceptance criteria

1. After lesson 13's starter runs, `#debugInfo` holds the friendly message, `#err` contains no copy of it, and `#err` holds a closed `details` with the raw error.
2. The Errors tab reads "Errors · 1" in English and "الأخطاء · 1" in Arabic, is selected, and has the pomegranate colour. After a language switch, it still shows the count in the new language.
3. A following successful run, a lesson change, Reset lesson code and Stop each return the label to "Errors" / "الأخطاء" and the panel to the No errors text.
4. The screen-reader announcement still contains "Almost there!" and the message, once.
5. axe reports no serious or critical issue with the error state, in normal and high contrast, in both languages.

## Test plan

- `tests/fixes.spec.js` or a new block in `tests/workbench.spec.js`: AC1 to AC4 in both languages.
- Update the tests that read the friendly message from `#err` to read it from `#debugInfo`.
- `tests/a11y.spec.js`: the error state already runs axe; keep it green.

## Documentation updates

- [x] SPEC.md §7.4 (error presentation), §3.3 (results row), §12.1
- [x] docs/ROADMAP.md row and status
- [x] `.impeccable/surfaces/app.md`: remove the cited departure

## Open questions

- None. The behaviour follows the approved F-033 error board.
