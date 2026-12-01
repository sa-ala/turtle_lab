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

<!-- impeccable:design-map -->
Name: Turtle Lab
Colors: primary: indigo-950 #070a1f; secondary: turquoise-run #14b8a6; tertiary: saffron #f5a524; neutral: indigo-wash #eef0fb; primary: indigo-900 #0f1433; primary: indigo-800 #1b2160 (+27 more in the sidecar)
Fonts: Readex Pro (headline, title, brand, body, label, label-small, rail-label); JetBrains Mono (code, code-small)
Spacing: hair 2px, xxs 4px, xs 6px, sm 8px, md 10px, lg 12px, xl 16px, xxl 20px, header 56px, rail 76px, lesson-bar 68px, toolbar 60px, phone-bar 64px
Radius: pill 999px, bubble 16px, panel 14px, nav 12px, control 10px, title-picker 8px, checkbox 4px
North Star: "The Girih Workbench"
Rules:
- The One Job Rule. Turquoise = run.
- The Ink-on-Turquoise Rule. Text and icons on turquoise or filled saffron are dark (indigo-950, saffron-done-ink); white sits only on indigo-800 and above, and on pomegranate.
- The Quiet Stop Rule. At rest Stop is indigo-50 with indigo-500 text, not faded red; it turns pomegranate only during a run.
- The Code Stays Latin Rule. Code, output, the gutter, Variables and code chips are LTR and mono in both languages.
- The Same Face Rule. Arabic and English use the same family and weights; never substitute a system Arabic face or bold Arabic to compensate.
- (+1 more)
Elevation:
- Panel overlay: 0 16px 48px rgba(15, 20, 51, .22)
- Float: 0 12px 32px rgba(15, 20, 51, .16)
- Bubble: 0 12px 28px rgba(15, 20, 51, .2)
- Chip: 0 6px 16px rgba(15, 20, 51, .18)
- List lift: 0 -8px 20px rgba(15, 20, 51, .10)
- Selected segment: 0 1px 2px rgba(15, 20, 51, .14)
- Nudge halo: 0 0 0 4px rgba(245, 165, 36, .35)
Don't:
- Don't use saffron or pomegranate as decoration; saffron means challenge or "you are here", pomegranate means error or active Stop.
- Don't put white text on turquoise or filled saffron.
- Don't add shadows to docked panels or cards; shadows are for overlays.
- Don't box the drawing inside a card with margins; the paper fills its pane.
- Don't fade disabled controls to near-invisible; use indigo-500 text and dashed or hairline borders.
- Don't load fonts or assets from a CDN; Readex Pro and JetBrains Mono are self-hosted for privacy and offline use.
- Don't use continuous or looping animation.
Map: app.html
Map: index.html
Map: assets/fonts/
Full: .impeccable/design-full.md (read a section when you need its detail)
