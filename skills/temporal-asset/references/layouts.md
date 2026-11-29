# Layouts: the Deck default and the lead devices

Read `docs/style-dna.md` first. Match the LinkedIn cover style test (node `33:2452` on `10 · Generated`) and the
page 08 assets (`catalog/recipes.json › example`), not flat UI. `M` = the format margin (`formats.json › margin`).

## Default Deck build (every variant starts here)
Layer order, bottom → top, with the kit helpers:

| # | Layer | Dark | Light |
|---|---|---|---|
| 0 | Frame fill | `color/bg/canvas` (night #141414) via `k.variant(..., 'Dark')` | `color/bg/deep` via `k.variant(..., 'Light')` |
| 1 | Atmosphere | `k.atmosphere(v)` → `Atmosphere/Starfield`, rotated 180° | `k.atmosphere(v)` → `Atmosphere/Holographic light` |
| 2 | One corner glow | `k.glow(v, 'cool')` top-right and/or `k.glow(v, 'warm')` bottom-left corner | `k.glow(v, 'cool', { x: W − 380, y: −360 })` |
| 3 | Structure | `k.nodeField(v)` (right 60%) **or** `k.floor(v, top)` (perspective) | `k.nodeField(v)` |
| 4 | One orbit | `k.orbit(v, { y })`; keep it off the eyebrow and headline | optional |
| 5 | Imagery (sparingly) | `Atmosphere/Asteroid` cropped off the top-right, or `Shooting star` | none, or a `Collage/Treatment` tile for a people photo |
| 6 | Grain | `k.grain(v)` (Mode=Dark, instance at 100%: the component is already toned down), full frame, **under the content** | `k.grain(v)` (Mode=Light) |
| 7 | Copy | Logo `Auto` (M, 56) · Tag Blue or mono eyebrow `text/secondary` · `k.headline` (Inter Light, one highlight) · `Body/L` in `text/secondary` · Button Primary L, icon off, arrow in label | same; ink text comes from Light mode |
| 8 | Pixel blocks | one `Pixel blocks/*` at an edge (Stepped bars, Timeline, Edge stack) | `Pixel blocks/Corner light` bottom-right |

Rules:
- Grain stays under the content: cards, panels, inputs and any box with text stay clean; only the background carries grain. On a dark asset whose content is one panel (CTA block style), keep the page around the panel clean black.
- One highlight per asset: lime box `[word]` (best on 2nd line or end of line) or mint `*word*` (best when the word starts the line). Keep trailing punctuation inside the box.
- Headline sizes: `Headline/H1` (72) for 1200×627 and smaller; `Display/L` (96) for 1080-wide social and 1600 headers; `Display/XL`/`XXL` for backdrops and stories.
- Lime only for the CTA, tags and the highlight box. Never on grids or decoration.
- Grey (`text/secondary`) for body and labels; never put body copy on top of a glow.
- Don't add a planet: `Atmosphere/Planet` is retired, and the starfield photo already shows its own moon at the top-right edge.

## Lead devices (variants A/B/C pick different ones)

### Grid-led (SO-01, SO-04, cover test A)
Default build with `k.nodeField(v)`; warm glow bottom-left corner; orbit high (`y ≈ −0.05H`) sweeping above the copy;
`Shooting star` in the empty sky right of the headline; `Pixel blocks/Edge stack` on the right edge.
Headline `Display/L` with a mint first word: `['*Durable*', 'Execution 101']`. Mono eyebrow above it.

### Perspective-led (SO-06, BL-02, cover test B)
`k.floor(v, top)` with `top ≈ 0.68H` (horizon sits under the copy), orbit just above the horizon (`y ≈ top − 30`),
`Atmosphere/Asteroid` ×1.3 cropped off the top-right, cool glow top-right. Copy in the sky: Tag Blue (category · date) →
`k.headline('Headline/H1', ['Durable Execution', '[101]'])` → `Body/L` grey. CTA and `Pixel blocks/Timeline` stand on the floor.

### Holographic / Light (EV-07, SO-05, BL-03, cover test C)
Light variant, default build, `k.nodeField(v)`, cool glow top-right, ink headline with a lime box
(`['Durable', 'Execution [101]']`), grey mono meta line, `Pixel blocks/Corner light` bottom-right.
A right-hand panel works for lists: `k.stack` on `color/bg/surface`, `color/border/default` hairline, `spacing/xl`
padding, rows of `Mark/Node` (Teal, Yellow, Pink, Orange) + `Body/M`. Max 4 rows. Mint never on light.

### Type-led (SO-03, EM-02)
Default Dark build, no imagery beyond the starfield. Big stacked words (`Display/XL`/`XXL`), the punchline word in a
lime box, warm glow bottom-left, orbit, `Pixel blocks/Stepped bars` at the bottom edge.

### Stat-led (SO-04, EV-05)
Default Dark build with a spatial grid (Time rings or Polar orbit, Nodes off). Hero number `Display/XXL` or `Display/Mega` in `color/accent/highlight` (mint),
label `Body/L` grey, `Divider/Line` and 3 supporting stats (`Headline/H3` + `Eyebrow/S`), cool glow, orbit, Edge stack.
Stats are placeholders unless the request gives sourced numbers.

### Collage-led (SO-02, EV-06)
Default Dark build, structure in the lower half (`k.nodeField(v, { y: H/2 })`). Hero `Atmosphere/Asteroid` large
(up to 0.8W) or a muted `Collage/Block` alone (or with an image tile) offset by one module, no hero object at all if the block carries the layout, both glows, orbit. No cutouts and no real space photos. Copy block bottom-left; last word in mint.
Max 1 sticker (`Collage/Label`), on the night canvas, not on a coloured block. No tape.

### Quote-led (SO-05)
Light variant, `Quote` style text split into lines with one boxed word, name/role in mono, avatar photo square,
`Pixel blocks/Corner light`. Real, approved quotes only.

### Photo-led (EV-04)
Default Dark build, square headshot (image rectangle with a 1px `color/grid/line` stroke; copy an `imageHash` from
page 08's speaker cards), Tag Blue SPEAKER, `Display/L` name, talk title with one boxed word.
Real headshots are placed by a designer: say so in the report.

### Engineering / code-led (BL-01)
Default Dark build, `k.nodeField(v, { scale: 1.11 })`, cool glow, Shooting star, orbit, title `Headline/H1` with a
mint phrase, byline `Eyebrow/L`, Tag Blue "Engineering", token-built code window (quickref) right, `Pixel blocks/Stepped bars`.
`Mono/Code` (14) is small on 1600-wide headers; the title carries the message.

## Format notes
- LinkedIn 1200×627: logo at (64, 56); copy column x 64–620; button at y ≈ 510.
- Blog header 1600×900: keep title, tag and byline inside the centered 1200×627 crop (x 200–1400, y 136–763).
- Stories 1080×1920: nothing important in the top 220 / bottom 260 px.
- Email header 1200×400: text ≥ 24 px (it renders at 50%); `k.nodeField(v, { scale: 0.5 })` on the right.
- LinkedIn cover 1584×396: keep the profile-photo zone clear (circle 300 px at x 56, y 250).
- Slides 1920×1080: `Slides/*` text styles only.
