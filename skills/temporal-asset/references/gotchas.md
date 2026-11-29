# Gotchas (found while testing the skill)

## Plugin API
- **A failed `use_figma` call rolls back entirely.** Fix the error and re-run the whole build; nothing to clean up.
- Every call starts on the first page: call `k.generatedPage()` (or `setCurrentPageAsync`) once per call.
- Bound paints need a real fallback color or nested Light/Dark frames render black. `k.fill` resolves the
  variable for the node and uses that as fallback, so always append the node to its parent **before** filling it.
- `setBoundVariableForPaint` drops paint opacity. For tints use the `color/overlay/*` tokens, never opacity on a bound paint.
- Text inside auto-layout: `k.text(..., { width })` keeps a FIXED width. Setting `layoutSizingHorizontal = 'FILL'`
  stretches it to the stack width and ignores your measure (body copy then runs too wide).
- Instance text: use `k.inst(..., { text: { 'Label#12:0': … } })` (full property keys from the quickref).
  Nested instances keep their own defaults (Stat block's Eyebrow says "Reliability", Card has a Button):
  `k.nested(inst, 'Eyebrow', { Label: '…' })`. Screenshot to catch leftovers.
- Resize graphic instances with `inst.rescale(f)` (keeps proportions and stroke), not `resize`. Exceptions that are
  meant to stretch: `Atmosphere/Starfield`, `Mark/Orbit arc`, `Texture/Grain`, `Pixel blocks/Edge stack`.
- To put a node behind another inside a frame: `frame.insertChild(frame.children.indexOf(front), back)`.
- Don't call methods that don't exist (`unbindVariable`); to leave a stack gap unbound pass `null` as gap to `k.stack`.

## Design system (Deck look)
- Background is night `color/bg/canvas` (#141414), not Deep Space blue. Light = `color/bg/deep` + Holographic light.
- **Grain on the background, never on content** (Q30, 2026-11-28): one `Texture/Grain` instance (Mode Dark/Light) at full frame size, placed right above
  the background layers and below the first content layer (`k.grain` does this). Cards, panels, inputs and any box with text stay clean.
  Dark grain is toned down inside the component (50% of the old values since 2026-11-28; Light noise 6%), so keep the instance at 100% opacity (`k.grain` does). On a dark asset whose content is one panel
  (like `Block/CTA`), the page around the panel stays clean black. Layers count as background when their name starts with
  `Atmosphere/`, `Grid/`, `Mark/Orbit arc`, `Background` (and the hand-built names of the cover test); name new background layers that way.
  Never apply the `Texture/Noise` effect style (deprecated, empty) and never a Figma noise effect.
- Lime (`color/accent/primary`) = CTA buttons, tags and the highlight box only. Not grids, not decoration.
- Highlight word: lime box with `text/on-light`, or mint `color/accent/highlight` (mint on dark, blue on light).
  Mint never on white surfaces.
- Small marks are node colours (`color/node/*`, teal most) or white crosshairs; the orbit is `color/orbit` (pink by default; lilac, sage, blue, violet or subtle white `color/border/strong` are allowed),
  exactly one per layout, one highlight colour per asset.
- Don't add a planet: `Atmosphere/Planet` is retired (2026-11-29). The starfield photo already carries its own moon (top-right after the 180° rotation).
- Full-canvas grids: put the instance inside a clipping frame named `Grid · clear of logo` that starts below (or ends above) the logo's clear space, so no grid line runs behind the logo. Set `Nodes` off on grids behind text.
- The logo is only solid white or black (Color On dark / On light / Auto). The lint reports any other colour as `logoColor`.
- Orbits and arcs inside a grid are large and run off the canvas edge; if one would cross text, hide the instance's `Lines / orbit` layer.
- A warm glow behind body copy looks like a stain and lowers contrast: corner only, ≤ 0.5× the long side.
- The orbit arc easily crosses the eyebrow or logo; set `y` so its lowest visible point clears the copy.
- On lime / yellow / pink fields (rare now): text `color/text/on-light`, Logo `On light`, Button Secondary.
- On blue / violet fields and photos: text `color/text/on-dark`, Logo `On dark`.
- `Atmosphere/Asteroid` needs a dark ground. `Collage/Cutout` and `Collage/Paper note` are retired (2026-11-28); never use them.
- The older flat set (pattern fills, `Shape/Planet/*`, `Glow orb`) is off-style for the Deck look; use it only on
  illustrated layouts.
- `Mono/Code` (14) and `Eyebrow/S` (12) are the minimum sizes for web/social; on slides use `Slides/*`.
- Logo is traced from the Deck: fine for drafts, flag "verify logo SVG" for production exports.

## Audit
- `rawPaints` counts unbound SOLID fills/strokes on nodes you drew (instances are skipped). Must be 0.
- `offBrandGradients` counts gradients whose stops are not bound to brand tokens. Must be 0: use `Atmosphere/Glow *` instead.
- `buttons` counts top-level `Button` instances; `maxButtons` comes from the frame size (social posts, headers, signage = 0; web, slides, print and the 1200×627/630 share card = 1).
- `unstyledText` counts text without a text style. Must be 0.
- `grain.ok` must be true: `present` (one top-level grain), `fullFrame`, empty `contentUnderGrain` (content layers painted below the grain, i.e. grain on top of them), empty `grainInBox` (grain inside a card or panel; grain nested in an `Atmosphere/*` instance is fine) and `darkTooStrong` false (grain layers above the toned-down values, or the instance above 100%). `noiseStyle` must be empty.
- `deprecated` lists retired grids or golden-ratio / spiral / Fibonacci / isometric names (2026-11-28). Must be empty.
- `logoZone` lists anything but the ground inside the logo's clear space (half the mark height on every side), including grid lines, nodes and orbit arcs (checked on their real geometry). Must be empty: shift the grid or orbit, trim the lines.
- `textOverlap` lists anything but the ground and the hairline grid (with its small nodes) behind or across a text box. A panel, tag or button that fully holds the text is fine. Must be empty. Scrim panels (name contains `Scrim`) are allowed.
- `check` = text on an image/gradient: verify by eye and add a `color/overlay/scrim` panel if needed.
- The audit can't see images inside instances (starfield, glows, holographic light): it measures against the frame
  fill, so text over a glow can pass the audit and still be hard to read. The screenshot check decides.
