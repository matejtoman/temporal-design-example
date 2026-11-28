# 03 · Collage explorations: report (page 10:94)

Current state after iteration 4 (geometric collage, 2026-11-28). Iterations 1–3 history is below and at the bottom.

## Iteration 4: geometric collage (2026-11-28)
Team feedback: no real astronauts or real space photos, no cut-out shapes, no cartoon pieces, keep it geometric and space-like. Changed:
- **Retired:** `Collage/Cutout` (all 18 variants; the set is deleted, `08 › 05 Registers` now uses an `Atmosphere/Planet` on a `Collage/Block`), `Collage/Paper note` (torn edge), and the six AI NASA-style photos (astronaut, rocket, moon + lander, ringed planet, satellite, radio dish). `02 Source imagery` now holds the 4 Deck images only.
- **`Collage/Treatment`** tiles now show the engraved Deck asteroid (`759980bf…`) instead of the moon photo. Use them for people photos and engraved imagery.
- **Compositions C01–C05** are rebuilt from `Collage/Block` + `Atmosphere/Planet` (hero) + `Atmosphere/Asteroid`, with the same labels, tickets, pixel blocks, orbit and grid. C05 lost the 2027 stamp and two supports (it was too busy); C02 lost the tape and the stamp.
- **Recipe** (8 rules) and the kit copy no longer recommend cutouts or tape. `Collage/Tape` and `Collage/Stamp` were retired and deleted on 2026-11-28 (team decision).
- The frames on the page were re-stacked (new y positions); the node IDs above are unchanged. The text below describes iteration 3 and is kept as history.


## Main frames
Top-level frames, x=0 column, top to bottom:

| Frame | ID |
|---|---|
| `Collage / 00 Header` | 12:1678 |
| `Collage / 01 Replay analysis` (Replay traits / what we take / what we change + 8-rule recipe) | 12:1682 |
| `Collage / 02 Source imagery` (4 Deck images + 6 AI vintage space photos; the hashes live here) | 12:1785 |
| `Collage / 03 Kit` (all `Collage/*` components) | 12:5428 |
| `Collage / 04 Compositions header` | 12:9062 |
| C01 Event key visual · 1920×1080 · Dark | **74:2684** |
| C02 Social post · 1080×1350 · Light | **74:6155** |
| C03 Web hero · 1440×810 · Dark | **74:2758** |
| C04 Blog header · 1600×900 · Dark | **74:6212** |
| C05 Event poster · 1200×1800 · Dark | **74:6277** |

Screenshots: `img/03-collage/` (c01–c05, kit).

![C01](img/03-collage/c01-event-kv.jpg)
![C03](img/03-collage/c03-web-hero.jpg)
![C04](img/03-collage/c04-blog-header.jpg)
![C02](img/03-collage/c02-social-light.jpg)
![C05](img/03-collage/c05-poster.jpg)

## Iteration 3: Deck restyle (style-dna.md)
Kept the Replay idea: layered collage, shaped photo cutouts, overlapping frames, tape/ticket/stamp stickers. All of it now sits on the Deck base.

Every composition is stacked bottom to top like this:
1. `color/bg/canvas` (#141414). C02 uses `color/bg/deep` Light (#F3F8F8) + holographic `0a6928…` at 40%.
2. `Atmosphere/Starfield` (cover).
3. `Atmosphere/Glow warm|cool`, large and partly off-canvas.
4. `Grid/Node field` (page 02). Resized on 16:9; on portrait it is scaled by height and anchored right.
5. One `Mark/Orbit arc` (pink).
6. Collage pieces. Imagery is mono or halftone; one muted duotone at most (C05 pink rocket).
7. Muted `Collage/Block` behind one cutout.
8. `Pixel blocks/*` (Stepped bars, Edge stack, Corner light) and `Atmosphere/Asteroid`.
9. Type: Inter Light headline with **one mint word** (`color/accent/highlight`; Neptune blue in Light), mono eyebrow in `color/text/secondary`, lime only on CTA buttons, tags and the ticket stub.
10. `Texture/Grain` as the **top layer**, resized to the full frame: Mode=Dark on dark, Mode=Light on C02.
- C03 keeps page 06 `Nav bar` (now `Style=Transparent, Viewport=Desktop`) and `Button` instances.
- All logos are `Logo/Temporal` (Type=Full, Color=Auto).

Kit changes:
- **Removed** `Collage/Node grid` and `Collage/Pixel steps`. They were replaced by `Grid/Node field` (page 02) and `Pixel blocks/*` (page 05); 0 instances were left.
- `Collage/Orbit`: hairline `color/orbit` pink ring with a small white square marker and a grey label (it was a lime node).
- `Collage/Stamp`: `color/text/primary` instead of lime, because lime is not for small decoration.
- `Collage/Label`: new `Style=Blue` variant (category tag, `color/text/on-dark`).
- `Collage/Block`: new `Muted slate / Muted violet / Muted rose` variants (`color/block/*`); descriptions say muted first, max one pop.
- `Collage/Tape`: the text now sits in a `Text bg` frame that repeats the tape colour. It looks the same and fixes the audit false positive (see below).
- The Kit section text now points to the shared library (Grid/Node field, Atmosphere/*, Mark/*, Pixel blocks/*, Texture/Grain).

Dropped per the "Don't" list:
- the old blue-black frames
- the lime duotone rocket, lime blocks, lime pixel steps and the lime stamp/orbit nodes
- the hand-drawn node grids
- the raw starfield rectangles (replaced by `Atmosphere/Starfield`)
- the C05 scrim band (glows were moved off the copy instead)

## WCAG AA audit (core.js, unchanged)
**Final: pass 165 · fail 0 · check 5** (170 text layers).
- The 5 checks are ink text on the holographic image in C02 (headline, body, stamp). Verified by eye: #141414/#5C5C5C on a pale #F3F8F8 + 40% holographic ground, clearly readable.
- Before the fix: 163 / 1 / 6. The fail was "ATTEMPT 03 · OK" on the yellow tape in C04, reported as 1.02:1 (#171616 on #141414). Real contrast is about 13:1.

### core.js bug (fixed in the main session, 2026-11-27: sibling lookup now matches by id; re-audit of pages 02–10 = 0 fails)
`backgroundStack()` finds lower siblings with `parent.children.indexOf(current)`.
- For layers **inside an instance**, every `.children` access returns new wrapper objects, so `indexOf` returns **−1** and the sibling loop never runs.
- The audit then skips the real background (the tape vector) and falls through to the composition frame's fill.
- Verified on the tape text: `indexOf = -1`, `findIndex(c => c.id === current.id) = 1`, `children[1] === node` is `false`. On a plain frame child, `indexOf` works (10).
- **Fix:** `var idx = parent.children.findIndex(function (c) { return c.id === current.id; });`
- **Side effect of the same bug:** any instance text whose real background is a sibling shape inside the instance is judged against whatever is behind the instance. That can give false fails, or false **passes**.
- **Related limitation:** frames/instances with no own fill (e.g. `Atmosphere/Starfield`) are skipped, so dark text over the starfield is judged against `#141414` and passes. On these dark compositions that is correct in practice, but it is not a real image check.

## Still open
- **Halftone** is a uniform dot tile over the photo, not luminance-driven. PATTERN paints can't be set from the plugin API.
- **Float tone** (LIGHTEN on black) works on dark grounds only. Light layouts use Torn paper / Stepped / Arch.
- **Torn paper edge in Light** needs an override (`color/bg/canvas` or `color/accent/sage`). The component default is `color/bg/inverse`.
- **No true silhouettes.** Cutouts are shape fills, so the astronaut and satellite rely on LIGHTEN, not on background removal.
- **AI imagery** (6 images): consider replacing with public-domain NASA archive photos.
- **Should collage stay dark-only?** C02 shows a light version, but the Deck collage feels strongest on black.
- **No perspective floor** used yet (style-dna mentions it for events/webinars). C01/C05 could take one when it exists as a component.

## Tokens / styles
No variables or styles were edited. Hardcoded:
- image filters (Mono: saturation −1, contrast 0.3; Halftone: contrast 0.5, exposure 0.25; Float: contrast 0.55, exposure −0.15)
- the halftone dot PNG colour (#15162E)
- the holographic paint at 40% opacity in C02 (as in style-dna)

## AI image credits
6 `generate_image` calls in iteration 1 (astronaut, rocket launch, moon surface + lander, ringed planet, satellite, radio dish). None since.

---
## History
- **Iteration 1:** built the analysis, the kit (Cutout 6 shapes × 3 tones, Treatment, Label, Tape, Ticket, Stamp, Paper note, Block, Pixel steps, Orbit, Node grid) and 5 compositions on the old blue-black tokens.
- **Iteration 2:** shared Nav bar/Button in C03 and the official logo; signal/on-light/stroke tokens; light torn paper fix; small-text fixes. Audit 148/1/22; the 1 fail was the same core.js false positive.
