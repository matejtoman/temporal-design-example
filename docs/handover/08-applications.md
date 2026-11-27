# 08 · Applications: hand-over note (iteration 3: Deck look)

Page `10:99`, file `GnCOLptVmEvva3lS6BU3rT`.

| Board | Node |
|---|---|
| 00 Header | 12:2383 |
| 01 Events | 12:3018 |
| 02 Social | 12:7501 |
| 03 One-pagers | 12:9296 |
| 04 Blog + email | 12:11415 |
| 99 Local kit | 12:2387 |

All 20 asset frames kept their IDs. Their contents were rebuilt from the shared library after `temporal-design/docs/style-dna.md`. Each asset's `Card/Recipe` was rewritten: Lead, Grid, Elements, Color, Type and Notes name the exact components and styles.

## Recipe every asset follows
1. **Base.**
   - Dark: frame fill `color/bg/canvas` (night). Add `Atmosphere/Starfield` sized W × max(1.35H, 0.5625W) and rotated 180° (x=W, y=H), so the photo's red planet sits top-right instead of under text.
   - Light: explicit Light mode, fill `bg/deep`, plus `Atmosphere/Holographic light` full-bleed.
2. **One corner glow.** `Atmosphere/Glow cool` (top-right) and/or `Glow warm` (bottom-left), large and partly off-canvas.
3. **Structure.**
   - `Grid/Node field` (page 02), scaled uniformly and right-aligned, covering the right 60%.
   - Or `Grid/Horizon plane` in a clip frame (floor crop: instance height = W·810/1440, y = −0.452·H).
4. **One orbit.** `Mark/Orbit arc` across the full width.
5. **Imagery.** `Atmosphere/Asteroid`, `Planet` (cropped at an edge) and `Shooting star`, used sparingly. Collage uses `Collage/Cutout` (Float on dark; Torn paper or Stepped otherwise).
6. **Type.**
   - Inter Light headline built as auto-layout lines. One word is highlighted: either mint text (`color/accent/highlight`, via setRangeFills) or a lime box (`accent/primary` fill, `text/on-light` text, padding 0.1em).
   - Mono uppercase labels in `text/secondary`.
7. **UI pieces.** Lime `Button` (Primary L, icon off), `Tag` Blue/Lime, `Logo/Temporal` (Full, Auto).
8. **Pixel blocks.** One `Pixel blocks/*` instance: Stepped bars, Edge stack, Timeline, or Corner light (light assets).
9. **Grain.** `Texture/Grain` (Dark or Light variant) as the top layer, full size.

## One-pagers (Deck collateral 5:46577)
- Light page (`bg/surface`) with a holographic cover band, a blue mono eyebrow, a Light H3, 2 body columns and ink icon squares.
- Stats sit on a dark band in mint Mono/Display. Mint is never used on white, because it fails contrast.
- The case study has a dark stat panel, a violet bar chart on `border/default` tracks, a warm glow along the top edge and a violet quote rule.

## Local leftovers
- `Element/Code window` (12:2514), restyled: `bg/surface` fill, `grid/line` border, node-colour dots.
- `Card/Recipe` (12:2521).

Deleted in this iteration: `Texture/Starfield`, `Texture/Holo light` and `Card/Speaker`. The speaker headshots are now plain image rectangles; this is a candidate for a shared `Card/Speaker` on page 06.

## WCAG (core.js, AA)
535 pass, 0 fail, 0 check.
- The audit can't see image layers inside instances, so I also checked text over the glows and photos visually.
- Grey labels over the warm glow were moved or switched to `text/primary` where they got close.

## Gotchas
- **Paint fallback colors:** create bound paints with `color` set to `variable.resolveForConsumer(node).value`, or screenshots render the fallback.
- **Highlight-box punctuation:** keep trailing punctuation inside the box (`[next?]`, `[remembers,]`); otherwise the line's itemSpacing leaves a gap.
- **Torn paper image:** use the page-03 image "Moon surface + lander" (`2cfb3752…`). The Deck moon strip is mostly transparent and reads as blank paper.
