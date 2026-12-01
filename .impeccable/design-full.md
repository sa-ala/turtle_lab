---
name: Turtle Lab
description: Learn Python by drawing with a turtle. Visual system of the coding app (app.html), the Girih workbench (F-033).
colors:
  indigo-950: "#070a1f"
  indigo-900: "#0f1433"
  indigo-800: "#1b2160"
  indigo-700: "#2a327f"
  indigo-600: "#3f489c"
  indigo-500: "#5e67b5"
  indigo-400: "#7c86c9"
  indigo-300: "#a0a8db"
  indigo-200: "#c5c9e6"
  indigo-100: "#e3e6f5"
  indigo-50: "#f4f5fb"
  indigo-wash: "#eef0fb"
  panel-white: "#ffffff"
  code-gutter: "#0b1029"
  turquoise-run: "#14b8a6"
  turquoise-run-hover: "#0d9f90"
  win-teal: "#0f6b62"
  grid-major: "#a7e9df"
  saffron: "#f5a524"
  saffron-ink: "#92400e"
  saffron-label: "#b45309"
  saffron-wash: "#fff8ea"
  saffron-glow: "#fff3dc"
  saffron-done-ink: "#3b1d00"
  pomegranate: "#d6365c"
  pomegranate-ink: "#9f1239"
  pomegranate-wash: "#fdecef"
  pomegranate-edge: "#f0b4c3"
  robo-teal: "#2ec4b6"
  hc-black: "#000000"
  hc-turquoise: "#2ef2d8"
  hc-yellow: "#ffe100"
  hc-error-well: "#35151b"
typography:
  headline:
    fontFamily: "Readex Pro, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "20px"
    fontWeight: 600
    lineHeight: 1.35
  title:
    fontFamily: "Readex Pro, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "18px"
    fontWeight: 600
  brand:
    fontFamily: "Readex Pro, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "17px"
    fontWeight: 600
    lineHeight: 1.2
    letterSpacing: "-0.01em"
  body:
    fontFamily: "Readex Pro, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "15px"
    fontWeight: 400
    lineHeight: 1.45
  label:
    fontFamily: "Readex Pro, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "14px"
    fontWeight: 600
  label-small:
    fontFamily: "Readex Pro, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "13px"
    fontWeight: 500
    lineHeight: 1.4
  rail-label:
    fontFamily: "Readex Pro, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "11px"
    fontWeight: 500
    lineHeight: 1.2
  code:
    fontFamily: "JetBrains Mono, ui-monospace, SFMono-Regular, Menlo, Consolas, monospace"
    fontSize: "16px"
    lineHeight: "24.8px"
  code-small:
    fontFamily: "JetBrains Mono, ui-monospace, SFMono-Regular, Menlo, Consolas, monospace"
    fontSize: "13px"
    lineHeight: 1.5
rounded:
  pill: "999px"
  bubble: "16px"
  panel: "14px"
  nav: "12px"
  control: "10px"
  title-picker: "8px"
  checkbox: "4px"
spacing:
  hair: "2px"
  xxs: "4px"
  xs: "6px"
  sm: "8px"
  md: "10px"
  lg: "12px"
  xl: "16px"
  xxl: "20px"
  header: "56px"
  rail: "76px"
  lesson-bar: "68px"
  toolbar: "60px"
  phone-bar: "64px"
components:
  button-run:
    backgroundColor: "{colors.turquoise-run}"
    textColor: "{colors.indigo-950}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    padding: "0 20px"
    height: "42px"
  button-run-hover:
    backgroundColor: "{colors.turquoise-run-hover}"
  button-stop-active:
    backgroundColor: "{colors.pomegranate}"
    textColor: "{colors.panel-white}"
    rounded: "{rounded.pill}"
    padding: "0 16px"
    height: "42px"
  button-stop-active-hover:
    backgroundColor: "{colors.pomegranate-ink}"
  button-stop-idle:
    backgroundColor: "{colors.indigo-50}"
    textColor: "{colors.indigo-500}"
    rounded: "{rounded.pill}"
    height: "42px"
  button-go-on:
    backgroundColor: "{colors.indigo-800}"
    textColor: "{colors.panel-white}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    padding: "0 18px"
    height: "42px"
  button-go-on-hover:
    backgroundColor: "{colors.indigo-700}"
  button-quiet:
    backgroundColor: "{colors.panel-white}"
    textColor: "{colors.indigo-700}"
    typography: "{typography.label-small}"
    rounded: "{rounded.pill}"
    padding: "0 14px"
    height: "38px"
  button-icon:
    backgroundColor: "{colors.panel-white}"
    textColor: "{colors.indigo-700}"
    rounded: "{rounded.control}"
    size: "40px"
  button-challenge:
    backgroundColor: "{colors.saffron-wash}"
    textColor: "{colors.saffron-ink}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    padding: "0 16px"
    height: "40px"
  button-challenge-done:
    backgroundColor: "{colors.saffron}"
    textColor: "{colors.saffron-done-ink}"
    rounded: "{rounded.pill}"
  mode-switch:
    backgroundColor: "{colors.indigo-wash}"
    rounded: "{rounded.pill}"
    padding: "3px"
  mode-switch-selected:
    backgroundColor: "{colors.panel-white}"
    textColor: "{colors.indigo-900}"
    rounded: "{rounded.pill}"
    height: "34px"
  nav-rail-item:
    backgroundColor: "{colors.indigo-800}"
    textColor: "{colors.indigo-200}"
    typography: "{typography.rail-label}"
    rounded: "{rounded.nav}"
    width: "64px"
  nav-rail-item-current:
    backgroundColor: "{colors.turquoise-run}"
    textColor: "{colors.indigo-950}"
  panel:
    backgroundColor: "{colors.panel-white}"
    rounded: "{rounded.panel}"
  code-board:
    backgroundColor: "{colors.indigo-900}"
    textColor: "{colors.indigo-100}"
    typography: "{typography.code}"
  code-gutter-current:
    backgroundColor: "{colors.saffron}"
    textColor: "{colors.saffron-done-ink}"
  code-gutter-error:
    backgroundColor: "{colors.pomegranate}"
    textColor: "{colors.panel-white}"
  tab-active:
    textColor: "{colors.indigo-900}"
    typography: "{typography.label-small}"
    height: "38px"
  changed-tag:
    backgroundColor: "{colors.saffron-wash}"
    textColor: "{colors.saffron-ink}"
    rounded: "{rounded.pill}"
    padding: "0 6px"
---

# Design System: Turtle Lab

Scope: the coding app, `app.html`, as built in F-033 (CSS block "F-033: Girih workbench" at the end of `<style>`). The landing page `index.html` still carries the previous look (green, violet, berry on a lavender desk) and is out of scope here.

## Overview

**Creative North Star: "The Girih Workbench"**

The app is one workbench that owns the window. A deep indigo L-shaped frame (the header across the top, the rail down the start side) holds a pale indigo ground. On the ground, white panels with 1 px indigo hairlines and 14 px corners: the lesson bar, the lesson strip, the code panel and the drawing panel. Code and drawing sit side by side at full height; everything else (lessons, gallery, projects, help, badges) slides out from the rail as a side panel and goes away again.

The world is girih tilework translated to an interface: one indigo ramp for structure, three meaning colours on top of it, and one signature, a girih rosette per level with one kite petal per lesson. The code board is the darkest surface (indigo 900), the drawing is white graph paper edge to edge. Surfaces are flat; elevation is kept for things that float over the workbench (side panels, menus, Robo's bubble, toasts).

Learners are 10 to 18. The workbench is calm and serious enough to be taken seriously, with friendliness carried by Robo, the rosettes and the plain-language copy, not by decoration.

**Key Characteristics:**
- Indigo frame (header plus rail), pale indigo ground, white hairline panels, dark indigo code board, white graph paper.
- Colour by meaning only: turquoise runs, saffron marks the challenge and "where you are", pomegranate marks errors and an active Stop, deep indigo carries "go on".
- Readex Pro for Latin and Arabic alike; JetBrains Mono for code. Both self-hosted.
- Pills for actions, 10 px rounded squares for icon buttons, 14 px panels.
- Flat at rest; shadows only on overlays.
- Full RTL mirroring with code, output and the gutter staying LTR; a complete black-and-white high-contrast theme.

## Colors

One indigo ramp does all the structural work; three meaning colours each own one job.

### Primary
- **Frame Indigo** (indigo-800): the header and rail (and the phone lesson bar), Robo's bubble edge, the active tab underline, and "go on" buttons: Next step, the lesson strip's Next. Hover goes to indigo-700.
- **Indigo ramp** (indigo-950 to indigo-50): indigo-900 is text and the code board; indigo-700 is quiet-button text and the progress count; indigo-600 is secondary text (meta line, labels, the Goal lead-in); indigo-500 is the focus ring and done rosette petals; indigo-400 the gutter numbers; indigo-300 and indigo-200 control borders and rail text; indigo-100 every hairline; indigo-50 the ground and hover wash.

### Secondary
- **Run Turquoise** (turquoise-run, hover turquoise-run-hover): Run, the current rail item on desktop and the current phone bar item, the progress fill, the turtle's start arrow, and (as grid-major) the 100 px lines of the graph paper. Text on it is indigo-950, never white.
- **Win Teal** (win-teal): the lesson strip's completion line only.

### Tertiary
- **Saffron** (saffron, saffron-ink, saffron-label, saffron-wash, saffron-glow, saffron-done-ink): the challenge and "where you are now". Mark challenge done (wash with saffron border and ink; filled saffron once done), the Challenge lead-in (saffron-label), the current level's rosette (saffron-glow disc, saffron petals), the active row in the lessons list, the current Step line (saffron gutter chip, 20% saffron wash on the line), the paused banner, the run nudge, Variables' "changed" tag.
- **Pomegranate** (pomegranate, pomegranate-ink, pomegranate-wash, pomegranate-edge): errors and Stop while it can stop. The error gutter chip and the line wash, the error banner and Errors well (wash with pomegranate-edge border), filled Stop during a run (hover pomegranate-ink).

### Neutral
- **Panel White** (panel-white): every panel, the lesson bar, menus, side panels, the drawing paper.
- **Indigo Wash** (indigo-wash): the mode switch track and the running banner.
- **Code Gutter** (code-gutter): the line-number column beside the code board.
- **Robo Teal** (robo-teal): Robo's default body colour (learner-customisable).
- **High-contrast set** (hc-black, hc-turquoise, hc-yellow, hc-error-well): see Components, High contrast.

### Named Rules
**The One Job Rule.** Turquoise = run. Saffron = challenge, current level, current step line. Pomegranate = error, and Stop only while it can stop. Indigo-800 = frame and "go on". A new control borrows a meaning colour only if it means that thing.

**The Ink-on-Turquoise Rule.** Text and icons on turquoise or filled saffron are dark (indigo-950, saffron-done-ink); white sits only on indigo-800 and above, and on pomegranate.

**The Quiet Stop Rule.** At rest Stop is indigo-50 with indigo-500 text, not faded red; it turns pomegranate only during a run.

## Typography

**Interface Font:** Readex Pro (variable 300 to 700, Latin and Arabic subsets in `assets/fonts/`), falling back to system-ui.
**Code Font:** JetBrains Mono (400 to 700, Latin subset), falling back to ui-monospace.

**Character:** A single humanist sans that is equally at home in Latin and Arabic, so both languages carry the same weight and rhythm; a clear, wide mono for code.

### Hierarchy
- **Headline** (600, 20px, 1.35): the lesson title picker in the lesson bar (18px on phones).
- **Title** (600, 18px): side panel titles. Panel heads ("Drawing") use 600 at 15px.
- **Brand** (600, 17px, -0.01em): "Turtle Lab" in the header, with the tagline at 13px/400 in indigo-300 beside or under it.
- **Body** (400, 15px, 1.45): goal and challenge in the lesson strip; 14px for banners, output and errors.
- **Label** (600, 14px): buttons. Run is 700 at 15px. Lead-ins (Goal, Challenge, Variables, "Almost there!") are 600 to 700 in their meaning colour.
- **Label small** (500, 13px): meta line, tabs, mode switch, Step speed; 600 when selected or current. Save status and cursor position are 12px.
- **Rail label** (500, 11px): rail item names under their icons; 12px in the phone bar.
- **Code** (JetBrains Mono, 16px / 24.8px): editor and gutter; 13px / 20px on phones. Variables and inline code chips use 13px mono.

### Named Rules
**The Code Stays Latin Rule.** Code, output, the gutter, Variables and code chips are LTR and mono in both languages.

**The Same Face Rule.** Arabic and English use the same family and weights; never substitute a system Arabic face or bold Arabic to compensate.

## Layout

The page is a grid: the rail column (76px) and the work column, under a 56px header. The work column is exactly the window height under the header: a 68px lesson bar, the lesson strip, then the workbench (code panel `minmax(0, 560px)` beside the drawing panel taking the rest, 10px gaps and padding). The code panel stacks toolbar (60px), step row (only during Step runs), the code board (flexes), Variables (during Step), then Output / Errors. The drawing panel stacks its head (60px), the paper (flexes) and the Turtle strip. Side panels open from the rail edge over the workbench (460px wide, Gallery 720px) with a 28% indigo scrim that only dims.

- **Above 1180px:** as above; rail items show icon plus label.
- **861 to 1180px:** rail 64px, icon-only items (labels kept for screen readers), code and drawing equal halves, 8px gaps; rosettes shrink to 20px (current 32px); save status hidden.
- **860px and below:** one column in the order of the loop: indigo header (48px) with the lesson title and previous / next on the same indigo, then the lesson strip, code board (200px), the Run row under the code, the drawing (340px) with its controls floating over the paper, then Output / Errors. Only the current level's rosette shows. The rail becomes a 64px bottom bar with three items: Lessons, Code and drawing, More (Gallery, Projects, Help, Badges, High contrast). Side panels become full-width sheets above the bar. Stop collapses to a 42px square icon button.
- **380px and below:** tighter gaps (4px) and paddings on the Run row, mode switch and drawing controls.

Spacing follows a 2 / 4 / 6 / 8 / 10 / 12 / 16 / 20px scale. Toolbars pad 8 × 12px; the lesson strip 10 × 16px; side panel content 16 × 18px.

**RTL:** the grid mirrors with logical properties (rail on the right, side panels from the right, the lesson bar's rosettes and previous / next on the left). Previous / next chevrons flip. The code board, its gutter (always on the left), output and Variables stay LTR.

## Elevation & Depth

Flat by default. Panels on the ground have a hairline and no shadow; depth between frame, ground and panel comes from tone (indigo-800, indigo-50, white). Shadows appear only on things that float above the workbench.

### Shadow Vocabulary
- **Panel overlay** (`box-shadow: 0 16px 48px rgba(15, 20, 51, .22)`): side panels.
- **Float** (`box-shadow: 0 12px 32px rgba(15, 20, 51, .16)`): menus (More, Tools, Robo's menu), toast.
- **Bubble** (`box-shadow: 0 12px 28px rgba(15, 20, 51, .2)`): Robo's speech bubble.
- **Chip** (`box-shadow: 0 6px 16px rgba(15, 20, 51, .18)`): the New output chip over the paper.
- **List lift** (`box-shadow: 0 -8px 20px rgba(15, 20, 51, .10)`): the open Turtle list rising over the paper.
- **Selected segment** (`box-shadow: 0 1px 2px rgba(15, 20, 51, .14)`): the selected mode in the mode switch.
- **Nudge halo** (`box-shadow: 0 0 0 4px rgba(245, 165, 36, .35)`): Mark challenge done when the app nudges.

### Named Rules
**The Flat Workbench Rule.** Nothing docked in the workbench casts a shadow; only overlays do, and every shadow is tinted indigo-900.

## Shapes

Three corner families. Actions are pills (999px): Run, Stop, Next, Mark challenge done, step buttons, quiet drawing controls, the mode switch and its segments, the language select, the "changed" tag. Icon buttons are 40px rounded squares (10px): More ⋯, previous / next, rail High contrast (44px, 12px). Containers are 14px: panels, the lesson strip, menus; inner wells and banners 10px; Robo's bubble 16px with a 12px rotated-square tail; side panels are square, flush with the rail. The code board and the paper have no corners of their own (the panel clips them).

The signature shape is the girih rosette: a 28-unit circle holding one kite petal per lesson in the level, arranged radially.

Borders are 1px hairlines (indigo-100) on panels, 1px indigo-200 on fields and icon buttons, 2px on Mark challenge done and Robo's bubble, and 2px white everywhere in high contrast.

## Components

### Header and rail (the frame)
- **Header:** 56px indigo-800 bar across the window: the 🐢 logo (30px, no tile), "Turtle Lab" with the tagline, and the language select at the end (a transparent pill with an indigo-600 border).
- **Rail:** 76px indigo-800 column on the start side: Lessons, Gallery, Projects, Help, Badges as 64px items (20px stroked SVG icon, 1.8 stroke, over an 11px label, indigo-200). Hover indigo-700 with white text; the open panel's item is turquoise with indigo-950 text. Robo docks at the bottom of the rail; High contrast (44px icon button) sits under Robo and inverts to white when pressed.
- **Focus on the frame** is a white ring, not indigo or saffron.
- **Phone bottom bar:** the rail turns into a 64px bar of three equal items (Lessons, Code and drawing, More). The current item fills turquoise. More opens a menu with Gallery, Projects, Help, Badges and High contrast.

### Lesson bar with girih rosettes
- White, 68px, hairline under it. Start side: the lesson picker (a borderless select styled as the headline, with a chevron; indigo-50 on hover) over the meta line (level · concept, 13px indigo-600).
- End side: 13 rosettes (26px, 5px apart), one per level, then the count "16 / 51" (13px 600, tabular) and previous / next icon buttons.
- **Rosette states:** to-do petals are indigo-200 outlines; done petals fill indigo-500; a fully done level gets an indigo-100 disc; a petal just completed fills saffron; the current level is 38px with a saffron-glow disc, saffron border and saffron petals.
- **Phones:** the bar joins the indigo header (white title, indigo-200 meta, only the current rosette on an indigo-700 disc).

### Lesson strip
- A 14px white panel under the bar: **Goal** (indigo-600 lead-in) and **Challenge** (saffron-label lead-in, divided by a hairline) on one line, then Mark challenge done and the "More about this lesson →" link (indigo-700, underlined in indigo-300).
- **Mark challenge done:** saffron-wash pill, 2px saffron border, saffron-ink label with an empty 12px square box. Done: filled saffron, saffron-done-ink with a check. The nudge adds the saffron halo and a 13px saffron-ink line in the link's place (two lines at most, so the workbench never moves).
- **Completion:** the goal gives way to a 16px win-teal line, the button pops once (0.45s) and seven small stars burst and fade (0.75s, `cubic-bezier(.16, 1, .3, 1)`); Next ("Next: ‹title› →") appears as the indigo-800 go-on pill. Under reduced motion there is no pop and no burst.

### Code panel toolbar and mode switch
- Run first: turquoise pill, 42px, 700 label with a drawn play triangle. Stop beside it: quiet at rest, pomegranate while a run can be stopped, with a drawn square. Then the mode switch: an indigo-wash pill track with Normal / Step-by-step segments; the selected one is white, indigo-900, 600. The More ⋯ icon button sits at the end.
- **Disabled controls** keep full opacity and use indigo-500 text on indigo-50 (Stop) or a dashed indigo-200 border (step buttons).

### Step row and banners
- Appears only during a run under the toolbar. The banner is a 10px well: indigo-wash while running, saffron-wash with saffron border and ink while paused, pomegranate-wash with pomegranate border on error, a turquoise tint on success. Its lead ("Paused.", "Almost there!") is 700 and code inside it is a white mono chip.
- Pause, Next step, Continue are 38px pills: white with an indigo-300 border; Next step fills indigo-800. Step speed sits at the end of the row as a pill select.

### Code board with gutter chips
- indigo-900 board, indigo-100 text, white caret, JetBrains Mono. The gutter is code-gutter with indigo-400 numbers, always on the left.
- The current Step line: the gutter number becomes a saffron chip (700, saffron-done-ink) and the line gets a 20% saffron wash with a thin saffron edge. An error line: pomegranate chip with white number, 32% pomegranate wash on the line.
- Focus ring sits inside the board (offset -3px). Code is monochrome (no syntax colours yet).

### Variables
- A plain list on white under the code during Step runs: "Variables" (13px 600 indigo-600), then `name = value` rows in 13px mono (names 600, "=" in indigo-500). A variable that just changed carries a small saffron-wash pill tag "changed".

### Output and Errors
- Tabs (38px, 13px) with a 2px indigo-800 underline on the active one; status (saved time, cursor position in mono) on the end side. Output is plain text on the panel; Errors is a 10px well that turns pomegranate-wash with a pomegranate-edge border when it holds an error. An 8px indigo-600 dot marks the Output tab when it has unseen output.

### Drawing pane and floating controls
- Head (60px): "Drawing", then quiet controls: the zoom group (one pill holding −, 100%, +, ↺ Zoom), Clear, and Tools.
- The paper fills the pane: white with a 10px indigo-100 grid and a 100px grid-major grid, both centred on the turtle's start; a turquoise arrow marks the start. Skulpt's canvases keep their run size, centred, so later layout changes crop or pad instead of stretching.
- On phones the head disappears and its controls float over the top of the paper.
- The New output chip floats over the bottom of the paper (chip shadow).

### Turtle strip
- A 40px strip under the paper: "Turtle" (600 indigo-700) with a chevron. Its list opens upward over the paper (list lift shadow, up to 45% of the pane) so the paper never resizes.

### Side panels and menus
- White, square, flush with the rail, panel overlay shadow; 18px 600 title with a close button, optional underline tabs, scrolling content. Cards inside are 12px with hairlines. The active row in the lessons list is saffron-glow with a saffron number disc.
- Menus (More ⋯, Tools, phone More): white, 14px, hairline, float shadow, 40px full-width rows with 10px corners.

### Robo's bubble
- White bubble, 2px indigo-800 edge, 16px corners, 600 text, bubble shadow, with a rotated-square tail on the side that points at Robo. Robo docks in the rail (bottom end corner above the bar on phones), tucks partly off-edge at rest over the code or drawing, and never covers the code, the drawing, either toolbar or the lesson strip.

### High contrast
- `body.hc`: frame, panels and code board turn black with 2px white borders; text white. Run and the current rail item are hc-turquoise with black text; the challenge, current rosette, current Step line, Goal / Challenge lead-ins and the active tab underline are hc-yellow; the error line keeps a pomegranate tint with a white edge and a white gutter chip; the Errors well is hc-error-well. Focus rings are hc-yellow. The paper stays white with grey grids. Go-on buttons (Next, Next step) invert to white with black text.

### Print
- The header, rail, workbench, side panels and scrim are hidden; printing is for the syntax sheet (Teacher & Parent → Print syntax sheet).

## Do's and Don'ts

### Do:
- **Do** take every colour from the `--g-*` tokens (or the older names remapped onto them: `--bg`, `--ink`, `--muted`, `--brand`, `--accent`, `--danger`, `--line`).
- **Do** keep Run the only turquoise action and the first control in the code panel.
- **Do** give new tools a rail entry and a side panel rather than a new region in the workbench.
- **Do** use stroked 20px SVG icons (1.8 stroke, round caps) in the frame and icon buttons.
- **Do** use logical properties (`inset-inline-start`, `margin-inline-start`) so RTL mirrors for free; keep code, output, Variables and the gutter LTR.
- **Do** ship a `body.hc` rule (black, 2px white borders, turquoise / yellow meaning colours) with every new component, and check 1440, 1280, 1024 and 390px in both languages.
- **Do** keep state changes in place (banners, chips, tags) so a run never shifts the workbench.
- **Do** keep motion short and cut it under `prefers-reduced-motion` (scrolls become instant, no pop or burst, no Robo hops).

### Don't:
- **Don't** use saffron or pomegranate as decoration; saffron means challenge or "you are here", pomegranate means error or active Stop.
- **Don't** put white text on turquoise or filled saffron.
- **Don't** add shadows to docked panels or cards; shadows are for overlays.
- **Don't** box the drawing inside a card with margins; the paper fills its pane.
- **Don't** fade disabled controls to near-invisible; use indigo-500 text and dashed or hairline borders.
- **Don't** load fonts or assets from a CDN; Readex Pro and JetBrains Mono are self-hosted for privacy and offline use.
- **Don't** use continuous or looping animation.
