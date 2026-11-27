# 02 · Grid exploration: hand-over (page 10:93)

## Built
- `Grid / 00 Header` (12:4648), `Grid / 00 Overview` (12:11781), `Grid / 00 Components` (12:4652, the 10 masters at 1440×810)
- 10 components, transparent background, vectors bound to Color variables (the layers are Lines/structure → border/strong at 60%, Lines/faint → border/default, Lines/accent → text/accent, Dots/stars → text/primary):
  Grid/Golden spiral 12:4655 · Grid/Fibonacci modular 12:4663 · Grid/Horizon plane 12:4672 · Grid/Gravity well 12:4681 ·
  Grid/Polar orbit 12:4691 · Grid/Constellation map 12:4701 · Grid/Time rings 12:4711 · Grid/Isometric depth 12:4720 ·
  Grid/Wormhole tunnel 12:4728 · Grid/Galaxy spiral 12:4737
- Rows `Grid / 01 …` to `Grid / 10 …`: each has a usage note (when / formats / dark-light) plus 3 demos: background 1440×810, layout structure 1440×810, cropped accent 1080×1080 (5 of them in Light mode).

## For other sessions
- The accent lines use `color/text/accent`, so a grid instance turns lime on dark and Neptune blue on light with no overrides.
- Instances resize cleanly: all vectors use SCALE constraints, and the stroke weight stays fixed.
- To crop a grid as a shape, put the instance in a clipping frame (a circle, an arch with top radii, or a band). See "Grid crop / …" in each row.
- Constellation map, Galaxy spiral and Wormhole tunnel are dark-only (the star dots wash out in light).

## Weak spots
- The pill, chip and card in the demos are local frames, not components. Swap them for the Components page versions when those exist.
- No `Grid/…` variants yet (dark/light tone, density, accent color). The geometry is fixed per component.
- Demo images: the moon cutout (783c6e83) and the paper texture (87a8321d) come from the Deck. No AI images were used.
