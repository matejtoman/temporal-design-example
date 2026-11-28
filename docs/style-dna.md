# Cosmic Pop style DNA (from the Deck)

The source of truth for the look is the brand direction Deck (Figma page `01 · Brand direction`, frame `5:503`)
and the current Temporal web (page `99 · Archive`). This file lists what makes an asset look like them.
Measured from the Figma layers, not eyeballed.

Reference builds: LinkedIn cover style test on page `10 · Generated` (node `33:2452`); page 05 usage compositions (Dark `12:5738`, Light `12:5839`).

Quick checklist version: [dos-and-donts.md](dos-and-donts.md).

Prefer library instances over raw image hashes: `Atmosphere/*` and `Mark/*` on page 05 (frame `39:2633`), `Grid/Node field` on page 02 (`39:3206`), `Pixel blocks/*` on page 05.

## Base
- **Background is near-black, neutral, not blue**: `#141414` (`night/900`, token `color/bg/canvas`), panels `#1E1E1E`
  (`night/800`). `#1F203F` Deep Space is a palette color, not a background.
- **Grain on the background, clean boxes**: a `Texture/Grain` instance (page 05, set `50:2297`) over the full frame, placed **under the content layer** (above the atmosphere). Cards, panels, inputs and any box that holds text stay clean, with no grain on them. Dark grain is toned down to 50% of its original strength inside the component (dust 17.5%, tile 40%; the instance stays at 100%). It was 70% via the instance until 2026-11-28, when the team asked to tone down the dirty noise. On dark assets the page background directly around a content panel stays clean black. `Mode=Light`: fine monotone noise 0.6, black 6% (was 10%). Don't use the Figma noise effect (`Texture/Noise`, deprecated and empty). (Decided 2026-11-28, Q30.)
- **Atmosphere comes from imagery, not flat shapes**: a real starfield photo over the black, an engraved asteroid
  (blend `Lighten` so its black disappears), a planet/moon, a shooting star.
- **Soft colour glows in corners**: the Deck's glow image (pink → orange → yellow, or teal), large and partly off-canvas,
  or a gradient ellipse with `Glow/Soft blur`.

## Structure
- **Thin grid**: 1px or thinner lines in `color/grid/line` (white 16% on dark), large cells (about 1/4 of the height).
  Usually covers part of the canvas (one side), not everything.
- **Grid nodes**: small squares (7×7 at 1600px wide) on intersections in **teal, yellow, pink, orange**
  (`color/node/*`), teal most often; not every intersection gets one.
- **Orbit lines**: a thin pink arc (`color/orbit`, 1.2px) sweeping across the composition. It's one graphic element among many, not a signature mark: use it when it helps, and at most one per asset.
- **Marks**: white `+` crosshairs at grid corners, a small white square on an orbit.
- **Pixel blocks**: stepped bars mostly in muted tones (`color/block/slate`, `violet`, `rose`) with one or two pops
  (orange, mint, lime, blue).
- **Perspective floor**: converging thin lines for depth (events, webinars).
- **Clear zones**: the logo's clear space (half the mark height on every side) and the area behind the logo hold only the ground (base fill, starfield or holographic light, glow, grain). Start the grid beyond it, trim the lines, or move the orbit. Text boxes stay clear of orbits, crosshairs, pixel blocks, planets, asteroids, shooting stars and imagery; only the hairline grid and its small nodes may run behind text. (Rules, 2026-11-28.)
- **No golden ratio**: no golden-rectangle, golden-spiral, golden-angle or Fibonacci constructions, no spiral grids and no isometric blocks (retired 2026-11-28).

## Type
- Headlines: big and **Light** (Inter Light now, Aeonik Light final), slight negative tracking, near-white `#F7FAFA` (`color/text/primary`).
- **One highlighted word**: mint `#59FDA0` text (`color/accent/highlight`) or a lime box behind the word with ink text.
- Labels: small uppercase mono (Space Mono), letter-spaced, grey `#BCBCBC` or on a lime/blue tag.
- Supporting copy: grey `#BCBCBC`, regular, short.

## Colour use
- Lime `#CFFF0D` = CTA buttons, tags and the highlight box. Not for grids or small decoration.
- Blue `#444CE7` = category tags (Webinar). Mint = highlighted word.
- The four node colours are small and scattered; never big fills.

## Light version
- Not flat white: `#F3F8F8` base + the holographic image at 40% + a glow, grid lines in white, ink text `#171616`,
  pixel blocks along the edges (lime, pink, violet, yellow, orange).

## Image hashes (Figma, reuse by `imageHash`)
| Image | Hash | Use |
|---|---|---|
| **Starfield** | `216dd6c791c75918ae39812e99b2d71160ead958` | Dark backgrounds, Normal at ~90% over `#141414`. Easiest: `Atmosphere/Starfield` (page 05, `39:2639`) |
| Starfield (Deck's screen layer) | `4050d53cce354489a6665ca64d3e252bbf34a0ec` | Only as a paint with blend Screen exactly as Deck node `5:38240`; rendered white when moved into a component, so prefer the one above |
| Starfield 2 | `541884b2c9162af8dc2913ab7f2c4c12cfbb7e95` | Texture over light (Exclusion, ~13%) |
| Glow (pink/orange/teal) | `c21728b220006717f58e473d90d7e8c979e89f8d` | Corner glows, in an ellipse, 45–90% |
| Asteroid (engraving) | `759980bf3c4a1406339d53b10699f1e65c610b3a` | Hero object, blend `Lighten` |
| Holographic | `0a6928e52a048315c0820e4a138210bebb890d7c` | Light backgrounds at 40% over `#F3F8F8` |
| Dust/grain overlay | `fa0e2a9709f5b25bf18db9548ba0af63928c0bab` | Dark grain: Screen 17.5%, was 35% (inside `Texture/Grain` Dark) |
| Grain tile | `2f1cb95b62cdc74d5b6009cc7845c9c6405144d5` | Dark grain on colour: Tile 0.5, Soft light 40%, was 80% (inside `Texture/Grain` Dark) |
| Speaker photo (sample) | `fc0123d6a4ed365cae490e4ca125f96d96d540d3` | Placeholder headshot only |

## Don't
- Blue-black backgrounds, flat vector-only scenes, lime everywhere, thick or bright grid lines, every intersection filled,
  missing grain, grain over text boxes, heavy dirty grain, centred stock layouts with no grid/orbit/imagery, golden spirals or Fibonacci grids, isometric cubes, and any graphic element behind the logo or its clear space.
