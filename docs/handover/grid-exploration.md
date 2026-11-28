# 02 · Grid exploration: hand-over (page 10:93), iteration 3 (Deck style)

> **Update 2026-11-28:** `Grid/Golden spiral` (12:4655), `Grid/Fibonacci modular` (12:4663), `Grid/Isometric depth` (12:4720) and `Grid/Galaxy spiral` (12:4737) were retired by team annotations (no golden ratio, golden spiral, Fibonacci or isometric blocks). Their components, tiles and demo frames (`Grid / 01`, `02`, `08`, `10`) are gone; seven grids remain. See [dos-and-donts.md](../dos-and-donts.md) › Deprecated and [figma-changelog.md](../figma-changelog.md). The text below describes the original build.

## Components (edited in place, same IDs and names)
- Grid/Golden spiral 12:4655 · Grid/Fibonacci modular 12:4663 · Grid/Horizon plane 12:4672 · Grid/Gravity well 12:4681 ·
  Grid/Polar orbit 12:4691 · Grid/Constellation map 12:4701 · Grid/Time rings 12:4711 · Grid/Isometric depth 12:4720 ·
  Grid/Wormhole tunnel 12:4728 · Grid/Galaxy spiral 12:4737
- New: **Grid/Node field 39:3206**, the Deck cover grid. It covers the right 60% (135px cells at 1440), with scattered multicolor nodes, white crosshairs and one white marker. Use it as the default.
- Layers in every grid, with their tokens:
  - `Lines / grid` → `color/grid/line` + `stroke/hairline`
  - `Lines / orbit` → `color/orbit` + `stroke/regular`
  - `Nodes / teal|yellow|pink|orange` → `color/node/*` (6–7px squares, teal at about 50%)
  - `Marks / crosshair` and `Marks / square` → `color/text/primary`
  - `Dots / stars` → `color/text/primary`
  - No lime anywhere in the grids.
- All layers use SCALE constraints, so instances resize cleanly.

## Demos (rows Grid / 01–10)
- **Dark recipe:** `color/bg/canvas`, then the starfield, a glow, the grid, an optional orbit ellipse (only on Constellation and Tunnel, which have no arc of their own), and the asteroid (Lighten) on alternate background demos. `Texture/Noise` sits on the root.
- **Light recipe:** `color/bg/deep`, the holographic image (`0a6928e5…`) at 40%, a glow at 70%, and pixel blocks along the edges.
- Headlines are Inter Light with one word in `color/accent/highlight`. Eyebrows use the Muted variant, layout tags are Tag Blue, CTAs are lime Buttons, and the logo is Logo/Temporal.
- WCAG AA audit: 221 pass, 0 fail, 89 check. Every check is text over the starfield or holographic image; I checked those by eye.

## Important findings for the main session
1. **style-dna.md has the starfield recipe wrong.** The Deck cover (layer `image 82`, 5:38240) shows fill **`4050d53cce354489a6665ca64d3e252bbf34a0ec`** with paint blend **SCREEN** and filters `{exposure: 0.08, shadows: 1}`. The `216dd6…` fill is there too, but hidden. Used as documented (`216dd6…`, NORMAL, 55–90%), the base turns mid-grey. My demos copy the Deck's fill stack exactly.
2. **`Texture/Noise` lifts the blacks.** It is MULTITONE, black at 25% alpha, 0.32 opacity, so over the wrong starfield the whole canvas renders grey. With the correct starfield it is acceptable. Consider MONOTONE or a lower opacity.
3. Holographic and glow images are used through hashes until the page 05 atmosphere kit exists (`Atmosphere/Starfield`, `Glow`, `Asteroid`, …). Every one of those layers is named `Atmos / …`, so they're easy to swap.
