import { PageHeader, Section, FigmaFigure, Rules, Callout } from "@/components/ui";

export const metadata = { title: "Graphic elements" };

export default function GfxPage() {
  return (
    <>
      <PageHeader eyebrow="Graphics · 02" title="Graphic elements">
        <p>Ready-made pieces: the <strong>atmosphere kit</strong> (starfield, glows, asteroid, planet, holographic light, grain) and marks, plus patterns, shapes, HUD frames, dividers and icons. Use instances in Figma instead of drawing your own.</p>
      </PageHeader>

      <Section title="Atmosphere and marks" eyebrow="Start here">
        <p><code>Atmosphere/Starfield</code>, <code>Glow warm</code>, <code>Glow cool</code>, <code>Asteroid</code>, <code>Planet</code>, <code>Shooting star</code>, <code>Holographic light</code>; <code>Mark/Orbit arc</code>, <code>Crosshair</code>, <code>Marker</code>, <code>Node</code>. Put <code>Texture/Grain</code> over the background, under the content, so text boxes stay clean.</p>
        <FigmaFigure tall src="/figma/gfx-atmosphere.webp" alt="Atmosphere kit and marks: starfield, glows, asteroid, planet, shooting star, holographic light, orbit arc, crosshair, marker, nodes" caption="GFX / 07 Atmosphere & marks (scroll)" node="39:2633" />
      </Section>

      <Section title="Patterns" eyebrow="10 seamless tiles">
        <p>Dot matrix, Star field, Crosshair grid, Node grid, Halftone gradient, Scanlines, Pixel stars, Orbit lines, Stipple noise, Diagonal hatch. 240 px transparent tiles.</p>
        <FigmaFigure src="/figma/gfx-patterns.webp" alt="Ten seamless pattern tiles" caption="GFX / 01 Patterns" node="12:1824" />
      </Section>
      <Section title="Shapes" eyebrow="20 shapes">
        <p>Planets, glow orb, ringed planet, wireframe sphere, orbits, sparkles, pixel shapes, arcs, comet and the <strong>Orbit mark</strong> (lime sun + planets).</p>
        <FigmaFigure src="/figma/gfx-shapes.webp" alt="Twenty space shapes: planets, orbits, sparkles, pixel shapes" caption="GFX / 02 Shapes" node="12:2545" />
        <Callout tone="draft">Open question: is the Orbit mark an official brand mark or one graphic among many? (Rule 24.)</Callout>
      </Section>
      <Section title="Frames, marks, dividers and icons">
        <FigmaFigure src="/figma/gfx-frames.webp" alt="Corner brackets, registration mark, HUD, label tags, data callouts" caption="GFX / 03 Frames & marks" node="12:4744" />
        <FigmaFigure src="/figma/gfx-dividers-icons.webp" alt="Six dividers and twelve 24 px icons" caption="GFX / 04 Dividers & icons: 12 icons at 24 px, 1.5 stroke" node="12:4803" />
      </Section>
      <Section title="In use" eyebrow="Dark and light">
        <div className="grid grid-2">
          <FigmaFigure src="/figma/gfx-usage-dark.webp" alt="Dark composition in the Deck cover style" caption="Usage · Dark (Deck cover)" node="12:5738" />
          <FigmaFigure src="/figma/gfx-usage-light.webp" alt="Light composition with holographic light" caption="Usage · Light (Deck social)" node="12:5839" />
        </div>
        <Rules kind="do" items={[
          "One hero object (asteroid, planet) plus a few small accents per piece.",
          "One soft corner glow, partly off-canvas. One orbit arc.",
          "Small accents (sparkles, markers, lines) use color/accent/signal so they show in Light mode.",
          "Patterns sit behind content at 40–70% layer opacity.",
          "Behind the logo and its clear space there is only the ground: base fill, starfield or holographic light, a glow and the grain.",
          "Behind text there is only the ground and the hairline grid. Text on imagery gets a scrim or a solid panel.",
        ]} />
        <Rules kind="dont" items={["Don't recolor icons outside the text and signal tokens.", "Don't scale patterns up so far that the dots turn into blobs: tile them.", "Don't put a grid line, node, orbit, crosshair, pixel block, planet, asteroid or shooting star behind the logo or inside its clear space, or behind a line of text."]} />
      </Section>
    </>
  );
}
