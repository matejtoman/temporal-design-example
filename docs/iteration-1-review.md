# Iteration 1 review: what's built, what's missing

Figma: https://www.figma.com/design/GnCOLptVmEvva3lS6BU3rT/Temporal-Design-System
Hand-over notes from each page session (component IDs, gotchas): `docs/handover/`

## Built

| Page | What's there |
|---|---|
| 04 Foundations | 53 variables (Dark/Light), 17 text styles; docs for color, color usage + WCAG contrast table, type, grid & layout, spacing, imagery; `Layout/*` grid components |
| 02 Grid exploration | 10 `Grid/*` components (golden spiral, Fibonacci, horizon, gravity well, polar orbit, constellation, time rings, isometric, wormhole, galaxy spiral), each in 3 roles |
| 03 Collage | Replay analysis + 8-rule recipe, `Collage/*` kit (61 components incl. variants), 5 compositions |
| 05 Graphic elements | 53 components: 10 patterns, 20 shapes, frames/marks, dividers, 12 icons |
| 06 Components | Button, Tag, Eyebrow, Card, Stat, Quote, Logo wall, Nav, Footer pieces (all token-bound, Dark/Light) |
| 07 Content blocks | 8 `Block/*` sets: Hero, Feature grid, Logo bar, Testimonial, Stats, CTA, Blog cards, Footer × Dark/Light × graphic on/off |
| 08 Applications | 20 formats (event, social, one-pagers, blog/email headers), each with a `Card/Recipe` |
| 09 Slides | 3 directions × 10 layouts + masters + Google Slides notes |

AI image credits used: 6 (collage page).

## Cross-cutting gaps (fix in iteration 2)

### Tokens (main session only)
- **Alpha / overlay colors** (e.g. `color/overlay/subtle`, `color/overlay/scrim`): binding a color variable to a paint drops its opacity, so tints are hand-set everywhere.
- **Text on blue/violet**, and fixed `color/text/on-dark` / `on-light` for fixed-color cards.
- **Bigger display sizes**: Display/XXL 160–240 for print, backdrops, stat-led social.
- **Slides text styles**: `Slides/Body` 30, `Slides/Label` 22, `Slides/Footer` 18, display 240+. Web sizes are too small on slides.
- **Bold display weight** for type-led layouts.
- Stroke width and icon size tokens; layout grid styles.

### Missing assets
- **Official Temporal logo (SVG)**. There are 3 different stand-ins across pages.
- **Imagery**: only 2 people photos in the Deck; asteroid and moon images are not true cutouts (black backgrounds). Decide: NASA public domain archive vs AI images.
- Real customer logos, quotes and stats cleared for use (all placeholders now).

### Consistency
- Page 08 built 15 local components because the shared ones didn't exist yet; swap to the page 05/06/02/03 versions.
- Grid demos (02) and the collage web hero (03) use drawn buttons/pills; swap to page 06 components.
- **Lime on Light mode** is low contrast (stat lines, sparkles, small markers). Define which accents are allowed on light.
- **Bug**: lime fill overrides and nested Dark-in-Light frames can render black. Workaround: real hex as paint fallback.

### Not done yet
- Mobile (390) versions of content blocks.
- Full-bleed pattern components (patterns are 240px tiles).
- Real halftone and grain (current versions are approximations).
- Slides not tested in actual Google Slides.

## Decisions for the team
1. Which Slides direction goes forward (A Deep space, B Collage, C Pop editorial, or a mix)?
2. Collage only on dark, or also light? Avoid Replay's cream paper on purpose?
3. Button radius: 4px, sharp, or pill?
4. Color ratio 70/20/10 OK? Lime and sage OK as full-bleed backgrounds?
5. Neptune Blue / Nebula Violet as text on dark (fail contrast at small sizes)?
6. Orbit mark as an official brand mark?
7. Grid margins: 96 web, 128 slides, 64 social?
8. Grids: add variants (density, accent) or keep fixed?
9. Badge band color per ticket type; fixed look per blog category?
10. Slides page size: custom 1920×1080 px or standard 16:9?
