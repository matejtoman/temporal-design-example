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
- Resize graphic instances with `inst.rescale(f)` (keeps proportions and stroke), not `resize`.
- To put a node behind another inside a frame: `frame.insertChild(frame.children.indexOf(front), back)`.
- Don't call methods that don't exist (`unbindVariable`); to leave a stack gap unbound pass `null` as gap to `k.stack`.

## Design system
- `color/accent/primary` (lime) is for big fills and buttons; small marks on Light grounds use `color/accent/signal`.
- On lime / yellow / pink / lilac / sage fields: text `color/text/on-light`, Logo `On light`, Button Secondary.
- On blue / violet fields and photos: text `color/text/on-dark`, Logo `On dark`.
- Highlight text on lime: `color/accent/blue` passes AA (large). Lime text on a canvas: `color/text/accent`
  (lime on dark, blue on light).
- Collage/Stamp and Collage/Label inks are lime/signal: keep them on the canvas ground. The contrast audit only
  checks TEXT against the layers behind it inside the frame; it does not see vector marks or text on instance
  backgrounds that sit outside the stack it walks, so the screenshot check matters.
- `Collage/Cutout` Float tone and the asteroid image need a dark ground.
- `Grid/Constellation map`, `Galaxy spiral`, `Wormhole tunnel` are dark-first.
- Pattern fills: pick the variant that already covers the frame; never scale a pattern up.
- `Mono/Code` (14) and `Eyebrow/S` (12) are the minimum sizes for web/social; on slides use `Slides/*`.
- Logo is traced from the Deck: fine for drafts, flag "verify logo SVG" for production exports.

## Audit
- `rawPaints` counts unbound SOLID fills/strokes on nodes you drew (instances are skipped). Must be 0.
- `unstyledText` counts text without a text style. Must be 0.
- `check` = text on an image/gradient: verify by eye and add a `color/overlay/scrim` panel if needed.
