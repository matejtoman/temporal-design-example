# 04 · Foundations (page 10:95) — hand-over

Top-level frames (x=0 column, 1440 wide, Dark mode):
- 12:3922 Foundations / 00 Overview
- 12:3955 Foundations / 01 Color
- 12:4988 Foundations / 02 Color usage
- 12:7287 Foundations / 03 Typography
- 12:8445 Foundations / 04 Grid & layout
- 12:9160 Foundations / 05 Spacing & radius
- 12:11190 Foundations / 06 Imagery & illustration
- 12:2027 Foundations / 99 Components (source), at x=1640

Reusable components other sessions can instance:
- Layout/Web 1440 (12:2054), Layout/Slides 1920 (12:2070), Layout/Social 1080 (12:2086),
  Layout/Social story 1080x1920 (12:2096), Layout/LinkedIn 1200x627 (12:2108)
  — real layout grids + a hideable "Grid overlay" layer
- Treatment/Duotone (12:2125): swap the "Image (swap fill)" layer's fill; recolor "Tone highlight"
- Treatment/Grain overlay (12:2129): stretch over a frame, 15–35% opacity
- Doc/Rule tag (set 12:2044, Do / Don't), Doc/Color swatch (12:2032), Doc/Combo card (12:2045)

Grid specs used: web 12 col / 96 margin / 24 gutter; slides 12 / 128 / 32; social 6 / 64 / 24;
story 250 px top and bottom safe zones; LinkedIn 12 / 48 / 24.

Gotcha: figma.variables.setBoundVariableForPaint drops paint opacity. Set the opacity after binding
({...paint, opacity}) or on the node.
Useful Deck image hashes: starfield+planet 216dd6c7…, asteroid 759980bf…, moon strip 783c6e83…,
perspective tunnel 541884b2…, ribbons 944b2381…, grey noise 31ff338f…, aurora 8fd265c0…, magenta gradient ae4422dd….
