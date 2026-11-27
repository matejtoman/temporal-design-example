# 04 · Foundations: handover (page 10:95)

Current state after iteration 3 (night scale, Deck restyle), 2026-11-27, against main `5ba0fac`.
Iteration 1–2 history is at the bottom.

## Frames
x=0 column, 1440 wide, Dark mode, 160 gap, top to bottom:

| Frame | Node | Screenshot |
|---|---|---|
| Foundations / 00 Overview | `74:769` | ![](04-foundations/00-overview.png) |
| Foundations / 01 Color | `74:834` | [01-color.png](04-foundations/01-color.png) |
| Foundations / 02 Color usage | `74:2820` | [02-color-usage.png](04-foundations/02-color-usage.png) |
| Foundations / 03 Typography | `16:13959` | [03-typography.png](04-foundations/03-typography.png) |
| Foundations / 04 Grid & layout | `12:8445` | [04-grid-layout.png](04-foundations/04-grid-layout.png) |
| Foundations / 05 Spacing, radius, stroke & icon | `16:14526` | [05-spacing-radius-stroke-icon.png](04-foundations/05-spacing-radius-stroke-icon.png) |
| Foundations / 06 Imagery & texture | `74:6346` | [06-imagery-texture.jpg](04-foundations/06-imagery-texture.jpg) |
| Foundations / 07 Accessibility | `16:15959` | [07-accessibility.png](04-foundations/07-accessibility.png) |
| Foundations / 08 Rules index | `75:2391` | [08-rules-index.png](04-foundations/08-rules-index.png) |
| Foundations / 99 Components (source), x=1640 | `12:2027` | |

## What changed in this round
- **Deck look for the page itself.** Sections sit on `color/bg/canvas` (night/900). The new `Doc/Header grid` (`73:3307`) is placed top-right in every section header: a 1 px `color/grid/line` grid, a few `color/node/*` squares, one `color/orbit` arc with a marker, and crosshairs. Block rules use `color/grid/line`. Headings use Inter Light and labels use Space Mono. There is no heavy atmosphere: imagery only appears in the 06 examples.
- **01 Color** is rebuilt from the live variables.
  - All 40 primitives appear as swatches bound to their variables: brand (12), night & neutral (10), node & block (7), alpha (11). Hex values are read live. Each swatch lists the semantic tokens that use it.
  - The Dark/Light panels list all 36 semantic tokens with their aliases.
- **02 Color usage** is rebuilt on the night base.
  - New "Accent roles" block (lime CTA, mint highlight word, signal marks, node squares, orbit, blocks) with a Dark and a Light demo.
  - 8 combos using `text/on-dark` / `text/on-light`.
  - Contrast matrix: 10 backgrounds × 12 foregrounds (adds night tones, Mint and node Teal).
  - Don'ts follow style-dna: blue-black + bright grid, lime everywhere, lime on white, dark text on blue.
- **03 Typography:** adds a "One highlighted word" rule. The "never forgets" samples now use `color/accent/highlight`.
- **04 Grid & layout:** new "Deck grid layer" block. It has a demo built from `Mark/Node`, `Mark/Orbit arc`, `Mark/Marker` and `Mark/Crosshair` (page 05), plus rules for lines, cells, nodes, orbit, crosshairs and expressive grids.
- **06 Imagery & texture** (was "Imagery & illustration") is rebuilt.
  - New "01 · Grain · Texture/Grain" block: Dark and Light examples with `Texture/Grain` (`50:2297`) as the top layer. It states that Texture/Noise and the Figma noise effect are deprecated.
  - New "02 · Atmosphere & structure" block built from `Atmosphere/*` and `Mark/*`.
  - Every example's grain is now `Texture/Grain`.
  - The black point is lifted to night, and the recipes are updated.
- **07 Accessibility:** the approved, large-only and forbidden pair lists are recomputed for the night base. The scrim text now says "72% night", and the alt-text card mentions grain.
- **08 Rules index** is rebuilt: 39 rules (20 Defined, 12 Draft, 7 Missing). It has a new "Look & texture" group and a draft for the signal-vs-lime conflict.
- `Treatment/Grain overlay` (`12:2129`) is renamed "(deprecated)" and its description points to `Texture/Grain`. Nothing on page 04 uses it any more.

## Contrast audit
`figma-plugins/contrast-check/core.js`, `auditContrast(page, {level:'AA'})`: **1512 pass · 0 fail · 0 check** (1534 text layers).
- The failing samples are deliberate (don't examples, "—" cells in the matrix). They are flattened to vectors named `Sample (vector, intentional fail: …)`.
- Limit of the audit: text placed over imagery inside component instances (Atmosphere/Starfield, Holographic light) is measured against the example frame's night fill, because instance fills read as empty. I checked those six examples by eye in the screenshots and all are readable.

## Possible mistakes in the variables and styles (not changed, for the main session)
1. **`color/accent/signal` = lime on dark** conflicts with style-dna ("Lime … not for grids or small decoration"). The page documents signal as "functional small marks" and node colors as decoration. Decide whether signal should map to mint (`brand/signal-mint`, despite its name) or stay lime.
2. **Duplicate primitives:**
   - `brand/orbit-pink` = `brand/supernova-pink` (#F291C7).
   - `alpha/white-grid` (#FFFFFF 16%) ≈ `alpha/white-16` (#F7FAFA 16%).
   - `night/ink` #171616 ≈ `night/900` #141414.
3. **`color/on-accent` and `color/text/on-light`** both resolve to #171616 in both modes. One of them is redundant.
4. **Light mode:** `color/bg/deep` and `color/bg/surface` are both neutral/100 (#F3F8F8), so Light panels have no separation from deep areas.
5. **`color/node/*` don't flip in Light.** Teal on white is 2.1:1, which is fine for decoration but invisible as a marker. Consider darker light-mode values if nodes ever carry meaning.
6. **style-dna says headlines are #F5F5F5,** but `color/text/primary` is #F7FAFA. Small difference; align the doc or the token.

## Open
- Drafts that need a team decision: everything listed in 08 Rules index, including the signal-vs-lime question above.
- Missing rules: logo usage, tone of voice, motion system, print specs, photo licensing, Replay co-branding, per-platform social safe zones.
- 05 Spacing still uses `color/accent/pink` / `blue` for the Layout/* grid overlays (documentation only).
- One hardcoded color: the lime glow in the collage don't example (06 › 05).

## Components on page 04 (source frame `12:2027`)
- `Layout/Web 1440` `12:2054`, `Layout/Slides 1920` `12:2070`, `Layout/Social 1080` `12:2086`,
  `Layout/Social story 1080x1920` `12:2096`, `Layout/LinkedIn 1200x627` `12:2108`
- `Treatment/Duotone` `12:2125`, `Treatment/Grain overlay (deprecated)` `12:2129`
- `Doc/Header grid` `73:3307` (new), `Doc/Rule tag` set `12:2044`, `Doc/Color swatch` `12:2032`, `Doc/Combo card` `12:2045`

## Gotchas
- Variable renames (space/* → night/*) kept their IDs, so bindings survived. Only the label text went stale.
- `setBoundVariableForPaint` drops paint opacity. Use alpha tokens instead.
- Pass the resolved hex as the paint's fallback color, or nested modes and instances render black.
- `figma.createFrame()` gets a white fill by default. Set a real fill under alpha scrims, or the audit composites over white.

## History
- Iteration 1: first pass of color, usage, type, grid, spacing, imagery.
- Iteration 2: alpha/overlay tokens, accent/signal, on-dark/on-light, the 28 text styles, stroke and icon scales, 07 Accessibility, 08 Rules index.
