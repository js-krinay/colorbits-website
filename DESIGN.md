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
  display-interior:
    fontFamily: "Archivo Variable, Figtree Variable, sans-serif"
    fontSize: "clamp(2.75rem, 8vw, 6rem)"
    fontWeight: 850
    lineHeight: 0.98
    letterSpacing: "-0.02em"
    fontVariation: "'wdth' 125"
  headline:
    fontFamily: "Archivo Variable, Figtree Variable, sans-serif"
    fontSize: "clamp(2.5rem, 6.4vw, 5.5rem)"
    fontWeight: 850
    lineHeight: 0.98
    letterSpacing: "-0.02em"
    fontVariation: "'wdth' 125"
  headline-plate:
    fontFamily: "Archivo Variable, Figtree Variable, sans-serif"
    fontSize: "clamp(2.5rem, 6vw, 5rem)"
    fontWeight: 850
    lineHeight: 0.98
    letterSpacing: "-0.02em"
    fontVariation: "'wdth' 125"
  headline-cq:
    fontFamily: "Archivo Variable, Figtree Variable, sans-serif"
    fontSize: "clamp(2.25rem, 11cqi, 4.75rem)"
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
  lede:
    fontFamily: "Figtree Variable, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.25rem"
    fontWeight: 600
    lineHeight: 1.375
  body:
    fontFamily: "Figtree Variable, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.6
  prose:
    fontFamily: "Figtree Variable, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.7
  prose-h2:
    fontFamily: "Archivo Variable, Figtree Variable, sans-serif"
    fontSize: "clamp(1.75rem, 3vw, 2.5rem)"
    fontWeight: 850
    lineHeight: 1.05
    letterSpacing: "-0.02em"
    fontVariation: "'wdth' 125"
  prose-h3:
    fontFamily: "Archivo Variable, Figtree Variable, sans-serif"
    fontSize: "1.25rem"
    fontWeight: 850
    lineHeight: 1.15
    letterSpacing: "-0.02em"
    fontVariation: "'wdth' 125"
  pull-quote:
    fontFamily: "Figtree Variable, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.25rem"
    fontWeight: 600
    lineHeight: 1.45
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
  prose-measure: "33rem"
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
  button-ink-navy-on-teal:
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
  select-native:
    backgroundColor: "{colors.field-white}"
    textColor: "{colors.charcoal}"
    typography: "{typography.body}"
    rounded: "{rounded.sm}"
    padding: "0 44px 0 12px"
    height: "48px"
  select-native-placeholder:
    textColor: "{colors.muted-text}"
  alert-error:
    backgroundColor: "{colors.error-wash}"
    textColor: "{colors.error}"
    padding: "16px"
  choice-chip:
    backgroundColor: "{colors.field-white}"
    textColor: "{colors.charcoal}"
    rounded: "{rounded.sm}"
    padding: "8px 12px"
    height: "44px"
  choice-chip-selected:
    backgroundColor: "{colors.mustard}"
    textColor: "{colors.charcoal}"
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

The site is a print coming off the press. Every section is one ink pass laid flat on cotton: a full-strength field of one of the five logo inks, or the bare paper, with registration crosshairs in its corners. Where warm inks cross they multiply, exactly as the logo's waves do; where teal or navy are involved they knock out instead, because multiplied they turn to mud, and where a knocked-out ink butts a warm one a printer's trap prints as a thin dark line. Nothing is tinted and nothing floats. Tone is graded only the way a press grades it: by halftone dots growing across a screen.

Density is that of a press sheet: big, confident colour blocks, heavy expanded display type, thick 2px charcoal rules dividing content into lists and panels rather than cards. Whole sections are full-bleed ink plates carrying a drawn garment, decorated the way its method decorates it, over a graded halftone. The page's vocabulary is borrowed from the print room itself: registration marks, colour bars, halftone screens, traps, condensed separation labels ("Navy · final pass"). Illustration is line drawing: charcoal strokes for form, hatching for tone, the fabric colour flat inside the lines, the print on top. Motion is one mechanical gesture, ink pulled across under a squeegee and settling into register.

**Key Characteristics:**
- Cool cotton ground (never cream) with charcoal type.
- Five inks at 100% strength, as flat fields only.
- Warm inks overprint with multiply; teal and navy knock out, with a 1.5px trap where they meet a warm ink.
- Archivo stretched to 125% width at weight 850 for every heading; Figtree for reading.
- 2px everywhere: corners, rules, borders, the button's misregistration, the settle of every pull.
- Print-room marks (crosshairs, colour bars, halftone screens, traps) as the only ornament.
- Garments drawn in line and hatching, never photographed in this system.

## Colors

Five flat logo inks over two cool neutrals, with charcoal and ink-deep for type. In code the values live once in the `@theme` block of `src/styles/global.css` (as `--color-*`, for markup classes) and are mirrored as hex in `src/lib/inks.ts` (`INKS`, `NEUTRALS`, and `WARM_INKS` / `isWarm` for the overprint decision) for SVG fills and inline styles; a test keeps the two in step. Never write an ink hex anywhere else.

### Primary
- **Press Navy** (navy): the final pass. Primary action colour (`--primary`), the default focus ring, the quote-starter and print-preview control panels, full section fields with paper text. Always knocks out; never multiplied.

### Secondary
- **Logo Coral** (coral): the default ink of the solid button, a section field, the text caret, the underline colour of prose links. Text on it is ink-deep.
- **Logo Teal** (teal): section fields, the first headline line, the halftone ink on paper and cotton plates; ink-deep text for body, charcoal for large text only. Always knocks out.

### Tertiary
- **Logo Orange** (orange): section field and overprinting swatch; charcoal text. Also the `--accent` token.
- **Logo Mustard** (mustard): hover fill for nav links, prose links and select items, the checked state of choice chips, notice panels, text selection, the footer button, and the second ink under buttons on navy panels and under navy buttons on teal plates. Charcoal text.

### Neutral
- **Cool Cotton Paper** (paper): page ground, the type and focus-ring colour on navy and charcoal fields, the garment line colour on dark fabrics, the transfer hairline.
- **Raw Cotton** (cotton): the secondary ground for alternating sections, the print-preview stage, blockquote and inline-code fills.
- **Press Charcoal** (charcoal): all body type on paper, every border and rule, garment line work, the footer field, the current-page nav fill, code blocks.
- **Ink Deep** (ink-deep): text on teal, coral and the coral button, where charcoal falls short of AA for body sizes; bold text in prose.
- **Field White** (field-white): the inside of inputs, selects, choice chips and popovers only.
- **Hint Grey** (muted-text): hints, "(optional)" markers, placeholders, and a native select still showing its placeholder.
- **Error Red** (error) and **Error Wash** (error-wash): invalid fields (red border over the wash), inline error text, and alert panels (2px red border, wash fill, semibold red text) for failed sends and rejected uploads.

### Named Rules
**The Measured Contrast Rule.** Text pairings are fixed and measured to WCAG AA: on paper, charcoal or navy text only (teal, coral, orange and mustard text all fail); on teal or coral fields, ink-deep for body text (charcoal only for large text on teal); on orange or mustard fields, charcoal; on navy and charcoal, solid paper, for text and rules alike, never paper at reduced opacity. No other pairing ships.

**The Warm Overprint Rule.** Only warm inks (coral, orange, mustard) overprint, and only onto another warm ink or the paper, using `mix-blend-mode: multiply`. Teal and navy knock out: they print opaque at `mix-blend-mode: normal`, covering what they cross cleanly, even inside a group whose warm layers multiply. Multiply only reads on a light ground; on dark fields, colour bars and waves render without it.

**The Trap Rule.** Where a knocked-out ink butts a warm ink, the block lying on top at the shared edge carries a 1.5px trap: a strip of its own ink multiplied over its neighbour, printing as a thin dark line, so misregistration never opens a paper gap. Warm against warm overprints instead; a pair never gets both. Swatch rows, step stacks and headline lines all follow it.

**The Full-Strength Rule.** Inks appear at 100%. No tints, no opacity washes, no gradients between inks. Tone comes from halftone dot area, which may grade across a plate; the ink inside every dot stays full strength.

## Typography

**Display Font:** Archivo Variable, width axis (with Figtree Variable, sans-serif)
**Body Font:** Figtree Variable (with ui-sans-serif, system-ui)
**Label Font:** Archivo Variable at condensed width

**Character:** One family pulled to both ends of its width axis: Archivo expanded and nearly black for headings, condensed caps for labels, with Figtree's open, friendly forms carrying everything people actually read.

### Hierarchy
- **Display** (850, clamp(2.75rem, 7.4vw, 6rem), 0.98, width 125): the home ink headline and closing calls to action. Interior page openers use the Display Interior step, the same role slightly larger in the middle range.
- **Headline** (850, clamp(2.5rem, 6.4vw, 5.5rem), 0.98, width 125): section headings on full-bleed plates. Two sized variants share its weight, width and leading: **Headline Plate** (clamp(2.5rem, 6vw, 5rem)) for method-plate headings in 6-column plates, held to 12ch, so a long word fits the half plate; **Headline CQ** (clamp(2.25rem, 11cqi, 4.75rem)) for product headings beside the sticky index, sized to their own column through a container query rather than the viewport.
- **Title** (850, clamp(1.75rem, 3vw, 2.5rem), 0.98, width 125): panel headings, the quote starter, form-section legends.
- **Lede** (600, 1.25rem, 1.375): the standfirst under a guide's title, held to 48ch.
- **Body** (400, 1.0625rem, 1.6): paragraphs held to 34–48ch.
- **Prose** (400, 1.0625rem, 1.7): long-form guide copy in a 33rem column, 1.15em between blocks. Its steps: section heads at Title size with 1.05 leading and 2.4em above, each preceded by a 1.75rem × 0.5rem ink chip cycling teal, coral, orange, mustard, navy; sub-heads at 1.25rem/1.15; pull quotes at 1.25rem semibold, 1.45 leading, on a cotton fill; inline code at 0.9em monospace on cotton; code blocks paper on charcoal. Links are navy semibold with a 2px coral underline and fill mustard on hover; list markers are navy at weight 800; lists use square bullets.
- **Label** (700, 0.8125rem, 1, 0.08em tracking, uppercase, width 62): separation labels, nav links, footer column heads, dates, garment-tag copy, the preview's status line.

Every step is a utility class in `src/styles/global.css` (display, display-interior, headline, headline-plate, headline-cq, title, lede); set headings through them, not ad hoc sizes. All h1–h4 share Archivo at 125% width, weight 850, -0.02em tracking and balanced wrapping; paragraphs use pretty wrapping.

### Named Rules
**The Two Widths Rule.** Archivo is set at 125% for headings and 62% for labels; the button alone sits between at 112%. No heading at the default width, no label in Figtree.

**The Label Placement Rule.** Separation labels live inside world elements: in a panel corner, in a colour-bar strip, in a figure caption, as a nav link, back link or column head. They never sit above a heading as a kicker.

## Layout

A centred container (80rem max) with side gutters of 20px, 32px from small screens and 48px from large. Sections are full-bleed ink fields stacked vertically and divided by a 2px charcoal top rule, each padded 56–80px on phones and 80–112px on larger screens. Inside, a 12-column grid at `lg` splits content asymmetrically, typically 7/5 (headline left, panel or lede right), 8/4, or 6/6 for method plates.

Method plates alternate sides down the page: copy on one half, the method drawing on the other, swapping at every plate. Plates are `overflow: hidden` and isolated, so a halftone or a garment can run off the edge and their multiplied layers blend only with the plate's own ink. The products plate ends in a rack of drawn garments standing on its bottom edge, over a navy halftone that grows toward the hem line.

Content is organised as lists divided by 2px charcoal rules (services, steps, examples, guides), never as card grids. The products page uses a sticky 15rem side index beside a scrolling column of ink plates. Sections offset anchors by 6rem for the sticky 72px header.

## Elevation & Depth

Flat. Depth comes from print logic, not light: an ink overprinting another, a trap line where two inks meet, a second ink peeking from beneath a button, a section field changing colour, a garment lying over a halftone. There is no ambient shadow vocabulary.

### Named Rules
**The Misregistration Rule.** The one offset in the system is an ink shifted 2px out of register: the second ink under a button on hover and press, and every pulled ink before it settles. It is a print mistake, not a shadow: solid, the colour of another ink, never blurred and never charcoal. Floating layers (the select popover, the mobile menu panel) separate from the page with a 2px charcoal border only, no shadow of any kind.

## Shapes

Square, with the barest softening: 2px corners on buttons, inputs, selects, chips and popovers; 0 on section fields, panels, swatches and the preview stage. Borders are 2px charcoal throughout (header rule, form panels, inputs, list dividers, the menu toggle, swatch outlines). The curves belong to the illustrations: halftone dots, the logo's wave shapes, the round embroidery loupe, and garment silhouettes with round joins and caps.

## Components

### Buttons
Solid ink blocks with a second ink hidden directly beneath.
- **Shape:** near-square corners (2px), at least 48px tall, 12px 24px padding, Archivo at 112% width, weight 800.
- **Default:** coral ink over a navy second ink, ink-deep text. On a navy panel the second ink is mustard, so the slip still shows.
- **Variants:** navy over teal with paper text (the form submit, and the button on coral, orange and mustard plates); navy over mustard with paper text on teal plates, where a teal second ink would vanish into the field; mustard over coral with charcoal text (on navy plates and the charcoal footer); paper over mustard with charcoal text (on the navy preview panel).
- **Hover:** the second ink slips 2px down and right out of register (300ms, ease-press).
- **Active:** the whole button presses 2px down-right while the second ink closes to 1px.
- **Disabled:** 55% opacity, second ink back in register, not-allowed cursor.
- **Focus:** the global focus ring (see Focus).

### Focus
- **Default:** a 3px navy outline at 3px offset on every focusable element.
- **On navy and charcoal:** inside a navy or charcoal field the ring turns paper, so it never vanishes into its ground. The swap applies to descendants only, so a navy control (a checked checkbox) on a light ground keeps its navy ring. Controls on the navy preview and quote-starter panels, including chips and the upload button that show focus through `:has(:focus-visible)`, carry the paper ring.

### Choice Chips
- **Style:** white field, 2px charcoal border, 2px corners, at least 44px tall, 8px 12px padding; a hidden native radio or checkbox inside.
- **Selected:** mustard fill with semibold text.
- **Disabled:** 55% opacity, not-allowed cursor.
- **Swatch:** a 20px square with a 2px charcoal border carries a fabric or ink colour inside the chip.

### Inputs / Fields
- **Style:** 48px tall, white field, 2px charcoal border, 2px corners, charcoal text, coral caret. Labels sit above in semibold Figtree; hints in hint grey. Textareas start at 8rem and grow with content.
- **Focus:** the global focus ring.
- **Error:** red border over the error wash, with a semibold red message below tied by `aria-describedby`.
- **Alert:** failed sends and rejected uploads use a panel with a 2px red border, the error wash and semibold red text, announced as an alert.
- **Native select (quote starter):** a real `<select>` with its platform arrow removed, 48px tall, white, 2px charcoal border, 44px right padding for a 20px charcoal chevron (2.5 stroke, square caps). While the placeholder option is selected the text is hint grey; options are charcoal. It works without JavaScript as a plain GET to the quote form.
- **Custom select menus (full quote form):** white panel with a 2px charcoal border and no shadow; highlighted item fills mustard.

### Navigation
- **Header:** sticky paper bar, 72px tall, 2px charcoal bottom rule, logo left, phone number and a coral quote button on the right.
- **Links:** separation-label type in charcoal; hover fills mustard; the current page is reversed to paper on charcoal.
- **Mobile:** a 44px square toggle with a 2px border opens a paper panel with a 2px charcoal border and no shadow, listing the links, the phone number and a full-width quote button; a separate mustard call button sits beside it.
- **Footer:** charcoal field with solid paper text and rules, label-type column heads, mustard quote button.

### Section Field and Ink Plate
Each section is one pass: a flat field (paper, cotton, or any ink) with the text colour its contrast rule dictates, and 18px registration crosshairs at 60% opacity in its top corners. An ink plate is a section that carries illustration: positioned and isolated so halftones, garments and crosshairs sit inside it and blend only with its ink.

### Ink Headline
Each line of a display heading is set on its own ink block, staggered right by 0.28em per line from small screens up, overlapping by 0.08em. Warm lines multiply onto a warm line above; where a warm line and a teal or navy line meet, the lower line takes a trap on its top edge; navy lines take paper text.
- **The pull:** on load each block is pulled across left to right like ink under a squeegee, 2px out of register, then settles into register: 460ms on ease-squeegee, 70ms between lines, 80ms initial delay. The wipe takes the first 75%; the settle the last 25%.
- **The blade:** a 3px darker leading edge rides the reveal and lifts off as the ink settles.
- **The type never moves:** text is readable from the first frame. On navy lines a paper copy of the text is wiped in with the ink over a navy copy.
- **Reduced motion:** blocks are simply in register, no pull and no blade.

### Halftone Screen
A continuous halftone in one ink, filling its positioned parent. Dots sit on a rotated grid at process screen angles (charcoal and navy 45°, teal 15°, coral 75°, orange and mustard 0°) and grow from one diameter to another across the box, left to right, top to bottom or centre to edge. Tone is stepped by dot area, so the ramp reads even. Defaults: a 9px screen pitch, dots from 15% to 95% of the cell; plates commonly run a radial screen at 7–8px fading from 55–60% to nothing behind a garment, or a straight ramp from nothing to 55–60% toward a plate edge. Warm halftones multiply; teal and navy knock out. Each plate picks the halftone ink that reads on its field: teal on paper and cotton, navy on teal, coral and mustard, coral on orange, teal on navy.

### Garment Drawings
Line drawings of the garments Colorbits decorates: tee, hoodie, polo, cap, tote, workwear and stubby holder, each in a 400 × 440 frame with a fixed front print area.
- **Line:** charcoal 2.25px outlines with round joins and caps; 1.5px seams and details, 1px fine detail, 1.1px dashed stitching. On black and navy fabric the line turns paper.
- **Tone:** hatching only, never shading: single 1px lines at 4.5px pitch, -50°, for shade; crosshatch at 4px pitch, -45°, for deep folds. On dark fabric the hatch drops to 40–45% opacity.
- **Fabric:** flat colour inside the lines, from a fixed set of garment fabrics (white, black, navy, heather, natural, hi-vis, teal). Metal fittings and reflective tape take their own flat greys with a charcoal outline.
- **Print:** sits on top inside the print area, in its own isolated group: warm inks multiply with each other, never with the fabric, as if laid on a white underbase; teal and navy knock out over them. The print is one of the logo's waves, stacked type in expanded Archivo with each word printed 2px over a second ink, or a round badge.

### Method Drawings
One square drawing per decoration method, sitting on its service's plate over a radial halftone: the garment the method suits, decorated that way, beside the thing that makes it. Screen printing shows one framed screen per colour; embroidery a loupe over the chest badge in satin stitches with a running-stitch outline; transfers the film printed mirror-image beside the pressed garment; bulk printing the same print repeated down a run; relabelling the inside-neck label at full size; merch a tote, stubby holder and cap together.

### Logo Print Preview
A proof on the press bed. The stage is a cotton panel with a 2px charcoal border and a crosshair in each corner, holding one large garment drawing and a label-type status line ("White tee, screen printed in 3 colours") announced politely. The controls sit on a navy panel as choice chips: garment (with a small drawing of each), fabric, artwork (demo print or the visitor's own file, which never leaves the browser), one to four inks, and method. Errors use the alert panel.
- **Wipe:** every change pulls the new print in with the headline's grammar in miniature: 2px out of register, wiped left to right over the first 60%, then settled, 450ms on ease-press. None under reduced motion.
- **Screen print:** the print as drawn.
- **Embroidery:** the art is masked by rows of satin bars laid at a slant, with the fabric showing between threads.
- **Transfer:** a paper hairline around the art, the film's underbase showing at its edge.
- **Hand-off:** a "Quote this" button carries garment, method and colour count into the quote form.

### Registration Marks and Colour Bars
- **Crosshair:** a circle quartered by full-width hairlines (1.25px stroke, currentColor), 16–22px. Marks section corners, framed panel corners, the preview stage, and replaces bullets in product lists.
- **Colour bar:** a crosshair followed by one chip per ink in logo order (teal, coral, orange, mustard, navy), overlapping on light grounds, separated by a hairline on dark ones. Teal and navy chips never multiply: a cool chip next to a warm one butts up with a trap, so a bar on a light ground reads teal, trap, coral, orange, mustard (overprinting), trap, navy. Used in panel header strips, figure captions, guide headers and the products index.
- **Swatch rows:** larger overlapping ink chips (on the hero's bottom edge and in the process steps) follow the Warm Overprint and Trap Rules: warm chips overlap and multiply, a chip meeting teal or navy butts up with a trap.

## Do's and Don'ts

### Do:
- **Do** lay inks down at full strength as flat fields, and pick text colour from the Measured Contrast Rule.
- **Do** let only coral, orange and mustard overprint each other with multiply; keep teal and navy knocked out, and trap them where they meet a warm ink.
- **Do** carry tone with a halftone screen whose dots grow across the plate, never by lightening an ink.
- **Do** draw garments in charcoal line and hatching, with the fabric flat inside the lines and the print on top.
- **Do** set every heading in Archivo at 125% width, weight 850, and every label in condensed caps at 62%.
- **Do** use 2px for corners, borders, the button's misregistration and the settle of every pull.
- **Do** mark frames with registration crosshairs and colour bars rather than icons or decoration.
- **Do** divide content with 2px charcoal rules into lists and panels.
- **Do** keep motion to the squeegee pull (460ms headline, 450ms preview) and the button's 300ms press; nothing moves under reduced motion.
- **Do** turn the focus ring paper inside navy and charcoal fields.
- **Do** take ink and neutral hex values from `src/lib/inks.ts` in scripts and SVG, and decide overprint with `isWarm`.

### Don't:
- **Don't** put a separation label or any kicker above a heading.
- **Don't** build card grids; use ruled lists and full-width passes.
- **Don't** tint, fade or gradient an ink, and don't use a warm cream ground.
- **Don't** multiply teal or navy over anything, or multiply a warm ink onto teal or navy beyond the 1.5px trap strip.
- **Don't** let a print multiply with its fabric; it sits on an underbase.
- **Don't** set teal, coral, orange or mustard text on paper.
- **Don't** add blurred or charcoal drop shadows, popovers and menus included; the only offset is a second ink.
- **Don't** fade paper on navy or charcoal; text and rules there are solid paper.
- **Don't** animate the type itself; the ink moves, the words are readable from the first frame.
