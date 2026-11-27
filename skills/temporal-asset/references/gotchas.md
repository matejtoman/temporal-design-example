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
- **Grain on everything**: `Texture/Grain` instance (Mode Dark/Light) as the last child at full frame size.
  Never apply the `Texture/Noise` effect style (deprecated, empty) and never a Figma noise effect.
- Lime (`color/accent/primary`) = CTA buttons, tags and the highlight box only. Not grids, not decoration.
- Highlight word: lime box with `text/on-light`, or mint `color/accent/highlight` (mint on dark, blue on light).
  Mint never on white surfaces.
- Small marks are node colours (`color/node/*`, teal most) or white crosshairs; the orbit is `color/orbit` (pink),
  exactly one per layout.
- The starfield photo carries its own moon (top-right after the 180° rotation). Adding `Atmosphere/Planet` on the
  right edge makes two moons; put the planet on the left/bottom edge or leave it out.
- A warm glow behind body copy looks like a stain and lowers contrast: corner only, ≤ 0.5× the long side.
- The orbit arc easily crosses the eyebrow or logo; set `y` so its lowest visible point clears the copy.
- On lime / yellow / pink fields (rare now): text `color/text/on-light`, Logo `On light`, Button Secondary.
- On blue / violet fields and photos: text `color/text/on-dark`, Logo `On dark`.
- `Collage/Cutout` Float tone and `Atmosphere/Asteroid` need a dark ground.
- The older flat set (pattern fills, `Shape/Planet/*`, `Glow orb`) is off-style for the Deck look; use it only on
  illustrated layouts.
- `Mono/Code` (14) and `Eyebrow/S` (12) are the minimum sizes for web/social; on slides use `Slides/*`.
- Logo is traced from the Deck: fine for drafts, flag "verify logo SVG" for production exports.

## Audit
- `rawPaints` counts unbound SOLID fills/strokes on nodes you drew (instances are skipped). Must be 0.
- `offBrandGradients` counts gradients whose stops are not bound to brand tokens. Must be 0: use `Atmosphere/Glow *` instead.
- `buttons` counts top-level `Button` instances; `maxButtons` comes from the frame size (social posts, headers, signage = 0; web, slides, print and the 1200×627/630 share card = 1).
- `unstyledText` counts text without a text style. Must be 0.
- `grainOnTop` must be true; `noiseStyle` must be empty.
- `check` = text on an image/gradient: verify by eye and add a `color/overlay/scrim` panel if needed.
- The audit can't see images inside instances (starfield, glows, holographic light): it measures against the frame
  fill, so text over a glow can pass the audit and still be hard to read. The screenshot check decides.
