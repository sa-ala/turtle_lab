---
name: Turtle Lab
description: Learn Python by drawing with a turtle. Visual system of the coding app (app.html).
colors:
  brand-green: "#1da780"
  brand-green-deep: "#08775b"
  mint-glow: "#34d399"
  link-green: "#0b6b52"
  sunflower: "#ffb703"
  challenge-amber: "#f59e0b"
  challenge-amber-ink: "#92400e"
  challenge-cream: "#fff7e6"
  lab-violet: "#6c63ff"
  berry: "#ef476f"
  berry-deep: "#c9184a"
  robo-teal: "#2ec4b6"
  navy-ink: "#14213d"
  slate-muted: "#596579"
  lavender-desk: "#f5f7ff"
  tray-white: "#ffffff"
  hairline-blue: "#d9e1f2"
  pill-wash: "#eef4ff"
  toolbar-mist: "#f8fafc"
  code-night: "#101827"
  code-rail: "#0b1220"
  code-chalk: "#eaf2ff"
  gutter-slate: "#8793a8"
  hc-black: "#050505"
  hc-brand: "#00e5a8"
  hc-accent: "#ffe100"
typography:
  display:
    fontFamily: "Inter, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "clamp(1.8rem, 3vw, 3rem)"
    fontWeight: 700
    letterSpacing: "-0.04em"
  headline:
    fontFamily: "Inter, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "1.05rem"
    fontWeight: 650
  title:
    fontFamily: "Inter, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "1rem"
    fontWeight: 650
  body:
    fontFamily: "Inter, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.5
  label:
    fontFamily: "Inter, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "0.86rem"
    fontWeight: 650
  overline:
    fontFamily: "Inter, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "0.78rem"
    fontWeight: 650
    letterSpacing: "0.06em"
  code:
    fontFamily: "ui-monospace, SFMono-Regular, Menlo, Consolas, monospace"
    fontSize: "16px"
    lineHeight: 1.55
rounded:
  pill: "999px"
  panel: "20px"
  tile: "18px"
  card: "16px"
  field: "14px"
  small: "12px"
spacing:
  xxs: "4px"
  xs: "6px"
  sm: "8px"
  md: "10px"
  lg: "12px"
  xl: "14px"
  xxl: "16px"
components:
  button:
    backgroundColor: "{colors.tray-white}"
    textColor: "{colors.navy-ink}"
    rounded: "{rounded.pill}"
    padding: "10px 14px"
    height: "40px"
  button-run:
    backgroundColor: "{colors.brand-green}"
    textColor: "{colors.navy-ink}"
    rounded: "{rounded.pill}"
    padding: "10px 14px"
    height: "40px"
  button-danger:
    backgroundColor: "{colors.berry-deep}"
    textColor: "{colors.tray-white}"
    rounded: "{rounded.pill}"
  button-file-action:
    backgroundColor: "transparent"
    textColor: "{colors.navy-ink}"
    rounded: "{rounded.pill}"
    padding: "6px 9px"
  button-challenge-done:
    backgroundColor: "{colors.challenge-cream}"
    textColor: "{colors.challenge-amber-ink}"
    rounded: "{rounded.pill}"
  pill-tag:
    backgroundColor: "{colors.pill-wash}"
    textColor: "{colors.slate-muted}"
    rounded: "{rounded.pill}"
    padding: "5px 9px"
  field:
    backgroundColor: "{colors.tray-white}"
    textColor: "{colors.navy-ink}"
    rounded: "{rounded.field}"
    padding: "10px"
  panel:
    backgroundColor: "{colors.tray-white}"
    rounded: "{rounded.panel}"
  lesson-card:
    rounded: "{rounded.card}"
    padding: "10px 14px 12px"
  code-editor:
    backgroundColor: "{colors.code-night}"
    textColor: "{colors.code-chalk}"
    typography: "{typography.code}"
  lesson-row-active:
    textColor: "{colors.brand-green-deep}"
    rounded: "15px"
---

# Design System: Turtle Lab

Scope: the coding app, `app.html`. The landing page (`index.html`) has its own sibling palette and is intentionally not documented here.

## Overview

**Creative North Star: "The Sunny Workbench"**

Turtle Lab is a bright, tidy workspace laid out on a sunlit desk. The page is a pale lavender desk washed by two soft glows of sunlight (warm yellow from the top-left, violet from the top-right). On it sit rounded white trays: the lesson list, the code tray, the drawing tray. Each floats on one soft navy shadow. Inside the trays sit the two serious tools. The **code board** is a dark navy slab with chalk-white monospace text. The **drawing paper** is a white sheet of green and violet graph paper with a green arrow marking where the turtle starts.

The workbench is warm and approachable but never babyish, because the learners are 10 to 18 and should feel taken seriously. It is also never a grown-up IDE: the one dark surface is the code board, and everything around it stays light, rounded and friendly. Controls are soft and tactile: fully rounded pill buttons with chunky bold labels that lift a pixel when touched, with one loud green Run button. Color is functional: green means go and success, amber means challenge and nudges, violet means focus and guidance, berry means stop and errors.

The workbench reads the same in both directions. Arabic mirrors the whole layout (RTL), but the code board, program output and code samples always stay left-to-right. High contrast replaces the whole desk with black and white surfaces and bright neon brand colors.

**Key Characteristics:**
- Light, sunlit desk with frosted white trays; the code board is the only dark surface.
- Fully rounded pills for every button, tag and chip; generous 14 to 20 px corners on everything else.
- One floating shadow level for main panels; flat, hairline-bordered content inside them.
- Color carries meaning (go, challenge, guide, stop), never decoration alone.
- Bold, compact labels (650 to 800 weight) over regular-weight reading text.
- Full RTL mirroring with LTR code; a complete high-contrast theme.

## Colors

A cheerful, functional palette: one fresh green for doing, sunny amber for challenges, a lab violet for guidance and berry for stopping, all set on navy ink and a pale lavender desk.

### Primary
- **Turtle Green** (brand-green): the color of action and success. Run button (gradient to Mint Glow), progress fill start, the start arrow, grid lines on the drawing paper, active tab text in its deep form.
- **Deep Turtle Green** (brand-green-deep): text on light green surfaces such as the active lesson row and the active tab; the readable form of the brand.
- **Mint Glow** (mint-glow): only the light end of the Run button gradient.
- **Link Green** (link-green): inline text-link buttons ("More about this lesson →").

### Secondary
- **Sunflower** (sunflower): sunlight. The top-left page glow, the end of the progress gradient, star icons, focus outline fallback, the accent in high contrast.
- **Challenge Amber** (challenge-amber), **Challenge Amber Ink** (challenge-amber-ink), **Challenge Cream** (challenge-cream): the challenge family. Mark challenge done is a cream pill with an amber border and dark amber text; nudges and the Gallery Step tip use the same trio.

### Tertiary
- **Lab Violet** (lab-violet): guidance and focus. The top-right page glow, the fine 10 px grid on the drawing paper, Robo's focus and move outlines.
- **Berry** (berry): errors and stop highlights (error line markers, the turtle's center mark). **Deep Berry** (berry-deep) is the button form, chosen because white on Berry is only 3.6:1 while white on Deep Berry is about 5.6:1.
- **Robo Teal** (robo-teal): Robo the robot buddy's default body. Learners can recolor it; the default stays teal.

### Neutral
- **Navy Ink** (navy-ink): all text, outlines of Robo, and the tint in every shadow.
- **Slate Muted** (slate-muted): secondary text, level headings, counters, tags.
- **Lavender Desk** (lavender-desk): the page background under the glows.
- **Tray White** (tray-white): panels (at 90% opacity with a 75% white border), cards, fields, plain buttons.
- **Hairline Blue** (hairline-blue): every 1 px divider and card border.
- **Pill Wash** (pill-wash): tag and chip backgrounds, lesson numbers, hover wash on level headings.
- **Toolbar Mist** (toolbar-mist): the editor header bar.
- **Code Night** (code-night), **Code Rail** (code-rail), **Code Chalk** (code-chalk), **Gutter Slate** (gutter-slate): the code board, its line-number rail, its text and its line numbers. Also used for `<pre>` samples and the Output panel.
- **High-contrast set** (hc-black, hc-brand, hc-accent): body.hc swaps the desk to black, panels to #111, ink to white, lines to #555, brand to neon green and accent to bright yellow.

### Named Rules
**The Meaning-First Rule.** Every color says something: green = run, done, progress; amber = challenge, nudge, tip; violet = focus, guidance; berry = stop, error. Do not use a meaning color as decoration.

**The One Dark Slab Rule.** Code Night appears only where code or program output lives (editor, `<pre>`, Output). The page is never dark outside high-contrast mode.

**The Readable Red Rule.** White text never sits on Berry; buttons use Deep Berry.

**The Ink-on-Green Rule.** Text on Turtle Green or Mint Glow is Navy Ink (5.2:1 to 8.3:1), never white (3.1:1 to 1.9:1); in high contrast it is black on the neon green.

## Typography

**Body Font:** Inter, falling back to system-ui, -apple-system and Segoe UI. No web font is downloaded (privacy and offline), so most learners see their system UI font.
**Code Font:** ui-monospace, SFMono-Regular, Menlo, Consolas, monospace.

**Character:** A plain, sturdy sans with heavy labels and calm body text; a system monospace on the code board. Arabic uses the same stack, which falls through to the system Arabic face.

### Hierarchy
- **Display** (700, clamp(1.8rem, 3vw, 3rem), -0.04em): the "Turtle Lab" wordmark in the header only.
- **Headline** (650, 1.05rem): panel headings ("Python Turtle Adventure", "Lesson 1: Your First Line", "Turtle Drawing").
- **Title** (650, 1rem): card headings (This lesson, docs, badges, Gallery pieces).
- **Body** (400, 1rem, line-height 1.45 to 1.5): lesson text, explanations, card paragraphs. Muted paragraphs inside cards use Slate Muted.
- **Label** (650 to 800, 0.78 to 0.88rem): buttons (650), counters and progress text, toolbar buttons (0.82 to 0.86rem), status lines.
- **Overline** (650, 0.78rem, +0.06em, uppercase in English): level headings in the lesson list.
- **Code** (16px / 1.55, monospace): the editor and line rail; `<pre>` and output use the same face at line-height 1.45.

### Named Rules
**The Bold Label Rule.** Anything you press or count is bold (650+); anything you read is regular (400). Do not set paragraphs bold for emphasis; use a labelled lead-in (for example "Goal", "Challenge") instead.

**The Code Stays Latin Rule.** Code, output and Python samples are always LTR and monospace, even in Arabic.

## Layout

A full-width workbench (padding clamp(10px, 1.4vw, 18px)) with a header tray on top and a three-column grid below: lesson sidebar (minmax(230px, 18rem)), code tray (1fr) and drawing tray (1fr), with gaps of clamp(10px, 1.2vw, 16px). The Learning Area (tabs: Syntax Help, Examples, Gallery, Badges, Teacher & Parent) spans the code and drawing columns underneath. The sidebar has a fixed height and its lesson list scrolls inside; it can collapse to a 68 px rail.

- **Above 1180 px:** three columns as above.
- **861 to 1180 px:** the sidebar starts as a 68 px rail so the code and drawing trays sit side by side; if the learner expands it, the drawing tray drops under the code tray.
- **860 px and below:** a single column. The sidebar is a compact lesson picker (select, progress, an All lessons button that opens the 260 px list); the code board is 280 px and the stage 430 px tall. After a run that draws, the page glides to the drawing tray, which shows a small ↑ Back to code pill (instant under reduced motion).
- **RTL:** the grid mirrors (lessons on the right). The code board, rail and output stay LTR.

Spacing is a tight 4 to 16 px rhythm (4, 6, 8, 10, 12, 14, 16). Panel heads use 14 × 16 px padding, toolbars 10 × 14 px, card content 14 to 16 px. The stage is clamp(420px, 58dvh, 640px) tall, and the lesson card sits above the fold at 1280 and 1440 px in both languages.

## Elevation & Depth

Two levels only. The main trays (header, sidebar, code tray, drawing tray, Learning Area) float on one soft navy shadow. Plain buttons get a small lift. Everything inside a tray is flat, separated by Hairline Blue borders and tinted backgrounds. Depth is never stacked: a card inside a panel never gets its own shadow.

### Shadow Vocabulary
- **Tray float** (`box-shadow: 0 14px 35px #14213d22`): the five main trays only.
- **Button lift** (`box-shadow: 0 6px 14px #14213d20`): plain buttons and header selects at rest. Removed on in-tray buttons (file actions, tabs, lesson rows, chips).
- **Paper edge** (`box-shadow: inset 0 0 0 1px #fff, 0 16px 28px #14213d20`): the drawing paper only.
- **Nudge halo** (`box-shadow: 0 0 0 4px #fbbf2455`): the amber halo on Mark challenge done when the app nudges.
- **Dialog** (`box-shadow: 0 24px 60px rgba(15, 23, 42, .28)`): modal dialogs.

### Named Rules
**The One Float Rule.** Only the main trays float. New content goes inside a tray, flat, with a hairline border.

**The Touch Lift Rule.** Plain buttons lift 1 px on hover (`translateY(-1px)`); motion is cut to near zero under `prefers-reduced-motion`.

## Shapes

Soft everywhere, with a clear hierarchy of corners: the bigger the surface, the rounder its corner. Main trays use 20 px; content tiles (docs, badges, boxes) 18 px; the lesson card, Gallery pieces, code samples and the drawing paper 16 to 20 px; fields and the collapse control 12 to 14 px; thumbnails 12 px. Every button, tag, chip, counter and progress bar is a full pill (999 px). Lesson numbers and Robo's parts are circles. The only sharp corners are tabs, which round only their top corners (14 px 14 px 0 0) so they join the panel below.

## Components

### Buttons
Soft and tactile: chunky labels on fully rounded pills.
- **Shape:** full pill (999px), minimum height 40 px (34 to 36 px for small and toolbar buttons).
- **Default:** Tray White with Navy Ink label, 650 weight, Button lift shadow.
- **Run (primary):** gradient from Turtle Green to Mint Glow (135°), Navy Ink label (black in high contrast), the loudest control on screen. Only one per view. Dialog confirm buttons, the lesson card's Next and Robo's Try it on share this primary style.
- **Stop:** Deep Berry with white text while a run is active; neutral grey (#e5e7eb, #4b5563 text) when disabled, never faded red.
- **File actions (Reset lesson code, Load Example, More ⋯):** transparent with a Hairline Blue border and no shadow, smaller (0.82rem). Quieter than run controls by design.
- **Mark challenge done:** the one name and style for finishing a lesson, in the lesson card and the Challenges tab. Challenge Cream pill with a 2 px Challenge Amber border and Challenge Amber Ink label; it should look like ticking off a task, not like Run.
- **Completion moment:** the lesson card celebrates, not a toast: a Deep Turtle Green win line ("Great job! Lesson complete. ⭐"), ✓ Done! pops once and seven small stars burst from it and fade (0.75 s exponential ease-out; nothing under reduced motion). Robo's Try it on is secondary, so Next is the only green action.
- **Toast:** a Tray White chip with Navy Ink text and a Hairline Blue border at the bottom center (black with a white edge in high contrast), so it reads over the code board and the desk alike.
- **Next lesson:** once a lesson is done, a small primary pill "Next: ‹title› →" follows "✓ Done!" in the lesson card; it is the one way forward, so it uses the Run green, not amber.
- **Link button:** no background, Link Green, underlined with a 3 px offset, with a direction-aware arrow (→ / ←).
- **Hover / Focus / Disabled:** 1 px lift on hover; focus uses a 3 px outline (Sunflower or Lab Violet, depending on the control); disabled is 45% opacity, desaturated, no shadow.

### Chips and tags
- **Tag (pill):** Pill Wash background, Slate Muted text, 0.78rem 650, 5 × 9 px. Used for level and topic tags under the lesson title.
- **Lesson chip (Gallery "uses"):** transparent with a Hairline Blue border, 0.82rem, pill.

### Cards / Containers
- **Tray (panel):** Tray White at 90%, 75% white border, 20 px corners, Tray float shadow. In high contrast: #111 with a #555 border.
- **Lesson card:** sits at the top of the code tray. Hairline border, 16 px corners, a faint mint-to-cream gradient (#f1fff9 → #fffbea), Goal and Challenge lines with emoji lead-ins, a collapse toggle.
- **Content tile (doc, badge, box, Gallery piece):** Tray White, Hairline border, 16 to 18 px corners, 12 to 14 px padding, flat.

### Inputs / Fields
- **Style:** Tray White with a Hairline Blue border, 14 px corners, 10 px padding, inheriting the body font. Header selects (language) become pills with Button lift.
- **Errors panel:** Pill Wash when there is nothing wrong ("No errors…"); it turns berry-pink only when it holds an error. In high contrast, dark grey and dark berry.
- **Code board:** Code Night textarea with a Code Rail line-number gutter (Gutter Slate numbers, right-aligned, on the left in both languages); 16 px / 1.55 monospace; no visible border or outline; Step mode highlights the current line in place with a Turtle Green to Lab Violet wash.
- **Step status:** the banner above the code is Lab Violet while stepping and Challenge Amber (cream, amber border, amber ink) while paused, so a paused run never looks like a running one. Variables open under the code, never above it.

### Navigation
- **Header:** one slim row (at most 72 px): a 40 px logo tile, the wordmark at clamp(1.3rem, 1.7vw, 1.6rem) with the subtitle beside it in Slate Muted, High contrast and language on the end side.
- **High contrast toggle:** a pressed toggle (`aria-pressed`); when on it is an inverted white pill with black text. In high contrast every header and tray pill (Clear, Tools ⋯, More ⋯, Back to code) keeps a 2 px white edge, and the progress track is black with a white edge.
- **Lesson rail (861 to 1180 px, collapsed):** a 58 px button with 📚 over a small "Lessons" word (overline size), never the bare emoji.
- **Menus (More ⋯, Tools ⋯):** a quiet pill button opens a Tray White panel (Hairline border, 14 px corners, Tray float shadow) below it, aligned to its end side and kept inside the viewport. Items are full-width rows (10 px corners) with a Pill Wash hover and a Lab Violet focus ring; checkable items show ✓ and a mint highlight. While a Tools item is on, the button carries a Turtle Green dot. High contrast: black panel, 2 px white border.
- **Tabs:** transparent, Slate Muted, top corners rounded; the active tab becomes a Tray White tab with Hairline borders on three sides and Deep Turtle Green text, joining the panel below. A small red dot marks a tab with new output.
- **Lesson list:** collapsible level headings (overline style, ▸ turning 90°, mirrored in RTL) with a "0/3 done" count; lesson rows with a circular number badge; the active row gets a mint-to-cream gradient and Deep Turtle Green text.
- **Progress:** a 12 px pill track (#e9eefb) filled with a Turtle Green → Sunflower gradient, plus a star counter.

### Drawing paper (signature)
The canvas is graph paper: white, a 100 px grid in translucent Turtle Green and a 10 px grid in translucent Lab Violet, both centered on the turtle's origin, framed by a 3 px #dce6f7 border, 20 px corners and the Paper edge shadow, sitting on a pale sky gradient. A green arrow points east at the center until the first run draws. Zoom, XY, Pointer, Clear and Save PNG sit above it as small pill controls.

### Robo (signature)
Robo is an SVG robot (Robo Teal body, Navy Ink outlines) docked bottom-right (bottom-left in RTL), with a speech bubble, a menu and a Customize dialog. It bobs briefly on a timer, never continuously; hops use a springy `cubic-bezier(.34, 1.3, .64, 1)` over 0.6 s, which is turned off under reduced motion. Its focus and move states use Lab Violet outlines. In high contrast its outlines become white. Robo never stands on the drawing, the code, either toolbar or the lesson card: when there is no clear spot beside, below or above what it talks about, it speaks from its dock, and its bubble takes the spot that covers least of them and of the thing it is talking about. Passing tips leave as soon as the learner runs or types. At rest over the code or the drawing, Robo tucks two thirds behind the window edge and slides back on hover or focus.

## Do's and Don'ts

### Do:
- **Do** put new UI inside an existing tray, flat, with a Hairline Blue (#d9e1f2) border and 14 to 18 px corners.
- **Do** make every button, tag and chip a full pill (999px) with a 650+ weight label.
- **Do** keep Run the only gradient-green button on screen; file and secondary actions stay transparent with a hairline border.
- **Do** use color by meaning: green for go and done, amber for challenge, violet for focus and guidance, berry for stop and error.
- **Do** ship a `body.hc` variant (black surfaces, white text, white or neon borders) and an RTL check for every new component; keep code and output LTR.
- **Do** keep motion short (0.15 to 0.2 s, Robo's hop 0.6 s) and remove it under `prefers-reduced-motion`.

### Don't:
- **Don't** make it babyish or toy-like: no primary-color overload, bubbly cartoon fonts or sticker clutter. Learners are 10 to 18.
- **Don't** make it look like a grown-up IDE: no dark page, dense toolbars or tiny gray text. The code board is the only dark surface.
- **Don't** add a second shadow level or shadows on cards inside a tray.
- **Don't** put white text on Berry (#ef476f); use Deep Berry (#c9184a).
- **Don't** load a web font or any external asset for styling; the system font stack is deliberate.
- **Don't** use continuous or looping animation (it slows the page and distracts); idle motion is short and timer-driven.
