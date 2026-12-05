---
name: Colorbits Australia
description: Screen printing, embroidery and transfers, presented as a print coming off the press.
colors:
  teal: "#40a19a"
  coral: "#ea7a6c"
  orange: "#efa54e"
  mustard: "#dea436"
  navy: "#21435f"
  charcoal: "#303034"
  ink-deep: "#1c1c1f"
  paper: "#f6f6f6"
  cotton: "#ececea"
  field-white: "#ffffff"
  muted-text: "#55555b"
  error: "#b3261e"
  error-wash: "#fdf3f2"
typography:
  display:
    fontFamily: "Archivo Variable, Figtree Variable, sans-serif"
    fontSize: "clamp(2.75rem, 7.4vw, 6rem)"
    fontWeight: 850
    lineHeight: 0.98
    letterSpacing: "-0.02em"
    fontVariation: "'wdth' 125"
  headline:
    fontFamily: "Archivo Variable, Figtree Variable, sans-serif"
    fontSize: "clamp(2.25rem, 5vw, 4rem)"
    fontWeight: 850
    lineHeight: 0.98
    letterSpacing: "-0.02em"
    fontVariation: "'wdth' 125"
  title:
    fontFamily: "Archivo Variable, Figtree Variable, sans-serif"
    fontSize: "clamp(1.75rem, 3vw, 2.5rem)"
    fontWeight: 850
    lineHeight: 0.98
    letterSpacing: "-0.02em"
    fontVariation: "'wdth' 125"
  body:
    fontFamily: "Figtree Variable, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.6
  label:
    fontFamily: "Archivo Variable, Figtree Variable, sans-serif"
    fontSize: "0.8125rem"
    fontWeight: 700
    lineHeight: 1
    letterSpacing: "0.08em"
    fontVariation: "'wdth' 62"
  button:
    fontFamily: "Archivo Variable, Figtree Variable, sans-serif"
    fontSize: "1rem"
    fontWeight: 800
    fontVariation: "'wdth' 112"
rounded:
  none: "0px"
  sm: "2px"
spacing:
  gutter-sm: "20px"
  gutter-md: "32px"
  gutter-lg: "48px"
  section: "80px"
  section-lg: "112px"
  container: "80rem"
components:
  button-ink:
    backgroundColor: "{colors.coral}"
    textColor: "{colors.ink-deep}"
    typography: "{typography.button}"
    rounded: "{rounded.sm}"
    padding: "12px 24px"
    height: "48px"
  button-ink-navy:
    backgroundColor: "{colors.navy}"
    textColor: "{colors.paper}"
    typography: "{typography.button}"
    rounded: "{rounded.sm}"
    padding: "12px 24px"
    height: "48px"
  button-ink-mustard:
    backgroundColor: "{colors.mustard}"
    textColor: "{colors.charcoal}"
    typography: "{typography.button}"
    rounded: "{rounded.sm}"
    padding: "12px 24px"
    height: "48px"
  button-ink-paper:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.charcoal}"
    typography: "{typography.button}"
    rounded: "{rounded.sm}"
    padding: "12px 24px"
    height: "48px"
  input:
    backgroundColor: "{colors.field-white}"
    textColor: "{colors.charcoal}"
    typography: "{typography.body}"
    rounded: "{rounded.sm}"
    padding: "8px 12px"
    height: "48px"
  input-error:
    backgroundColor: "{colors.error-wash}"
    textColor: "{colors.charcoal}"
    rounded: "{rounded.sm}"
  nav-link:
    textColor: "{colors.charcoal}"
    typography: "{typography.label}"
    padding: "8px 12px"
  nav-link-hover:
    backgroundColor: "{colors.mustard}"
    textColor: "{colors.charcoal}"
  nav-link-current:
    backgroundColor: "{colors.charcoal}"
    textColor: "{colors.paper}"
---

# Design System: Colorbits Australia

## Overview

**Creative North Star: "Ink Passes"**

The site is a print coming off the press. Every section is one ink pass laid flat on cotton: a full-strength field of one of the five logo inks, or the bare paper, with registration crosshairs in its corners. Where warm inks cross they multiply, exactly as the logo's waves do; where teal or navy are involved they knock out instead, because multiplied they turn to mud. Nothing is tinted, nothing is graded, nothing floats.

Density is that of a press sheet: big, confident colour blocks, heavy expanded display type, thick 2px charcoal rules dividing content into lists and panels rather than cards. The page's vocabulary is borrowed from the print room itself: registration marks, colour bars, halftone dot fields, condensed separation labels ("Navy · final pass"). Motion is a single mechanical moment, the headline's inks sliding into register.

**Key Characteristics:**
- Cool cotton ground (never cream) with charcoal type.
- Five inks at 100% strength, as flat fields only.
- Warm inks overprint with multiply; teal and navy knock out.
- Archivo stretched to 125% width at weight 850 for every heading; Figtree for reading.
- 2px everywhere: corners, rules, borders, the button's misregistration.
- Print-room marks (crosshairs, colour bars, halftone) as the only ornament.

## Colors

Five flat logo inks over two cool neutrals, with charcoal and ink-deep for type.

### Primary
- **Press Navy** (navy): the final pass. Primary action colour (`--primary`), focus ring, the quote-starter panel, full section fields with paper text. Always knocks out; never multiplied.

### Secondary
- **Logo Coral** (coral): the default ink of the solid button and a section field. Text on it is ink-deep.
- **Logo Teal** (teal): section fields and the first headline line; ink-deep text for body, charcoal for large text only. Always knocks out.

### Tertiary
- **Logo Orange** (orange): section field and overprinting swatch; charcoal text. Also the `--accent` token.
- **Logo Mustard** (mustard): hover fill for nav links and select items, checked state of choice chips, notice panels, text selection, the footer button. Charcoal text.

### Neutral
- **Cool Cotton Paper** (paper): page ground and the type colour on navy and charcoal fields.
- **Raw Cotton** (cotton): the secondary ground for alternating sections and muted surfaces.
- **Press Charcoal** (charcoal): all body type on paper, every border and rule, the footer field, the current-page nav fill.
- **Ink Deep** (ink-deep): text on teal, coral and the coral button, where charcoal falls short of AA for body sizes.
- **Field White** (field-white): the inside of inputs, selects, choice chips and popovers only.
- **Hint Grey** (muted-text): hints, "(optional)" markers and placeholders.
- **Error Red** (error) and **Error Wash** (error-wash): invalid fields (red border over the wash), inline error text and failed-send alerts.

### Named Rules
**The Measured Contrast Rule.** Text pairings are fixed and measured to WCAG AA: on paper, charcoal or navy text only (teal, coral, orange and mustard text all fail); on teal or coral fields, ink-deep for body text (charcoal only for large text on teal); on orange or mustard fields, charcoal; on navy, paper. No other pairing ships.

**The Warm Overprint Rule.** Only warm inks (coral, orange, mustard) overprint, and only onto another warm ink, using `mix-blend-mode: multiply`. Teal and navy knock out: they print opaque at `mix-blend-mode: normal`, either covering what they cross cleanly or separated from it by a hairline gap. Multiply only reads on a light ground; on dark fields, colour bars and waves render without it.

**The Full-Strength Rule.** Inks appear at 100% as flat fields. No tints, no opacity washes, no gradients between inks. Tone comes from halftone dot fields, not from lightening an ink.

## Typography

**Display Font:** Archivo Variable, width axis (with Figtree Variable, sans-serif)
**Body Font:** Figtree Variable (with ui-sans-serif, system-ui)
**Label Font:** Archivo Variable at condensed width

**Character:** One family pulled to both ends of its width axis: Archivo expanded and nearly black for headings, condensed caps for labels, with Figtree's open, friendly forms carrying everything people actually read.

### Hierarchy
- **Display** (850, clamp(2.75rem, 7.4vw, 6rem), 0.98, width 125): page-opening headlines, often set as an ink headline with each line on its own ink block.
- **Headline** (850, clamp(2.25rem, 5vw, 4rem), 0.98, width 125): section headings.
- **Title** (850, clamp(1.75rem, 3vw, 2.5rem), 0.98, width 125): panel headings, the quote starter, form-section legends.
- **Body** (400, 1.0625rem, 1.6): paragraphs held to 44–48ch; lede paragraphs step up to 1.25rem on larger screens.
- **Label** (700, 0.8125rem, 1, 0.08em tracking, uppercase, width 62): separation labels, nav links, footer column heads, dates, garment-tag copy.

All h1–h4 share Archivo at 125% width, weight 850, -0.02em tracking and balanced wrapping; paragraphs use pretty wrapping.

### Named Rules
**The Two Widths Rule.** Archivo is set at 125% for headings and 62% for labels; the button alone sits between at 112%. No heading at the default width, no label in Figtree.

**The Label Placement Rule.** Separation labels live inside world elements: in a panel corner, in a colour-bar strip, in a figure caption, as a nav link or a column head. They never sit above a heading as a kicker.

## Layout

A centred container (80rem max) with side gutters of 20px, 32px from small screens and 48px from large. Sections are full-bleed ink fields stacked vertically, each padded 64–80px on phones and 96–112px on larger screens. Inside, a 12-column grid at `lg` splits content asymmetrically, typically 7/5 (headline left, panel or lede right) or 8/4. Below `lg` everything stacks to one column.

Content is organised as lists divided by 2px charcoal rules (services, steps, examples), never as card grids. The products page uses a sticky 15rem side index beside a scrolling column of ink-field sections. Sections offset anchors by 6rem for the sticky 72px header.

## Elevation & Depth

Flat. Depth comes from print logic, not light: an ink overprinting another, a second ink peeking from beneath a button, a section field changing colour. There is no ambient shadow vocabulary.

### Named Rules
**The Misregistration Rule.** The one offset in the system is a second ink layer shifted 2px down and right, appearing on button hover and press. It is a print mistake, not a shadow: solid, the colour of another ink, never blurred and never charcoal.

## Shapes

Square, with the barest softening: 2px corners on buttons, inputs, selects, chips and popovers; 0 on section fields, panels and swatches. Borders are 2px charcoal throughout (header rule, form panel, inputs, list dividers, the menu toggle). The only curves are illustrative: halftone discs and the logo's wave shapes.

## Components

### Buttons
Solid ink blocks with a second ink hidden directly beneath.
- **Shape:** near-square corners (2px), at least 48px tall, 12px 24px padding, Archivo at 112% width, weight 800.
- **Default:** coral ink over a navy second ink, ink-deep text.
- **Variants:** navy over teal with paper text (form submit); mustard over coral with charcoal text (footer, on charcoal); paper over mustard with charcoal text (on dark fields).
- **Hover:** the second ink slips 2px down and right out of register (300ms, `cubic-bezier(0.16, 1, 0.3, 1)`).
- **Active:** the whole button presses 2px down-right while the second ink closes to 1px.
- **Disabled:** 55% opacity, second ink back in register, not-allowed cursor.
- **Focus:** the global 3px navy outline at 3px offset.

### Choice Chips
- **Style:** white field, 2px charcoal border, 2px corners, at least 44px tall.
- **Selected:** mustard fill with semibold text.

### Inputs / Fields
- **Style:** 48px tall, white field, 2px charcoal border, 2px corners, charcoal text, coral caret. Labels sit above in semibold Figtree; hints in hint grey.
- **Focus:** 3px navy outline at 3px offset.
- **Error:** red border over the error wash, with a semibold red message below tied by `aria-describedby`. Failed-send alerts repeat the same red border and wash.
- **Select menus:** white panel with 2px charcoal border; highlighted item fills mustard.

### Navigation
- **Header:** sticky paper bar, 72px tall, 2px charcoal bottom rule, logo left, phone number and a coral quote button on the right.
- **Links:** separation-label type in charcoal; hover fills mustard; the current page is reversed to paper on charcoal.
- **Mobile:** a 44px square toggle with a 2px border opens a paper panel listing the links, the phone number and a full-width quote button; a separate mustard call button sits beside it.
- **Footer:** charcoal field with paper text, label-type column heads, mustard quote button.

### Section Field
Each section is one pass: a flat field (paper, cotton, or any ink) with the text colour its contrast rule dictates, and 18px registration crosshairs at 60% opacity in its top corners.

### Ink Headline
Each line of a display heading is set on its own ink block, staggered right by 0.28em per line on larger screens, overlapping slightly. Warm lines multiply onto a warm line above; navy lines take paper text. On load each block slides from a misregistered offset (8–14px) into register over 450ms with `cubic-bezier(0.16, 1, 0.3, 1)`, 60ms apart. This is the system's one motion moment; under reduced motion the blocks are simply in register.

### Registration Marks and Colour Bars
- **Crosshair:** a circle quartered by full-width hairlines (1.25px stroke, currentColor), 18–22px. Marks section corners, framed panel corners, and replaces bullets in example lists.
- **Colour bar:** a crosshair followed by one chip per ink in logo order (teal, coral, orange, mustard, navy), overlapping and multiplied on light grounds, separated by a hairline on dark ones. Used in panel header strips, figure captions and the products index.
- **Halftone:** a dot field (1.4px dots on a 9px grid, or 5px for finer tone) in any ink, for tone in illustrations.

## Do's and Don'ts

### Do:
- **Do** lay inks down at full strength as flat fields, and pick text colour from the Measured Contrast Rule.
- **Do** let only coral, orange and mustard overprint each other with multiply; keep teal and navy knocked out.
- **Do** set every heading in Archivo at 125% width, weight 850, and every label in condensed caps at 62%.
- **Do** use 2px for corners, borders and the button's misregistration offset.
- **Do** mark frames with registration crosshairs and colour bars rather than icons or decoration.
- **Do** divide content with 2px charcoal rules into lists and panels.
- **Do** keep motion to the headline registering (450ms) and the button's 300ms press; nothing moves under reduced motion.

### Don't:
- **Don't** put a separation label or any kicker above a heading.
- **Don't** build card grids; use ruled lists and full-width passes.
- **Don't** tint, fade or gradient an ink, and don't use a warm cream ground.
- **Don't** multiply teal or navy over anything.
- **Don't** set teal, coral, orange or mustard text on paper.
- **Don't** add blurred or charcoal drop shadows; the only offset is a second ink.
