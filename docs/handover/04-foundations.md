# 04 · Foundations (page 10:95) — hand-over (iteration 2)

Top-level frames: x=0 column, 1440 wide, Dark mode, 160 gap, in order:
- 16:6180 Foundations / 00 Overview
- 16:6221 Foundations / 01 Color (adds alpha primitives and overlays; the semantic panels list all 26 Color tokens)
- 16:12264 Foundations / 02 Color usage (combos use text/on-dark and text/on-light; accent/signal rule; contrast matrix)
- 16:13959 Foundations / 03 Typography (all 28 styles, size guide for web, social, slides and print)
- 12:8445 Foundations / 04 Grid & layout
- 16:14526 Foundations / 05 Spacing, radius, stroke & icon
- 12:11190 Foundations / 06 Imagery & illustration
- 16:15959 Foundations / 07 Accessibility (WCAG 2.2 AA)
- 16:16777 Foundations / 08 Rules index (39 rules: 21 Defined, 11 Draft, 7 Missing)
- 12:2027 Foundations / 99 Components (source), at x=1640

Reusable components (unchanged IDs):
- Layout/Web 1440 12:2054, Layout/Slides 1920 12:2070, Layout/Social 1080 12:2086,
  Layout/Social story 1080x1920 12:2096, Layout/LinkedIn 1200x627 12:2108
- Treatment/Duotone 12:2125, Treatment/Grain overlay 12:2129
- Doc/Rule tag (set 12:2044), Doc/Color swatch 12:2032, Doc/Combo card 12:2045

Contrast audit (core.js, AA): 1348 pass · 0 fail · 2 check (1365 text layers).
The 2 checks are text on the aurora gradient example. It sits on the solid Deep Space part, checked by eye.
Intentional failing examples (don'ts, "—" cells in the matrix) are flattened to vectors named
"Sample (vector, intentional fail: …)", so the audit only reports real issues.

Gotchas:
- setBoundVariableForPaint drops paint opacity. Use the color/overlay/* tokens.
- Pass the resolved hex as the paint's fallback color. A black fallback renders black in nested modes and in instances.
- figma.createFrame() gets a white fill by default. The audit composites alpha scrims over it, so set a real fill.
- Contrast data, approved and forbidden pairs: see 02 › Contrast matrix and 07 › Approved and forbidden pairs.
