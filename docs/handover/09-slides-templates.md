# 09 · Slides templates: hand-over (page 10:100)

Built: header `Header / 09 Slides templates` (12:2131) + 3 wrappers, each = Intro, Masters row, Layouts row (10 slide components + notes frame).
- `Slides / A · Deep space` 12:2135 — dark, grid-led. Masters: Grid overlay 12:2156, Background 12:2208, Footer 12:2261.
- `Slides / B · Collage` 12:2142 — Light mode, paper + cutouts. Masters: Paper background 12:2265, Sticker 12:2267, Tape 12:2269, Footer 12:2270, Photo frame 12:6174.
- `Slides / C · Pop editorial` 12:2149 — Light mode, flat color blocks. Masters: Footer 12:2274, Background 12:2279.
- Slide components named `Slides/<Direction>/<NN> <Layout>` (Cover, Agenda, Section divider, Text + image, Two columns, Bullets, Data, Quote, Team, Closing), each with a description naming the Google Slides layout.

## Iteration 2 (done)
- All 30 slides rebuilt in place (same component IDs) on `Slides/*` styles; C uses `Display/L Bold` + `Headline/H2 Bold`. 0 size/font overrides on slide text (audited). Web styles remain only on the 3 notes cards (docs).
- Colors: `text/on-dark` on blue, `text/on-light` on lime/yellow/pink/lilac/orange, `accent/signal` for small marks (bullets, grid nodes, rules), `overlay/scrim` behind A section text. B lime stickers no longer override the fill (the component default is lime), so no hex-fallback hacks.
- Footers (12:2261, 12:2270, 12:2274) now hold `Logo/Temporal` (Type=Full, Color=Auto, 128 px) + "Replay 2027 keynote" + slide number; bottom margin 32.
- Masters row: each master sits in a labeled `Master card / …` frame with a border and contrasting preview backdrop.
- Notes cards: type map Slides/* → pt on default 16:9 (pt = px × 0.375).
- WCAG AA audit, page 10:100: 314 pass / 0 fail / 10 check (A cover/section/closing text over dark imagery, verified by eye).

Findings useful for other sessions (iteration 1, partly superseded):
- Web text styles are too small for slides (Body/L 22 px = 8 pt on a standard 16:9 Slides page). I overrode font sizes on slides (Body/L→30, Body/M→24, Eyebrow/L→22, Eyebrow/S→18, H4→36, Caption→20, Label/Button→24; display numbers 240–520). Suggest a `Slides/*` text style set.
- Bug: a bound `color/accent/primary` paint override on an INSTANCE whose fallback color is black renders black in Light mode. Fix: pass the real hex as the paint's fallback color when calling setBoundVariableForPaint.
- No Temporal logo asset in the file; footers use text "Temporal".
- Useful transparent cutout hashes from Deck 5:503: asteroid ddb5938e…, ribbon e310b0b5…, moon horizon 783c6e83…, orb c21728b2…; paper texture 87a8321d…
