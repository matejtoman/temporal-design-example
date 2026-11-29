import { PageHeader, Section, FigmaFigure, Rules, Callout } from "@/components/ui";

export const metadata = { title: "Graphic elements" };

export default function GfxPage() {
  return (
    <>
      <PageHeader eyebrow="Graphics · 02" title="Graphic elements">
        <p>Ready-made pieces: the <strong>atmosphere kit</strong> (starfield, space backgrounds, glows, asteroid, holographic light, grain) and marks, plus patterns, shapes, HUD frames, dividers and icons. Use instances in Figma instead of drawing your own.</p>
      </PageHeader>

      <Section title="Atmosphere and marks" eyebrow="Start here">
        <p><code>Atmosphere/Starfield</code>, <code>Glow warm</code>, <code>Glow cool</code>, <code>Asteroid</code>, <code>Shooting star</code>, <code>Holographic light</code>; <code>Mark/Orbit arc</code>, <code>Crosshair</code>, <code>Marker</code>, <code>Node</code>. Put <code>Texture/Grain</code> over the background, under the content, so text boxes stay clean.</p>
        <p><code>Atmosphere/Starfield</code> is a component set with six <strong>Versions</strong> (Deck, Nebula warm, Nebula warm mirrored, Deep field cool, Nebula violet, Nebula teal). <code>Atmosphere/Space background</code> adds two lens-gradient glows in five <strong>Tones</strong> (Warm, Cool, Violet, Teal, Rose); it counts as ground, so it may sit behind the logo and text. Use a different version or tone per asset in a campaign so the sky never repeats, and keep text on the calm side away from the main glow.</p>
        <FigmaFigure tall src="/figma/gfx-atmosphere.webp" alt="Atmosphere kit and marks: starfield, glows, asteroid, shooting star, holographic light, orbit arc, crosshair, marker, nodes" caption="GFX / 07 Atmosphere & marks (scroll)" node="39:2633" />
        <FigmaFigure src="/figma/gfx-starfields.webp" alt="Six Starfield versions (Deck, Nebula warm, Nebula warm mirrored, Deep field cool, Nebula violet, Nebula teal) and five Space background tones (Warm, Cool, Violet, Teal, Rose)" caption="GFX / 10 Starfields & space backgrounds" node="171:2219" />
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
      <Section title="Reference elements" eyebrow="New · from the references">
        <p><code>Frame/Rail</code> (inset hairline, ruler ticks, mono side rail, colour legend), line glyphs (<code>Glyph/Layer stack</code>, <code>Crossed orbits</code>, <code>Crosshair cluster</code>, <code>Starburst</code>), <code>Atmosphere/Etched horizon</code>, <code>Atmosphere/Comet glow</code>, <code>Texture/Code</code>, the schematic kit (<code>Schematic/Label</code>, <code>Sample tag</code>, <code>Coordinate</code>, <code>Square</code>) and <code>Overlay/People grid</code>.</p>
        <FigmaFigure tall src="/figma/gfx-reference.webp" alt="Reference elements: frame rail, line glyphs, etched lunar horizon, comet glow, code texture, schematic kit, people overlay" caption="GFX / 09 Reference elements (scroll)" node="113:5226" />
        <FigmaFigure src="/figma/gfx-reference-kv.webp" alt="Key visual: starfield, corner glow, etched lunar horizon, comet glow, code texture and the frame rail around a Light headline" caption="Key visual · Company of builders (08 Applications · 07)" node="113:5708" />
        <Rules kind="do" items={[
          "Etched horizon on the bottom edge only, under the content.",
          "One comet glow per composition. Texture code is decoration; readable code goes in a code snippet.",
          "Schematics: one label chip, hairline geometry, squares that only decorate.",
          "People: graphics around and behind the person, photo untouched, face clear.",
        ]} />
        <Rules kind="dont" items={["Don't use Glyph/Crossed orbits or the dotted logomark as a logo. The dotted version is a loading animation only (draft)."]} />
      </Section>
      <Section title="In use" eyebrow="Dark and light">
        <div className="grid grid-2">
          <FigmaFigure src="/figma/gfx-usage-dark.webp" alt="Dark composition in the Deck cover style" caption="Usage · Dark (Deck cover)" node="12:5738" />
          <FigmaFigure src="/figma/gfx-usage-light.webp" alt="Light composition with holographic light" caption="Usage · Light (Deck social)" node="12:5839" />
        </div>
        <Rules kind="do" items={[
          "One hero object (the asteroid) or none, plus a few small accents per piece. Atmosphere/Planet is retired.",
          "One soft corner glow, partly off-canvas. One orbit arc.",
          "Small accents (sparkles, markers, lines) use color/accent/signal so they show in Light mode.",
          "Patterns sit behind content at 40–70% layer opacity.",
          "Behind the logo and its clear space there is only the ground: base fill, starfield, space background or holographic light, a glow and the grain.",
          "Behind text there is only the ground and the hairline grid. Text on imagery gets a scrim or a solid panel.",
        ]} />
        <Rules kind="dont" items={["Don't recolor icons outside the text and signal tokens.", "Don't scale patterns up so far that the dots turn into blobs: tile them.", "Don't put a grid line, node, orbit, crosshair, pixel block, planet, asteroid or shooting star behind the logo or inside its clear space, or behind a line of text."]} />
      </Section>
    </>
  );
}
