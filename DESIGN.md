---
name: DCG Design Studio
description: Ivory Gallery. A warm ivory page like a design monograph, charcoal chapters for the dark rooms, muted gold as thin lines. Big real photos, refined serif type, lots of air.
colors:
  ivory: "#f4efe7"
  paper: "#ebe4d8"
  stone: "#d8cfc0"
  charcoal: "#1d1c1a"
  charcoal-2: "#2a2826"
  ink: "#1d1c1a"
  ink-soft: "#5e574d"
  gold: "#a8844c"
  gold-light: "#d9bd84"
typography:
  display:
    fontFamily: "Cormorant Garamond, Georgia, serif"
    fontSize: "clamp(46px, 6.6vw, 108px)"
    fontWeight: 300
    lineHeight: 0.98
  headline:
    fontFamily: "Cormorant Garamond, Georgia, serif"
    fontSize: "clamp(36px, 4.4vw, 68px)"
    fontWeight: 300
  label:
    fontFamily: "Jost, system-ui, sans-serif"
    fontSize: "11.5px"
    fontWeight: 500
    letterSpacing: "0.26em"
    textTransform: uppercase
  body:
    fontFamily: "Jost, system-ui, sans-serif"
    fontSize: "17px"
    fontWeight: 350
    lineHeight: 1.7
---

# Design System: DCG Design Studio

Owner said: follow the client's guide, skip the canvas, make it modern and aesthetic (2026-12-15). Replaces the earlier "Noir & Brass" draft. No canvas; this file is the design.

## Overview
"Ivory Gallery". Reads like a printed design monograph: warm ivory paper, charcoal text, thin muted-gold rules, generous margins, numbered chapters (01 / 02 …). Charcoal chapters appear for the dark, gold-trimmed Palladium bedroom and the philosophy, so the page has rhythm: light, dark, light. Photos are sharp-cornered like architectural prints.

## Colors
- Page `ivory`, alternate bands `paper`, hairlines `stone`. Dark chapters `charcoal` with ivory text.
- Text `ink`, secondary `ink-soft`. Accent `gold` (on ivory) / `gold-light` (on charcoal), only for 1px rules, labels, italic accent words and the main button.
- **One gold fill per screen**: the Start a Project button.

## Typography
- Cormorant Garamond 300 for display and headings, one italic word per heading (`<em>`, gold).
- Jost for body (350) and labels (500, uppercase, 0.26em tracking, preceded by a 28px gold rule and a chapter number).

## Layout
- Max width 1360px, gutter clamp(20px, 4vw, 56px), section padding clamp(88px, 11vw, 168px).
- Asymmetric 12-col grid; text 5 cols, image 7. Radius 0 on photos; buttons square.

## Components
- **Buttons:** primary = charcoal fill, ivory text (gold on dark chapters), arrow slides, `.btn-sweep`. Ghost = 1px ink/25% border, fills charcoal on hover.
- **Text links:** `.tlink`, gold underline growing from the left.
- **Header:** fixed, ivory at 88% with blur after scroll; over the dark hero photo it is transparent. Logo tile 46px. Full-screen menu on phones.
- **Project card:** cover photo in `.frame` (slow zoom), meta row (type · year · place), title in serif, "Completed" or "3D Visualization" tag. Cursor badge "View".
- **Service directory row:** number, name, one-line description, pricing basis on open (`<details>`), `.row-shift` hover.

## Sections (order, from guide §7)
1. **Hero** (charcoal, full-bleed DCG-197 at right 58%, lamp intro): label "Licensed Interior Design · Iloilo", the tagline as a 3-line display headline, the guide's introduction, buttons Start a Project / View Selected Projects, credential strip at the bottom.
2. **Studio statement** (ivory): scroll-lit "Design shaped around people, purpose, and place." + approach paragraph + 3 credentials with count-up for 10+.
3. **Signature services** (ivory): Full Interior Design (Flagship), DCG Bespoke (Brand differentiator), DCG Design & Build (Integrated delivery), as stacking cards on desktop (photo + tagline + scope list).
4. **Additional capabilities** (paper): 3D Visualization, FF&E, Project & Site Coordination, 3 columns with photos (clip reveal).
5. **Selected projects** (ivory): 4 project cards, Palladium large; each opens a gallery lightbox (morph). Before/after transformations from Sage Cool Breeze in a 2-up below.
6. **Materials & detail band** (charcoal): material mood board + 3 detail shots, zoom lens on the board.
7. **Philosophy** (charcoal): Authenticity, Thoughtfulness, Timelessness over the gold-panel bedroom, zoom-out band.
8. **Principal designer** (ivory): name, title, credentials, short profile (from their draft) with signature line.
9. **Process** (paper): Discover, Develop, Coordinate, Realise, gold line grows.
10. **Services directory** (ivory): 5 categories, 10 services, pricing basis and the pricing note.
11. **Kind words** (ivory): 3 sample quotes.
12. **FAQ** (paper): pricing, areas, 3D on its own, fabrication costs, design & build, first step.
13. **Start a Project** (charcoal, lamp): headline, what to tell us (the guide's inquiry fields), contact list, hours, PDFs to download.
14. **Footer**: huge "DCG Design Studio" wordmark, supporting line, socials.

## Pages (Revision 1, replaces the one-page order above)
Every page uses `src/layouts/Page.astro`: header, content, charcoal contact band, footer. Inside pages open with a path line (`Crumbs`) and a large h1 (`PageHead`), project pages with a full-bleed photo.
- **Dropdowns:** solid ivory panel, 1px stone border, radius 0, serif links, small `gold-deep` group names. Opens on hover, the arrow button or the keyboard; Escape closes. Full menu below 1100px with "+" groups.
- **Gallery:** justified rows, photos keep their own shape, tap to enlarge.
- **No numbered chapter labels.** Numbers stay only on real sequences (the four process steps).
- **Added colors:** `gold-deep` #866531 for small gold text and hovers on ivory (passes contrast); #cfc4b2 for hairlines on `paper`.
- Captions and tags 13–15px; article text 17–19px in a 68ch column.

## Motion
Base: hero intro, `data-reveal`, `data-split` on h2s, hovers everywhere.
Picks: Hero photo lamp, Film grain on hero (5%), Header over dark, Scroll-lit text (statement), Count-up (credentials), Stacking cards (signature services, desktop), Clip reveal (capabilities), Cursor badge + Morph lightbox (projects), Zoom lens (material board), Zoom-out band (philosophy), Line grow (process), Lamp gfx (contact).

## Do's and Don'ts
Do: label renders as 3D Visualization; use the exact service names; let photos breathe.
Don't: rounded corners, glassy cards, icons in circles, invented prices, any change to the logo.
