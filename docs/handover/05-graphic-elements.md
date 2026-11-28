# 05 · Graphic elements: hand-over (page 10:96)

There are 53 components on page 05, and every one has a description. Use instances of them on other pages instead of redrawing.

## Top-level frames
- `GFX / 00 Header` 12:1820
- `GFX / 01 Patterns` 12:1824 (10 × `Pattern/*`, 240×240 transparent tiles, seamless)
- `GFX / 02 Shapes` 12:2545 (20 × `Shape/*`)
- `GFX / 03 Frames & marks` 12:4744 (5 × `Frame/*`, incl. the `Frame/Label tag` component set 12:4790)
- `GFX / 04 Dividers & icons` 12:4803 (6 × `Divider/*`, 12 × `Icon/*`)
- `GFX / 05 Usage` 12:5731 (dark 12:5738 + light 12:5839 example compositions)

## Component names
- Patterns: Dot matrix, Star field, Crosshair grid, Node grid, Halftone gradient (tiles horizontally only), Scanlines, Pixel stars, Orbit lines, Stipple noise, Diagonal hatch
- Shapes: Planet/Lime|Blue|Pink|Sun, Glow orb, Ringed planet, Wireframe sphere, Orbit/Ellipse, Orbit/Atom, Ring stack, Star/Sparkle|Burst|Twinkle, Pixel/Star|Ring|Blocks, Arc/Quarter|Half, Comet, **Orbit mark** (the signature lime sun + planets)
- Frames: Corner brackets (resizable), Registration mark, HUD (resizable; text props `Top label`, `Readout`), Label tag (set: Style=Outline|Solid|Ghost; text prop `Label`), Data callout (text props `Label`, `Value`)
- Dividers: Line, Dotted, Ruler, Orbit node, Pixel fade, Label (auto-layout; text prop `Label`)
- Icons (24px, 1.5 stroke): Planet, Orbit, Sparkle, Rocket, Satellite, Comet, Moon, Clock, Retry, Workflow, Signal, Infinity

## Gotchas found
- `setBoundVariableForPaint` resets paint opacity. A bound paint with `opacity: 0.08` renders fully opaque. Use node opacity or a different token instead.
- Binding gradient stops to variables drops their alpha. Leave transparent stops unbound; the comet tail and the glow orb do this.
- `figma.createAutoLayout()` frames get a white fill by default. Set `fills = []`.
- `createNodeFromSvg` + placeholder hex colors (e.g. #000001), then rebinding to variables, works well for vector-heavy components.

## Iteration 2 (done)
- **New frame `GFX / 06 Pattern fills`** (16:3307), 5 component sets `Pattern/<Name> Fill` with variant `Size = 1440×810 | 1080×1080 | 1920×1080`. They are tiled from instances of the 240px tile. Sets:
  - Dot matrix 16:3494
  - Star field 16:3857
  - Node grid 16:5466
  - Crosshair grid 16:5651
  - Stipple noise 16:5836
  Transparent; put a `color/bg/*` fill under them.
- **Small accents now use `color/accent/signal`** (lime on dark, blue on light): 55 paints. Only the `Style=Solid` Label tag fill, the planet gradients, the Orbit mark sun gradient and the comet tail keep lime.
- **Tints:**
  - Ghost tag fill → `color/overlay/subtle`, dot → `color/text/secondary` (pink was 2.07:1 on light).
  - Scanlines → `color/overlay/medium`.
  - Diagonal hatch → `color/border/default`.
  - Iteration 1 paint opacities had all been dropped by binding, so these patterns were rendering stronger than intended until now.
- **Stroke weights** are bound to `stroke/*`: 68 nodes, with Wireframe sphere raised from 1.25 to 1.5. Unbound on purpose: the Ringed planet ring (6) and Arc/Quarter (12) are illustration weights with no token.
- **Icons:** width and height are bound to `icon/md`; children scale, so swapping to sm/lg/xl works.
- **Glow orb** description now says to export it as a PNG for Google Slides.
- **Light/Dark check panels** (16:8394, 16:8474) are in `GFX / 04`. Non-text contrast on light:
  - text/primary 14.97, signal 5.84, border/strong 6.0 — pass.
  - pink 2.07 — fails, so keep pink decorative only on light.
  - border/default 1.37 — decorative only.
- **WCAG AA text audit on page 05:** 155 pass / 0 fail / 0 check.

## Iteration 3: atmosphere kit + marks are READY (for the grid session)
Frame `GFX / 07 Atmosphere & marks` 39:2633 (page 05, x=2560).
- `Atmosphere/Starfield` 39:2639: 1440×810, Deck starfield image FILL 90%. Resize the instance to the frame.
- `Atmosphere/Glow warm` 39:2643: gradient ellipse + Glow/Soft blur. `Atmosphere/Glow cool` 39:2648: Deck glow image + soft blur.
- `Atmosphere/Asteroid` 39:2653: blend Lighten. `Atmosphere/Planet` 39:2658: moon with pink rim.
- `Atmosphere/Shooting star` 39:2663. `Atmosphere/Holographic light` 39:2670: 1440×810, Light mode locked, noise.
- `Mark/Orbit arc` 39:2676: 1600×400, 1.2px color/orbit; stretch to frame width.
- `Mark/Crosshair` 39:2681 and `Mark/Marker` 39:2687: both color/text/primary.
- `Mark/Node` set 39:2696: Color = Teal | Yellow | Pink | Orange, 7×7.

## Iteration 3 (done): restyled to the style DNA
- Glows were rebuilt after the first screenshot:
  - `Glow warm` = the Deck cover recipe: gradient #D37FAC → #DF6C3F → #D4A92B plus Glow/Soft blur.
  - `Glow cool` = the Deck glow image plus soft blur.
- New `Pixel blocks/*` clusters (in GFX / 07):
  - Stepped bars 40:2633
  - Edge stack 40:2644 (stretch vertically)
  - Timeline 40:2656
  - Corner light 40:2671 (for light layouts)
- `Frame/Label tag` gained `Style=Blue` 40:7543 (category tags like WEBINAR, white text). Lime Solid = CTA/tag only.
- Restyled in place (142 paint remaps, 35 strokes thinned to hairline/regular/bold):
  - signal → `color/node/teal`; sparkles and pixel stars → `color/node/yellow`.
  - orbit/arc strokes → `color/orbit`; grid lines and border/default → `color/grid/line`.
  - The Orbit mark sun is now warm yellow → orange, with node-colored planets.
  - The comet tail is warm white.
  - Halftone → grid/line; Stipple → overlay/medium.
  - HUD/Callout labels and section eyebrows → text/secondary (grey).
- Usage compositions rebuilt in place, frame IDs unchanged:
  - 12:5738 Dark · Deck cover
  - 12:5839 Light · Deck social
  Both have Texture/Noise on the root and use Logo/Temporal (16:3252, Type=Full, Color=Auto).
- WCAG AA page audit: 185 pass / 0 fail / 3 check. The 3 checks are dark-cover text on the starfield image; I checked them by eye: text sits on near-black, and the warm glow was moved below the subtitle.
- Known limits:
  - The Starfield image contains its own moon (left edge). Crop or shift the instance if you also place Atmosphere/Planet.
  - Mark/Orbit arc uses a hardcoded 1.2px stroke because no token exists.
  - The holographic glow on light is fairly saturated.

## Iteration 4 (2026-11-28): reference elements
New frame `GFX / 09 Reference elements` (`113:5226`), built from the references on page `00 · References`:
- `Frame/Rail` (`113:5230`), text props Rail text and Rail tag.
- `Glyph/Layer stack` (`113:5295`), `Glyph/Crossed orbits` (`113:5305`), `Glyph/Crosshair cluster` (`113:5310`), `Glyph/Starburst` (`113:5328`).
- `Atmosphere/Etched horizon` (`113:5344`) and `Atmosphere/Comet glow` (`113:5348`): images reused from reference frame `102:2548`.
- `Texture/Code` (`113:5352`), text prop Code.
- Schematic kit: `Schematic/Label` (`113:5591`), `Schematic/Sample tag` (`113:5597`), `Schematic/Coordinate` (`113:5605`), `Schematic/Square` set (`113:5614`), plus `Example / Schematic` (`113:5617`).
- `Overlay/People grid` (`113:5650`).
- A note that the dotted logomark (reference `102:4913`) is motion only.

Examples are on page 08 in `Applications / 07 Reference elements in use` (`113:5705`): a 1920×1080 key visual and two speaker thumbnails. Contrast audit: 0 fails; the thumbnail titles sit on a photo plus scrim and were checked by eye.

