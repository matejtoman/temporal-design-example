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
