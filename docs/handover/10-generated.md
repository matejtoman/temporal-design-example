# 10 · Generated: hand-over (Figma page `10 · Generated`)

Generated asset variants made with the `temporal-asset` skill. Each variant is checked with `skills/temporal-asset/scripts/lint.figma.js` (clear zones, deprecated elements, grain, contrast).

## Clear zones (2026-11-28)
Rules: only the ground (base fill, starfield, holographic light, glow, grain) sits behind the logo or inside its clear space (half the mark height on every side); only the ground and the hairline grid with its small nodes sit behind text. The deprecated elements (golden ratio, spirals, Fibonacci, isometric, collage cut-outs, real space photos, and now `Collage/Tape` and `Collage/Stamp`) must not appear.

All 19 variants were scanned. 7 were changed; the rest were already clean (the three `33:*` cover variants and `27:2464`, `22:978`, `24:1033`, `68:2495`, `68:2594` pass; hand-drawn hairlines and nodes in `33:*` are allowed).

| Frame | Problem | Fix | Old value |
|---|---|---|---|
| `22:95` Webinar A · Perspective-led | `Marks / crosshair` of `Grid/Horizon plane` (`22:96`) next to the logo | Crosshair vector `I22:96;39:3144` hidden | visible |
| `22:116` Webinar B · Grid-led · Light | `Pattern/Node grid Fill` (`22:117`) lines and nodes under the logo | Top-left tiles `I22:117;16:3862`, `I22:117;16:3880` hidden (480×240) | visible |
| `24:971` Replay CFP A | `Collage/Stamp` (`24:985`, reads "2027"); constellation line through the logo; star dots behind the headline and body | Stamp replaced by `Collage/Ticket` `128:4856` (TALKS, WORKSHOPS, LIGHTNING; 0.7 scale, 96,360, rot 4). `Grid/Constellation map` `24:972` moved to x -640 and its `Dots / stars` hidden; the stars come back from a copy `128:4846` inside the clipped frame `128:4855` (1080×800) so none sit behind the message | Stamp 120,330 rot -12, 200×200. Constellation x -580, stars visible |
| `24:1005` Replay CFP B | Wormhole tunnel lines through the centred logo | Logo `24:1014` moved to 568,100, right of the centre axis (no centred position clears the axis line) | 454,96 |
| `27:1025` Blog header A | `Pattern/Node grid Fill` (`27:1026`) under the logo | Top-left tiles `I27:1026;16:4746`, `I27:1026;16:4764` hidden | visible |
| `27:2445` Blog header B | Glow orb `27:2452` behind the headline and the "−80%" | Orb moved right, partly off canvas | x 1000 (y 200) |
| `68:2546` Webinar v2 B · Grid-led · Dark | `Mark/Orbit arc` (`68:2560`) through the logo | Arc moved between the headline and the body text (no position clears the logo and stays near the top) | -420,-30 |

Judgment calls:
- A soft `Shape/Glow orb` behind text is ground by the rule, so the glow behind the CFP B headline (`24:1012`) and the Webinar A headline edge (`22:102`) stays. Only the blog B orb was moved, as requested.
- The lint reads `Pattern/*` instances by bounding box. Hidden tiles are skipped by the new geometry check (`Pattern/` counts as grid), so a pattern with a trimmed corner passes.

Contrast audit (AA) on the 7 changed frames: 42 text layers, 42 pass, 0 fail, 0 check.
