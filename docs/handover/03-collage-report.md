# 03 · Collage explorations: report (page 10:94)

## Built
Top-level frames (x=0 column, top to bottom):
- `Collage / 00 Header` 12:1678
- `Collage / 01 Replay analysis` 12:1682: three columns (Replay traits / what we take / what we change) + 8-rule collage recipe
- `Collage / 02 Source imagery` 12:1785: 4 deck images + 6 AI vintage space photos (raw sources; image hashes live here)
- `Collage / 03 Kit` 12:5428: all components
- `Collage / 04 Compositions header` 12:9062
- Compositions:
  - C01 Event key visual 1920×1080, accent Blue (12:9066)
  - C02 Social post 1080×1350, **Light mode**, accent Pink (12:9727)
  - C03 Web hero 1440×810, accent Lime (12:9794)
  - C04 Blog header 1600×900, accent Orange (12:11025)
  - C05 Event poster 1200×1800, accent Lilac (12:11099)

Components (all have descriptions):
- `Collage/Cutout` 12:5484: Shape (Porthole, Arch, Torn paper, Stepped, Star, Float) × Tone (Mono, Duotone, Halftone) = 18 variants. Photo lives on the layer "Image".
- `Collage/Treatment` 12:5506: Mono, Duotone Lime/Blue/Pink/Orange/Lilac/Yellow, Halftone, Grain
- `Collage/Label` 12:7148 (Lime, Pink, Lilac, Yellow, White, Outline; text prop)
- `Collage/Tape` 12:7161 (Sage, Yellow, Lilac, Lime; text prop)
- `Collage/Ticket` 12:7163, `Collage/Stamp` 12:7181, `Collage/Paper note` 12:7187 (text props)
- `Collage/Block` 12:7203 (8 accent colours), `Collage/Pixel steps` 12:7252 (4 colours)
- `Collage/Orbit` 12:7253, `Collage/Node grid` 12:7257
- `Collage/Temporal logo (ref)` 12:9058: logo copied from deck slide 33, temporary

## Treatment recipe (fill stacks, for agents)
- Mono: IMAGE filters {saturation:-1, contrast:0.3}
- Duotone: [SOLID bound to color/accent/*, IMAGE same filters with blendMode MULTIPLY]
- Halftone: IMAGE {saturation:-1, contrast:0.5, exposure:0.25} + IMAGE TILE dot hash b6c5205de921f6fe48cdddf2384de9746a187f39 (scalingFactor 0.4, MULTIPLY, opacity 0.9)
- Float: photo on pure black + node blendMode LIGHTEN + exposure -0.15 / contrast 0.55. Works on dark grounds only.

## Weak / missing
- Halftone is a uniform dot screen over the photo, not a true luminance halftone. PATTERN paints can't be set via the plugin API, so the dot tile is an embedded 24px PNG.
- Grain: the NOISE effect failed validation, so it falls back to the deck noise image as an OVERLAY tile. It is subtle.
- In Light mode the Torn paper edge (color/bg/inverse) turns dark navy rather than white paper.
- The Float tone uses LIGHTEN, so it is unusable on light grounds; light layouts need Stepped, Star or Arch instead.
- The logo is a copied group, not the official logo component.
- Buttons and nav in C03 are simple drawn shapes, not the Components page's Button.
- No masks: cutouts are shape fills, so you can't do true free-form silhouettes (e.g. the astronaut cut on its outline). That would need background removal on the images.

## Missing tokens
- None blocking. Hardcoded: halftone dot colour (#15162E inside the PNG); the image filter values listed above.

## Open questions
- Should collage be allowed in Light mode at all, or stay a dark-ground signature?
- Do we want a paper/cream ground (Replay uses one)? We avoided it to stay distinct.
- Should we get real archival NASA (public domain) photography to replace the AI images?

## AI image credits
6 generate_image calls (gpt-image-2.5-flare): astronaut, rocket launch, moon surface + lander, ringed planet, satellite, radio dish.
