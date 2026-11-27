---
name: Yubo Zhao, Engineering Computation Pad
description: A portfolio drawn on a pale green 5 mm engineering pad; every project is a worked problem with a boxed result.
colors:
  pad: "#e5edd9"
  pad-fill: "rgb(229 237 217 / 0.94)"
  grid-minor: "rgb(88 132 66 / 0.1)"
  grid-major: "rgb(88 132 66 / 0.2)"
  ink: "#1d2326"
  ink-soft: "#435046"
  rule: "#1d2326"
  rule-soft: "rgb(29 35 38 / 0.28)"
  check-red: "#b42d1a"
  pen-blue: "#1d3787"
  pen-blue-wash: "rgb(29 55 135 / 0.1)"
typography:
  display:
    fontFamily: "Barlow Condensed, Arial Narrow, sans-serif"
    fontSize: "clamp(3.4rem, 1.6rem + 7.4vw, 6.25rem)"
    fontWeight: 700
    lineHeight: 0.86
    letterSpacing: "-0.005em"
  headline:
    fontFamily: "Barlow Condensed, Arial Narrow, sans-serif"
    fontSize: "clamp(2rem, 1.4rem + 2.2vw, 3rem)"
    fontWeight: 700
    lineHeight: 0.95
    letterSpacing: "0.01em"
  title:
    fontFamily: "Barlow Condensed, Arial Narrow, sans-serif"
    fontSize: "clamp(1.5rem, 1.2rem + 1vw, 2rem)"
    fontWeight: 700
    lineHeight: 0.95
    letterSpacing: "0.01em"
  body:
    fontFamily: "Barlow, system-ui, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 400
    lineHeight: 1.6
  body-compact:
    fontFamily: "Barlow, system-ui, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.6
  body-lead:
    fontFamily: "Barlow, system-ui, sans-serif"
    fontSize: "1.375rem"
    fontWeight: 400
    lineHeight: 1.4
  body-note:
    fontFamily: "Barlow, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.6
  category:
    fontFamily: "Barlow, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 500
  signature:
    fontFamily: "Barlow, system-ui, sans-serif"
    fontSize: "1.25rem"
    fontWeight: 400
  label:
    fontFamily: "Barlow Condensed, Arial Narrow, sans-serif"
    fontSize: "0.8125rem"
    fontWeight: 600
    letterSpacing: "0.1em"
  table-head:
    fontFamily: "Barlow Condensed, Arial Narrow, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 600
    letterSpacing: "0.12em"
  action:
    fontFamily: "Barlow Condensed, Arial Narrow, sans-serif"
    fontSize: "1rem"
    fontWeight: 600
    letterSpacing: "0.08em"
  measure:
    fontFamily: "JetBrains Mono, ui-monospace, monospace"
    fontSize: "0.875em"
    fontWeight: 400
    fontFeature: "\"liga\" 0, \"calt\" 0"
rounded:
  none: "0px"
spacing:
  hair: "4px"
  cell: "12px"
  half-u: "10px"
  u: "20px"
  2u: "40px"
  3u: "60px"
  4u: "80px"
  5u: "100px"
  container: "1200px"
components:
  button-primary:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.pad}"
    typography: "{typography.action}"
    rounded: "{rounded.none}"
    padding: "0 20px"
    height: "44px"
  button-primary-hover:
    backgroundColor: "{colors.pen-blue}"
    textColor: "{colors.pad}"
  button-secondary:
    backgroundColor: "{colors.pad}"
    textColor: "{colors.ink}"
    typography: "{typography.action}"
    rounded: "{rounded.none}"
    padding: "0 20px"
    height: "44px"
  button-secondary-hover:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.pad}"
  button-pressed:
    backgroundColor: "{colors.pen-blue}"
    textColor: "{colors.pad}"
  button-small:
    padding: "0 14px"
    height: "36px"
  stamp-fail:
    textColor: "{colors.check-red}"
    padding: "4px 12px"
    rounded: "{rounded.none}"
  stamp-pass:
    textColor: "{colors.pen-blue}"
    padding: "4px 12px"
    rounded: "{rounded.none}"
  stamp-status:
    textColor: "{colors.ink}"
    padding: "4px 12px"
    rounded: "{rounded.none}"
  answer-box:
    textColor: "{colors.ink}"
    padding: "5px 12px"
    rounded: "{rounded.none}"
  materials-line:
    textColor: "{colors.ink}"
    typography: "{typography.body-note}"
    padding: "12px 0"
  witness-signature:
    textColor: "{colors.pen-blue}"
    typography: "{typography.signature}"
  title-block-cell:
    backgroundColor: "{colors.pad-fill}"
    textColor: "{colors.ink}"
    padding: "10px 14px"
  title-nav:
    backgroundColor: "{colors.pad}"
    textColor: "{colors.ink}"
    height: "60px"
  title-nav-mark:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.pad}"
    width: "60px"
  title-nav-link-current:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.pad}"
  title-nav-link-hover:
    backgroundColor: "{colors.pen-blue-wash}"
    textColor: "{colors.pen-blue}"
  tag:
    backgroundColor: "{colors.pad-fill}"
    textColor: "{colors.ink}"
    padding: "2px 10px"
    rounded: "{rounded.none}"
  ruled-table-cell:
    backgroundColor: "{colors.pad-fill}"
    textColor: "{colors.ink}"
    padding: "12px 16px"
  ruled-table-head:
    textColor: "{colors.ink-soft}"
    typography: "{typography.table-head}"
  problem-category:
    textColor: "{colors.ink-soft}"
    typography: "{typography.category}"
    padding: "12px 16px"
---

# Design System: Yubo Zhao, Engineering Computation Pad

## Overview

**Creative North Star: "The Witnessed Computation Pad"**

The site is a stack of numbered sheets torn from an engineer's green computation pad. Graphite ink sits on a ruled 5 mm grid; each project is set out the way a worked problem is set out on paper (Given, Find, Solution, Limits, then a result with a double rule drawn round it). Structure is carried by drawn rules, not by surfaces: ruled title blocks, header strips, tables and boxed answers do the work that cards and shadows do elsewhere. The page is light, dense in the way a good drawing sheet is dense, and every mark has a job.

Colour behaves like the pens on the desk. Graphite is the default; blue-black pen marks things that pass, links and anything the visitor is currently pointing at; red check ink appears only where something failed, where a stamp is struck, or where a mark is circled. Display type is condensed drafting caps; body type is a plain humanist sans; monospace is reserved for code and measurements. Motion is sparse and authored: the first sheet writes out a gate check line by line and a stamp lands; nothing else moves on its own.

This world replaces the site's previous dark, lime-accented look. It is not a dark name-hero over a card grid, and it does not use rounded corners, drop shadows, gradient fills or frosted glass.

**Key Characteristics:**
- Pale pad green ground with a visible 20px minor / 100px major grid, aligned to the 1200px sheet.
- Square corners everywhere (0px); depth is drawn with 1px, 2px and 3px ink rules.
- Three inks with strict jobs: graphite, blue-black pen, red check ink.
- Condensed uppercase drafting caps for display, labels and actions.
- Boxed answers (double rule) round computed results only, rubber stamps for verdicts and status, ruled title blocks and ruled tables as the recurring furniture.
- One authored motion sequence (gate write-out and stamp landing); everything else is a state change.

## Colors

A three-ink palette on a pale green engineering pad: graphite for writing, blue-black pen for passing and pointing, red check ink for failures and marks.

### Primary
- **Graphite Ink** (`ink`): all body text, headings, the 2px and 3px structural rules, the solid primary action, the title-nav monogram cell and the current-location nav cell. `rule` carries the same value and names its use as a line.

### Secondary
- **Blue-Black Pen** (`pen-blue`): links, focus outlines, text selection, caret, passing checks (ticks, VERIFIED stamp, BUILT status stamp), the pressed state of toggle buttons, the primary button's hover, citations, "used in" references, the crosshair and the witness signature on the last sheet. **Pen Wash** (`pen-blue-wash`) tints hovered nav cells, hovered index cells, active table rows and cited source pages.

### Tertiary
- **Red Check Ink** (`check-red`): failed checks, the BLOCKED stamp, contradicting sources, failing paths and boxes in SVG figures, block marks, and the hand-drawn circle round a selected bill-of-materials index cell. Red has no wash in use; failure is shown by ink, never by a tinted area.

### Neutral
- **Pad Green** (`pad`): the page ground and the fill of anything that must hide the grid behind it (sticky nav, dialog, crosshair readout, SVG boxes, secondary buttons).
- **Pad Fill** (`pad-fill`): a 94% pad tint for bordered furniture (title blocks, figures, problem numbers, tables, tags, appendix cards) so the grid barely shows through.
- **Grid Minor / Grid Major** (`grid-minor`, `grid-major`): the 20px and 100px ruled lines of the pad, used only in the body background. They are kept faint so the grid reads as paper and the text always reads first.
- **Soft Graphite** (`ink-soft`): secondary text, field labels, sheet numbers, table heads, captions, disabled controls.
- **Soft Rule** (`rule-soft`): 1px internal rules between rows and cells, dashed gate-row separators, disabled button borders.

### Named Rules
**The Red Means Wrong Rule.** Red check ink is reserved for failures, struck stamps and circled marks. It never decorates, never marks a link, never colours a heading or a passing state. If nothing failed and nothing was circled, there is no red on the screen.

**The Pen Points Rule.** Blue-black pen marks what passes and what the visitor can act on or is pointing at (links, focus, hover washes, pressed toggles); the one written mark in it is the Prepared-by signature. It is never used as a decorative fill.

**The Three Pens Rule.** No fourth hue. New states are expressed with graphite, pen blue, red check ink and their washes, or with rule weight.

## Typography

**Display Font:** Barlow Condensed 500/600/700, self-hosted (fallback Arial Narrow, sans-serif)
**Body Font:** Barlow 400, 400 italic, 500, 600, self-hosted (fallback system-ui); italic is reserved for the witness signature
**Label/Mono Font:** JetBrains Mono variable, self-hosted (fallback ui-monospace), for code and measurements only

**Character:** Condensed drafting caps letter the sheet the way a title block is lettered; the plain humanist body reads like the engineer's own notes. Mono appears only where a number or a path is being measured.

### Hierarchy
- **Display** (700, `clamp(3.4rem, 1.6rem + 7.4vw, 6.25rem)`, 0.86): the name on Sheet 01 only.
- **Headline** (700, `clamp(2rem, 1.4rem + 2.2vw, 3rem)`, 0.95, uppercase): sheet titles, problem titles, the sign-off line. Problem and sheet numbers use the same face at a fixed 3rem (2.25rem on phones).
- **Title** (700, `clamp(1.5rem, 1.2rem + 1vw, 2rem)`, 0.95, uppercase): experience entries, appendix cards; 1.125–1.5rem caps for figure headings and BOM groups.
- **Body** (400, 1.125rem, 1.6): running text, capped at 62–65ch. **Compact** (`body-compact`, 1.0625rem) for compact worked rows and the hero facts values. **Lead** (1.375–1.5rem, 1.35–1.4) for the thesis and profile lead; the hero thesis is capped at 34ch.
- **Note** (`body-note`, 400, 1rem): materials and focus lists, figure captions, the BOM "Also in stock" line and sub-lines. Lists in this face are joined with a middle dot that is bound to the item before it by a no-break space, so a line never starts with a dot.
- **Signature** (`signature`, 400 italic, 1.25rem, pen blue): the Prepared-by name in the witness block only.
- **Category** (`category`, body face 500, 1rem, sentence case, soft graphite): the category line under each problem title. It is a short plain phrase, not tracked caps.
- **Label** (600, 0.8125rem, 0.1em tracking, uppercase, soft graphite): field labels inside ruled cells, sheet meta, sample notes, colophon. Table heads use `table-head` (0.875rem, 0.12em).
- **Action** (600, 1rem / 0.875rem small, 0.08em tracking, uppercase): buttons, nav links, hero text links.
- **Measure** (JetBrains Mono, 0.85–0.95em, ligatures off): code, HTTP lines, coordinates, sheet counter, row numbers, "used in" problem references (P1 · P3).

### Named Rules
**The Lettered Caps Rule.** Every heading, label and action is uppercase condensed Barlow; running prose never is.

**The Labels Live In Cells Rule.** Small-caps labels sit inside a ruled cell or strip next to the value they name (title blocks, table heads, the sheet strip). They are never floated above a heading as a kicker.

**The Plain Reading Rule.** Text is written to be read at a glance: short, plain sentences in the body face at 1.125rem and 1.6 line height. Caps are for labels, keys, actions and stamps only, never for a sentence or a category line. No text is set below 0.8125rem (13px).

**The Mono Measures Rule.** Monospace is for code, coordinates and counts. It is not a display or decoration face, and lists of materials, skills or disciplines are words, so they are set in the body face.

## Layout

The page is a single column of numbered sheets inside a 1200px container (`--container`), with a 20px gutter each side and the container width rounded down to whole grid units. The body grid is centred on the viewport and offset (`calc(50% + 50px)` major, `calc(50% + 10px)` minor) so the sheet's left and right edges land on 100px major lines.

The base unit is 20px = 5 mm (`--u`). Large rhythm is whole units: 40px between columns and before sheet bodies, 60px for hero padding and wide two-column gaps, 80px before the witness block, 100px between worked problems and above each sheet and the colophon. Inside ruled cells the rhythm tightens to 4, 8, 10, 12, 14 and 16px.

Each sheet opens with a header strip: a 3px rule on top, a 1px rule under, a three-column grid of sheet number (80px), title, and meta label. Sheet 01 splits 5 : 7 (introduction left, live problem right); profile and sign-off split 7 : 5, and the witness block under the sign-off is three equal columns with 40px gaps; worked problems split their body 1 : 1, alternating the figure side on even problems, with the figure sticky at 100px from the top. Experience entries use a 180px / 1fr / 220px row.

### Responsive behaviour
- **≤1023px:** every two-column split collapses to one column. On Sheet 01 the intro unwraps and the order becomes name, thesis, actions, the live gate, then the facts block, so the demo comes before the fact list. Problem figures stop being sticky and stop alternating. Experience rows become 140px / 1fr. The BOM index drops from 10 to 5 columns and hides titles. The crosshair is disabled below 1024px and on coarse pointers.
- **≤899px:** the title-block nav hides its link cells and shows a menu cell that opens a full-screen dialog of 2rem caps links.
- **≤699px:** sheets start 60px down; strips, title blocks, worked rows, materials lines and gate rows stack label above value; sheet and problem numbers drop to 2.25rem / 60px; stamps in problem heads move to their own row and the gate verdict stamp drops to 1.25rem; results rows re-flow to a 56px / 1fr / auto grid and BOM rows to a two-column 44px / 1fr grid (the used-in line under the material), both with the header visually hidden, so nothing scrolls sideways; the witness block stacks.
- **≤399px:** the nav drops its Engineer cell (60px / 1fr / 60px).

## Elevation & Depth

The system is flat. There are no box shadows, no gradient fills, no backdrop-blur surfaces. Depth is drawn: a 3px rule opens a sheet, 2px rules bound furniture (title blocks, figures, tables, problem numbers, buttons), 1px graphite rules divide primary cells and 1px soft rules divide rows. Furniture sits on `pad-fill` so the grid fades behind it without disappearing. The one stacking effect is the sticky title-nav and BOM index, which hide the grid with solid `pad`. The modal dialog backdrop is a 40% graphite veil.

### Named Rules
**The Drawn Not Lifted Rule.** Separation comes from rule weight and pad fill, never from shadow. If a surface needs to read as on top, it gets a heavier rule and a solid pad fill.

**The Grid Is Material Rule.** The ruled grid is drawn with hard-stop 1px CSS gradients; that is the pad itself, not a gradient fill, and it stays visible behind content everywhere except under sticky and modal surfaces.

## Shapes

Square corners throughout (0px); nothing is rounded except SVG pen strokes, which use round caps and joins. Borders are solid ink rules; dashed rules mark something provisional or interactive inside a figure (gate-row separators, formula targets). The two recurring silhouettes are the tilted stamp (rotated −3° to −8°, 3px border in its own ink, multiplied onto the paper) and the boxed answer (a 1px border plus a 1px outline offset 3px, giving the double rule drawn round a result). The circled mark is a hand-drawn SVG ellipse in red check ink.

## Components

### Buttons
Drafting-ink rectangles, tactile and plain.
- **Shape:** square (0px), 2px graphite border, 44px tall (36px small), 0 20px padding (0 14px small), 10px icon gap; icons are 18px line SVGs.
- **Primary:** solid graphite with pad text, used once per area for the main action (Résumé). Hover turns it pen blue, border and fill.
- **Secondary:** pad fill, graphite text and border. Hover inverts to solid graphite.
- **Pressed toggle (`aria-pressed`):** solid pen blue with pad text.
- **Active:** nudges down 1px. **Disabled:** transparent, soft-rule border, soft-graphite text.
- **Focus:** 2px pen-blue outline, 3px offset (global).
- **Text links:** pen blue, 1px underline at 0.22em offset, 2px on hover; hero links are set in action caps.

### Rubber stamps
- **Style:** inline block, 4px 12px padding, 3px border in currentColor, condensed 700 caps, 0.1em tracking, `mix-blend-mode: multiply`, tilted by `--stamp-tilt` (default −4°).
- **Inks:** red for BLOCKED and other failures; blue for VERIFIED and BUILT; graphite for neutral status (PROTOTYPE, TESTBED, RESEARCH PROTOTYPE).
- **Landing:** when motion is allowed a struck stamp lands from 1.6× scale and 2px blur to rest in 420ms on the ease-out curve.

### Boxed answers
- **Style:** the double rule, a 1px graphite border with a 1px outline offset 3px; 5px 12px padding; condensed 600 caps. A large variant (2.5rem) carries headline results; the metric variant enlarges the figure inside.
- **Where:** only round a computed result: the Result row of each worked problem, the tensor figure's retained-memory total, and the large experience result (3×). Gate verdicts are carried by the stamp alone and results-table values are plain caps.

**The Box Means Answer Rule.** The double rule goes round a result that was worked out, and nothing else. A verdict is stamped, a table value is lettered; neither is boxed.

### Title blocks and the title-block nav
- **Title block:** a 2px-bordered grid of cells on pad fill; each cell is a soft-ruled 10px 14px box with a label over its value. Two columns by default, one on phones and for contact.
- **Hero actions:** directly under the thesis, before the facts block: the Résumé (primary) and Email buttons, then GitHub and LinkedIn as action-caps text links. The facts block (Program, Subject, Seeking, Record) is a 2px-ruled title block of 90px label / value rows after them.
- **Nav:** a sticky 60px ruled strip that is the navigation: a 60px solid-graphite monogram cell (pen blue on hover), Engineer and Program cells, a row of link cells, and a mono Sheet nn of N counter. Link cells hover to pen wash with pen text; the current section's cell is solid graphite.

### Ruled tables
- **Style:** full-width, 2px outer rule on pad fill, 12px 16px cells divided by 1px soft rules, a 2px rule under the header; header in label caps, row numbers in mono soft graphite, tabular figures throughout.
- **Results values:** plain display caps (700, 1.125rem, 0.04em tracking) with a soft-graphite body sub-line; never boxed.
- **Bill of materials:** each group is a heading (caps title with a body-face context note) over a table of only the materials a project used, with a mono pen-blue "used in" column; materials no project used are listed after the table as an "Also in stock" note line rather than as empty rows.
- **States:** an active BOM row takes the pen wash; the BOM index cell for the selected project is circled in red check ink. Idle circles are hidden (opacity 0) and draw in over 420ms when circled.

### Worked problem
- **Head:** an 80px bordered number square, the problem title in headline caps with its category beneath in the sentence-case category style, and a status stamp.
- **Body:** a definition list under a 2px top rule; each row is a 100px caps key (Given, Find, Solution, Limits, Result) and a 62ch value, divided by soft rules; solution steps are numbered with condensed markers; Result holds boxed answers.
- **Materials line:** directly under the worked list, a line closed by a 2px rule: a 100px condensed caps key (MATERIALS) and a body-note list of what the problem was built with. Experience entries reuse it keyed FOCUS, with a 60px key and a 1px soft rule above instead of the 2px rule below.
- **Figure:** a 2px-bordered pad-fill frame holding drawn SVG (2px graphite boxes and paths, condensed caps text, mono notes, round-capped pen marks, red only on failing parts), captioned under a 1px rule with a caps figure number.

### Tags
Capability tags are small ruled chips: 1px graphite border, pad fill, 2px 10px padding, 0.875rem condensed caps.

### Live gate run (signature)
The first sheet's problem frame runs the regression gate as a list of rows (110px caps label, body) divided by dashed soft rules. Rows write out one at a time, every 520ms, each body wiping in left to right over 460ms; the verdict row is the stamp alone (2rem, 1.25rem on phones), struck red BLOCKED with no boxed text beside it. Step, Replay and Apply-fix buttons sit beneath; applying the fix replays the run and lands a blue VERIFIED stamp.

### Witnessed sign-off
Under the sign-off on the last sheet, a three-cell witness block like a bound lab-notebook page: Prepared by, Revision, Next step. Each cell is a label over a 1.25rem value written on a 1px graphite line; the Prepared-by value is the signature, body italic in pen blue.

### Drafting crosshair (signature)
On fine pointers at 1024px and wider, with motion allowed, two 1px pen-blue hairlines at 28% opacity follow the pointer, and a ruled mono readout in the bottom-left margin reports the position in millimetres from the sheet's left edge.

### Motion grammar
- The authored motions are the gate write-out with its stamp landing, the BOM circle drawing in (420ms stroke), and the pointer-following crosshair. Everything else is a 160ms colour or 1px transform state change on the shared ease-out curve (`cubic-bezier(0.16, 1, 0.3, 1)`).
- `prefers-reduced-motion: reduce` and the site's motion toggle (`html[data-motion="paused"]`) both remove all animations and transitions; the gate then renders its complete state at once and the crosshair is off. Smooth scrolling is disabled under reduced motion.
- Before the client run starts, the gate rows and stamp are held hidden so the prerendered final state never flashes, with a 3s fallback that reveals them if scripts fail.

## Do's and Don'ts

### Do:
- **Do** keep every corner square (0px) and draw structure with 1px, 2px and 3px ink rules.
- **Do** align sheets to the 20px = 5 mm grid and keep the 1200px container edges on major 100px lines.
- **Do** set out each project as a worked problem (Given, Find, Solution, Limits, boxed Result) with a materials line and a drawn figure.
- **Do** use red check ink only for failures, struck stamps and circled marks; use pen blue for passing checks, links, focus and hover.
- **Do** put bordered furniture on `pad-fill` and anything sticky or modal on solid `pad`.
- **Do** honour both `prefers-reduced-motion` and `data-motion="paused"` by rendering final states without animation.
- **Do** label synthetic demo data inside figures as sample, in label caps.
- **Do** keep the double-rule box for computed results; stamp verdicts and letter table values.
- **Do** join inline lists through the shared middle-dot helper so the dot stays with the item before it.
- **Do** write short, plain sentences and keep running text at 1.125rem with a 1.6 line height.

### Don't:
- **Don't** use box shadows, gradient fills, backdrop blur or glass surfaces; the hard-stop grid lines are the only gradients, and the only blur is the 2px landing blur of a struck stamp.
- **Don't** round corners on buttons, cards, tables, inputs or stamps.
- **Don't** use red for emphasis, links, headings or anything that passed.
- **Don't** add a fourth hue or a dark theme to this world.
- **Don't** float small-caps kicker labels above headings; labels live inside ruled cells.
- **Don't** set display or decorative text, or lists of materials and skills, in monospace.
- **Don't** add ambient or scroll-triggered motion beyond the gate run, the stamp landing, the BOM circle and the pointer-following crosshair.
- **Don't** return to a dark name-hero over a grid of cards.
- **Don't** set sentences or category lines in tracked caps, or any text below 0.8125rem (13px).
