# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

**Primary: a learner aged roughly 10–18 working alone**, usually at home with no adult nearby, writing their first Python. When needs conflict, design for this learner first: the app must explain itself, keep them motivated through small wins, and help them recover from errors without outside help.

Secondary audiences, served without displacing the primary one:

- Parents introducing a child to coding, sometimes sitting at the same screen.
- Teachers, coding clubs and STEM facilitators running beginner lessons (deep links to a lesson, printable syntax sheet, offline copy for filtered school networks).

Arabic-speaking learners are a **core audience, equal to English speakers**. Arabic is a first-class language, not a translation layer.

## Product Purpose

Turtle Lab teaches real Python through Turtle graphics with immediate visual feedback: write code, run it in the browser, see the drawing. The learning loop is guided experimentation: run a starter, predict, change a number, color or command, run again, compare with the goal.

It covers sequencing, geometry, values, variables, loops, decisions, functions, lists, debugging, creative composition, and interactive programs (input(), keys, clicks, timers). Success is a learner who keeps going on their own and moves from copying starters to making their own drawings and small games.

## Positioning

A free, private, no-install Python Turtle playground that is fully bilingual English/Arabic (Arabic UI in RTL), runs real Python syntax in the browser (Skulpt), works offline from a copied folder, and asks for no account or personal data. Inspired by Logo and turtle graphics, but teaching Python rather than Logo or blocks.

## Operating Context

- Two static pages: `index.html` (landing, English/Arabic/both views) and `app.html` (the coding app).
- App surfaces: lesson card and lesson list (51 lessons in levels), code editor with Normal and Step run modes (step debugger, Variables panel), drawing canvas with zoom, coordinate helper and Turtle panel, Examples, Syntax Help, Gallery of 10 curated pieces, My Projects, Teacher & Parent menu, and Robo the robot buddy (tour, tips, Quiet mode, customization).
- Progress is self-reported ("Mark challenge done"), earning stars and badges, stored in the browser only.
- Used on laptops, desktops, tablets and Chromebooks in modern browsers; layouts must work below 860 px.
- Published at https://sa-ala.github.io/turtle_lab; `offline/` copy runs by double-click with no internet.

## Capabilities and Constraints

- No backend, build step, framework, bundler, TypeScript, or runtime npm dependencies. Each page carries its own inline CSS and JS. Skulpt 1.2.0 is vendored and hash-verified.
- Every user-visible string exists in both `en` and `ar`. Arabic UI is RTL; code, program output and `<pre>` stay LTR. Python source (starters, examples, syntax samples) stays English.
- Learner code and output are never rendered as HTML.
- No analytics, trackers, ads, fingerprinting, accounts, remote logging, or new third-party network requests.
- Stored state uses versioned keys with migrations; learner progress and code are never silently wiped.
- Lesson ids are permanent. Lessons 13 and 14 are deliberately broken debugging lessons.
- No grading, automatic goal checking, certificates, collaboration, cloud sync, or gallery of learners' work exists. Do not claim them.
- Authority for behavior: source > SPEC.md > docs/ROADMAP.md > README.md.

## Brand Commitments

- Name: **Turtle Lab** (Arabic tagline: تعلّم بايثون من خلال الرسم بالسلحفاة). The turtle is the product's emblem.
- Robo, the robot buddy, is an established character: friendly, encouraging, customizable, never in the way (can be quieted or hidden; teachers can switch it off).
- Voice: simple, warm, encouraging, and kid-friendly without talking down; errors are explained in friendly language.
- Keep the non-affiliation notice (not affiliated with Python, the PSF, Skulpt, etc.) and third-party credits.

## Evidence on Hand

- Real content: 51 lessons, the example library, syntax reference, and 10 Gallery pieces with thumbnails in `assets/gallery/`.
- Project status: early public educational prototype; MIT-licensed.
- No testimonials, user counts, school partnerships, learning-outcome data, or press exist. Do not fabricate them.

## Product Principles

1. **The learner alone must never get stuck.** Every screen, error and empty state should tell a beginner what to do next without adult help.
2. **Arabic and English are equals.** Any feature, string or layout ships complete and natural in both, including RTL.
3. **The drawing is the reward.** Shorten the path from editing code to seeing the result; keep the canvas and the code central.
4. **Private and self-contained by design.** Nothing leaves the browser; everything works offline and on restricted school networks.
5. **Real Python, gently.** Teach genuine syntax and concepts, scaffolded through lessons, Step mode and friendly errors, never simplified into something that isn't Python.

## Accessibility & Inclusion

Keep the current bar on every change, without claiming a formal WCAG conformance level: axe-core with no serious or critical issues in both languages and main states, a working high-contrast mode (`body.hc`), `prefers-reduced-motion` respected, full keyboard operation with visible focus, ARIA for tabs, progress and announcements, and RTL/LTR correctness.
