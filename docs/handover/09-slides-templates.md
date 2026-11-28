# 09 · Slides templates: hand-over (Figma page `10:100`)

**Round 3 (Deck look):** every layout on the page now follows the brand Deck (page 01, `5:503`) and `docs/style-dna.md`.
The structure, component IDs, names and placeholders are unchanged, so the template assembler keeps working.

| Direction | Wrapper | Layout row | Look now |
|---|---|---|---|
| A · Deep space | `12:2135` | `12:2141` | Deck dark (closest to the Deck itself) |
| B · Collage | `12:2142` (now Dark mode) | `12:2148` | Deck dark, imagery-led collage |
| C · Pop editorial | `12:2149` (Light mode) | `12:2155` | Deck light: holographic, bold editorial type |

Each row has 10 slide components (`Slides/<Direction>/<NN> <Layout>`: Cover, Agenda, Section divider, Text + image,
Two columns, Bullets, Data, Quote, Team, Closing) plus a notes card (A `12:10717`, B `12:10735`, C `12:10753`).
Page header: `12:2131`.

![A · Deep space](09-slides/a-deep-space.jpg)
![B · Collage](09-slides/b-collage.jpg)
![C · Pop editorial (light)](09-slides/c-pop-editorial-light.jpg)

| A cover | B section | C cover |
|---|---|---|
| ![](09-slides/a-cover.jpg) | ![](09-slides/b-section.jpg) | ![](09-slides/c-cover.jpg) |

Content slide with the quieter background: ![](09-slides/a-content-text-image.jpg)

## Slide IDs
- A: 01 `12:3237`, 02 `12:3297`, 03 `12:3372`, 04 `12:3430`, 05 `12:3493`, 06 `12:3561`, 07 `12:3636`, 08 `12:3718`, 09 `12:3782`, 10 `12:3862`
- B: 01 `12:6177`, 02 `12:6190`, 03 `12:6217`, 04 `12:6227`, 05 `12:6243`, 06 `12:6263`, 07 `12:6282`, 08 `12:6308`, 09 `12:6320`, 10 `12:6352`
- C: 01 `12:8673`, 02 `12:8685`, 03 `12:8708`, 04 `12:8714`, 05 `12:8727`, 06 `12:8738`, 07 `12:8758`, 08 `12:8782`, 09 `12:8790`, 10 `12:8814`

## Masters (each sits in a labeled `Master card / …`)
| Master | ID | Layers (all library instances) |
|---|---|---|
| A Background · Title | `12:2156` | canvas #141414, `Atmosphere/Starfield`, `Glow warm` bottom-left, `Glow cool` top-right, `Grid/Node field`, `Mark/Orbit arc` |
| A Background · Content | `12:2208` | canvas, Starfield 35%, faint cool glow, orbit arc on the top edge, Deck binder rail (rings + dotted line). No grid behind text |
| A Footer | `12:2261` | `Logo/Temporal` (Full, Auto) + deck title + slide number, `Slides/Footer` |
| B Background · Collage | `12:2265` | canvas, Starfield 70%, warm glow bottom-right, orbit arc |
| B Tag | `12:2267` | lime (emphasis) by default; override to blue (category) or surface (neutral) |
| B Tape | `12:2269` | `color/overlay/medium` (white 16%) |
| B Photo frame | `12:6174` | white border (`bg/inverse`), image, ink caption |
| B Footer | `12:2270` | as A |
| C Background · Light title | `74:2218` | #F3F8F8, `Atmosphere/Holographic light`, `Grid/Node field` (ink lines in Light mode), `Pixel blocks/Edge stack` right, `Pixel blocks/Corner light` |
| C Background · Light content | `12:2279` | #F3F8F8, Holographic light at 60%, Edge stack on the right edge (clear of the footer) |
| C Footer | `12:2274` | heavy rule + logo + deck title + slide number |

Every slide ends with a `Texture/Grain` instance (`50:2297`; Dark variant on A/B, Light on C) as its top layer, sized 1920×1080.
Dark content slides use grain at 50% (A) or 60% (B) because the tiled grain at 100% fights 30 px body text. Title slides use 100%.

## Type and colour on the slides
- Headlines: `Slides/Display` / `Slides/Title` (Inter Light). C keeps `Display/L Bold` and `Headline/H2 Bold`.
- One highlighted word per headline in `color/accent/highlight` (mint on dark, Neptune blue on light), set with a range fill.
- Labels: `Slides/Label` (Space Mono caps) in `text/secondary`. Body: `Slides/Body` in `text/secondary`.
- Lime only for the cover tag and CTA tags. Blue tags for categories. The four node colours appear only as `Mark/Node` bullets and grid nodes.
- Chart bars: `text/secondary` (dark) or ink (light), with the highlight colour on the last bar. Both pass 3:1 for non-text marks.

## Clear zones (2026-11-28)
Rules: only the ground (base fill, starfield, holographic light, glow, grain) sits behind the logo or inside its clear space (half the mark height on every side); only the ground and the hairline grid with its small nodes sit behind text.
**How the backgrounds are built:** the slide backgrounds are not baked images yet. Each slide holds live `Background · … (flatten)` instances of the master components (stacked atmosphere, grid and orbit instances), and the extras are live layers named `(flatten)` or `(cutout)`. Nothing has been exported. So the fix was made on the live layers; the flatten step later bakes a clean result. Keep the exported PNG one per layout, as before.
Audit: the `logoZone` and `textOverlap` checks from `skills/temporal-asset/scripts/lint.figma.js`, run over all 30 slides with the `Background` instances expanded (the lint treats a layer named `Background` as ground and would not look inside). Before: 8 slides broke the rules (A01, A10, B01, B02, B07, B08, B09, B10). After: 0 on logo and text (B09: the new labels sit on the photo frames' own chips, which is fine).

| Slide(s) | Problem | Fix | Old value |
|---|---|---|---|
| A01 `12:3237`, A10 `12:3862`, B10 `12:6352` | `Grid/Node field` line and `Mark/Orbit arc` ran through the logo corner; orbit crossed the tag, title and subtitle | Master `Background · Title` (`12:2156`): grid instance `74:2158` moved 300 px left (grid now ends at x 1620). Orbit arc hidden on the three slides (`I74:5786;74:2167`, `I74:6123;74:2167`, `I74:6969;74:2167`); A03 and B03 keep it, they are clean | Grid x 0. Orbit visible at -160,-40. No position of the arc clears the logo and every title layout, so it is off on these three |
| B Cover `12:6177`, Agenda `12:6190`, Data `12:6282`, Quote `12:6308`, Team `12:6320` | Orbit arc crossed titles, subtitle, values, names | Master `Background · Collage` (`12:2265`): orbit `74:2201` lowered to y 940 (a sliver along the bottom edge, under every text box) | y 700 |
| B Closing `12:6352` | Shooting star `74:6991` over the contacts line | Moved to 960,620 | 700,700 |
| B Cover, Agenda, Text + image, Two columns, Data, Quote, Team | `Collage/Tape` on photo frames, cards and the stat panel (deprecated 2026-11-28) | 11 tape instances replaced by `Collage/Label` (Lilac), same centre and tilt: `127:10252` FIG. 01 (was `74:6701`), `127:10255` FIG. 02 (`74:6743`), `127:10258` FIG. 04 (`74:6801`), `127:10261` NO. 01 (`74:6826`), `127:10264` NO. 02 (`74:6832`), `127:10267` NO. 01 (`74:6883`), `127:10270` FIG. 08 (`74:6922`), `127:10273` to `127:10282` TEAM 01 to 04 (`74:6939`, `74:6945`, `74:6951`, `74:6957`) | Tape 200×48 at 1300,96 rot -6; 1460,96 rot 8; 1320,112 rot -4; 420,330 rot -10; 1300,310 rot 10; 300,150 rot -8; 1480,170 rot 6; 230,280 rot -10; 670,280 rot 10; 1110,280 rot -10; 1550,280 rot 10 |

The `B Tape` master (`12:2269`) and its master card (`16:8118`) are still on the page, with no instance left; they go when `Collage/Tape` is deleted.
Contrast audit (AA) on the three layout rows: 296 text layers, 296 pass, 0 fail, 0 check.

## Google Slides: what gets flattened into the background PNG (per layout)
Text, tags, panels, rules, bullets, bars, images, photo frames, the logo and the footer stay editable.
Everything below gets baked into one PNG per layout (Slides can't do blend modes, glows, image opacity stacks or a grain layer over text).
In Figma the grain sits above the text; in Slides it's baked into the PNG under the text.

| Layout | A · Deep space | B · Collage | C · Pop editorial (light) |
|---|---|---|---|
| Cover | Background · Title + asteroid + planet + shooting star + grain 100% | Background · Collage + asteroid + planet cutouts + grain 100% (the photo frame stays editable) | Background · Light title + grain Light |
| Agenda | Background · Content + grain 50% (**shared master PNG**) | Background · Collage + grain 60% (**shared master PNG**) | Background · Light content + grain Light (**shared master PNG**) |
| Section | Background · Title + asteroid + grain 100% | Background · Title + asteroid + shooting star + grain 100% | Background · Light title + grain Light |
| Text + image | shared PNG | shared PNG | shared PNG (the image covers the right half) |
| Two columns | shared PNG | shared PNG | shared PNG |
| Bullets | shared PNG | shared PNG + asteroid cutout | shared PNG + left Edge stack |
| Data | shared PNG + Pixel blocks/Stepped bars | shared PNG | shared PNG + Stepped bars |
| Quote | shared PNG + cool glow | shared PNG | shared PNG |
| Team | shared PNG | shared PNG | shared PNG |
| Closing | Background · Title + planet + grain 100% | Background · Title + asteroid + planet + shooting star + grain 100% | Background · Light title + grain Light |

Layers named `(flatten)` on the slides are exactly these extras. Slides master/layout names: `Temporal · A Deep space`,
`A · Title`, `A · Agenda`, `A · Section`, `A · Text + image`, `A · Two columns`, `A · Bullets`, `A · Data`, `A · Quote`, `A · Team`, `A · Closing` (same pattern for B and C).
Page size: default 16:9 (720 × 405 pt), so pt = px × 0.375.

## Contrast audit (WCAG 2.2 AA, `figma-plugins/contrast-check/core.js`, page `10:100`)
**327 scanned: 327 pass, 0 fail, 0 check.**
Caveat: every background master has a solid canvas fill, so the script stacks text on #141414 / #F3F8F8 and never sees the glows and images inside the backgrounds.
I checked the busiest slides by eye (A cover with the warm glow behind the subtitle, B section, C cover over the holographic image): all read clearly.

## Still open
- **Grain tiling:** the `Texture/Grain` Dark tile shows visible seams at 1920 px (horizontal/vertical bands on flat dark areas). It's softened with 50–60% grain on content slides, but the Grain component itself needs a larger or non-repeating tile (page 05 owner).
- **Starfield crop:** `Atmosphere/Starfield` includes a small planet on the left edge, which sits behind the binder rail and the title area on content slides. A clean starfield crop for content backgrounds would help.
- **Light holographic bottom band:** the Holographic light component ends in a pale strip along the bottom edge (it's in the page 05 reference too).
- **Audit blind spot:** see above. A per-pixel check of text over the flattened PNGs is still needed once they're exported.
- **Not exported yet:** the background PNGs haven't been exported or tested in Google Slides yet. When they are, check the logo corner and the text areas of each PNG (the clear-zone audit above works on the live layers).
- **Brand hub copy:** `brand-hub/src/app/templates/page.tsx` still describes C as flat colour blocks. That page isn't mine; update it if C stays light.
- **Decision for the team:** which direction ships (A, B, C, or a mix).
