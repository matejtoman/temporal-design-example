import { PageHeader, Section, FigmaFigure, Rules, Callout } from "@/components/ui";

export const metadata = { title: "Collage" };

const COMPS = [
  ["/figma/collage-c01-event.webp", "Event key visual 1920×1080, blue accent", "C01 Event key visual", "74:2684"],
  ["/figma/collage-c03-hero.webp", "Web hero 1440×810, lime accent", "C03 Web hero", "74:2758"],
  ["/figma/collage-c04-blog.webp", "Blog header 1600×900, orange accent", "C04 Blog header", "74:6212"],
  ["/figma/collage-c02-social.webp", "Social post 1080×1350 in Light mode, pink accent", "C02 Social post (Light)", "74:6155"],
  ["/figma/collage-c05-poster.webp", "Event poster 1200×1800, lilac accent", "C05 Event poster", "74:6277"],
];

export default function CollagePage() {
  return (
    <>
      <PageHeader eyebrow="Graphics · 01" title="Collage">
        <p>Vintage space collage is the human side of Cosmic Pop: cut-out photos, tape, labels and tickets layered over deep space. It is inspired by the Replay conference look, but uses our own imagery and colors.</p>
      </PageHeader>

      <Section title="The recipe" eyebrow="8 rules">
        <FigmaFigure src="/figma/collage-analysis.webp" alt="Replay analysis: what we take, what we change, and the 8-rule collage recipe" caption="Collage / 01 Replay analysis + recipe" node="12:1682" />
        <Rules kind="do" items={[
          "One hero cutout, big. Two or three small supporting pieces, no more.",
          "Treat every photo the same way in one piece: Mono, Duotone (one accent) or Halftone.",
          "Rotate pieces between −10° and +5°. Let them overlap the edge, never the face of a person.",
          "Keep a strict text block (bottom-left, on the margins). The collage stays loose, the type stays tidy.",
          "Add one Collage/Label or Collage/Tape with a real word on it (date, place, version).",
        ]} />
        <Rules kind="dont" items={[
          "Don't use Replay's images or its cream paper ground.",
          "Don't use the Float cutout (black background) on light grounds: put it in a dark ‘space window’ instead.",
          "Don't use stock photos of people. Real event and customer photos only.",
        ]} />
        <Callout tone="draft">Open question: collage only on dark grounds, or allowed on light too? (Rule 22 in the Rules index.)</Callout>
      </Section>

      <Section title="Compositions" eyebrow="Examples">
        <div className="grid grid-2">
          {COMPS.map(([src, alt, cap, node]) => <FigmaFigure key={node} src={src} alt={alt} caption={cap} node={node} />)}
        </div>
      </Section>

      <Section title="The kit" eyebrow="61 components">
        <p><code>Collage/Cutout</code> (6 shapes × Mono, Duotone, Halftone), <code>Collage/Treatment</code>, <code>Label</code>, <code>Tape</code>, <code>Ticket</code>, <code>Stamp</code>, <code>Paper note</code>, <code>Block</code>, <code>Pixel steps</code>, <code>Orbit</code>, <code>Node grid</code>.</p>
        <FigmaFigure tall src="/figma/collage-kit.webp" alt="The collage kit: cutouts, treatments, labels, tape, tickets, stamps" caption="Collage / 03 Kit (scroll)" node="12:5428" />
      </Section>
    </>
  );
}
