import { PageHeader, Section, FigmaFigure, Rules, Callout } from "@/components/ui";

export const metadata = { title: "Graphic elements" };

export default function GfxPage() {
  return (
    <>
      <PageHeader eyebrow="Graphics · 02" title="Graphic elements">
        <p>53 ready-made pieces: patterns, planets and orbits, HUD frames, dividers and icons. Use them as they are (instances in Figma) instead of drawing your own.</p>
      </PageHeader>

      <Section title="Patterns" eyebrow="10 seamless tiles">
        <p>Dot matrix, Star field, Crosshair grid, Node grid, Halftone gradient, Scanlines, Pixel stars, Orbit lines, Stipple noise, Diagonal hatch. 240 px transparent tiles.</p>
        <FigmaFigure src="/figma/gfx-patterns.png" alt="Ten seamless pattern tiles" caption="GFX / 01 Patterns" node="12:1824" />
      </Section>
      <Section title="Shapes" eyebrow="20 shapes">
        <p>Planets, glow orb, ringed planet, wireframe sphere, orbits, sparkles, pixel shapes, arcs, comet and the <strong>Orbit mark</strong> (lime sun + planets).</p>
        <FigmaFigure src="/figma/gfx-shapes.png" alt="Twenty space shapes: planets, orbits, sparkles, pixel shapes" caption="GFX / 02 Shapes" node="12:2545" />
        <Callout tone="draft">Open question: is the Orbit mark an official brand mark or one graphic among many? (Rule 24.)</Callout>
      </Section>
      <Section title="Frames, marks, dividers and icons">
        <FigmaFigure src="/figma/gfx-frames.png" alt="Corner brackets, registration mark, HUD, label tags, data callouts" caption="GFX / 03 Frames & marks" node="12:4744" />
        <FigmaFigure src="/figma/gfx-dividers-icons.png" alt="Six dividers and twelve 24 px icons" caption="GFX / 04 Dividers & icons: 12 icons at 24 px, 1.5 stroke" node="12:4803" />
      </Section>
      <Section title="In use" eyebrow="Dark and light">
        <FigmaFigure src="/figma/gfx-usage.png" alt="Example compositions using graphic elements in dark and light mode" caption="GFX / 05 Usage" node="12:5731" />
        <Rules kind="do" items={[
          "One hero shape plus a few small accents per piece.",
          "Small accents (sparkles, markers, lines) use color/accent/signal so they show in Light mode.",
          "Patterns sit behind content at 40–70% layer opacity.",
        ]} />
        <Rules kind="dont" items={["Don't recolor icons outside the text and signal tokens.", "Don't scale patterns up so far that the dots turn into blobs: tile them."]} />
      </Section>
    </>
  );
}
