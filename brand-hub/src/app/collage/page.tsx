import { PageHeader, Section, FigmaFigure, Rules, Callout } from "@/components/ui";

export const metadata = { title: "Collage" };

const COMPS = [
  ["/figma/collage-c01-event.webp", "Event key visual 1920×1080, violet block and asteroid", "C01 Event key visual", "74:2684"],
  ["/figma/collage-c03-hero.webp", "Web hero 1440×810, slate block", "C03 Web hero", "74:2758"],
  ["/figma/collage-c04-blog.webp", "Blog header 1600×900, rose block", "C04 Blog header", "74:6212"],
  ["/figma/collage-c02-social.webp", "Social post 1080×1350 in Light mode, lilac block", "C02 Social post (Light)", "74:6155"],
  ["/figma/collage-c05-poster.webp", "Event poster 1200×1800, violet block", "C05 Event poster", "74:6277"],
];

export default function CollagePage() {
  return (
    <>
      <PageHeader eyebrow="Graphics · 01" title="Collage">
        <p>Geometric space collage is the playful side of Cosmic Pop: colour blocks, an asteroid, labels and tickets layered over deep space. It is inspired by the Replay conference look, but uses our own geometric and engraved pieces and colors. No cut-outs, no real space photos.</p>
      </PageHeader>

      <Section title="The recipe" eyebrow="8 rules">
        <FigmaFigure src="/figma/collage-analysis.webp" alt="Replay analysis: what we take, what we change, and the 8-rule collage recipe" caption="Collage / 01 Replay analysis + recipe" node="12:1682" />
        <Rules kind="do" items={[
          "One geometric hero (the asteroid, or a colour block alone or with an image tile), big. Two or three small supporting pieces, no more.",
          "Keep imagery engraved. Treat people photos the same way in one piece: Mono, Duotone (one accent) or Halftone.",
          "Only tickets and labels tilt (±2–8°). Blocks, the asteroid and type stay straight on the grid. Never cover the face of a person.",
          "Keep a strict text block (bottom-left, on the margins). The collage stays loose, the type stays tidy.",
          "Add one Collage/Label or Collage/Ticket with a real word on it (date, place, version). No tape.",
        ]} />
        <Rules kind="dont" items={[
          "Don't use Replay's images or its cream paper ground.",
          "Don't use cut-out shapes (torn paper, porthole, arch, star, stepped), cartoon pieces or stamps that look like stock vector.",
          "Don't use real space photos or astronaut photos. Use the engraved Atmosphere pieces.",
          "Don't use stock photos of people. Real event and customer photos only.",
        ]} />
        <Callout tone="draft">Collage is allowed on light grounds (Q11), with the same geometric pieces. Collage/Tape and Collage/Stamp are retired (2026-11-28): use labels, tickets and blocks.</Callout>
      </Section>

      <Section title="Compositions" eyebrow="Examples">
        <div className="grid grid-2">
          {COMPS.map(([src, alt, cap, node]) => <FigmaFigure key={node} src={src} alt={alt} caption={cap} node={node} />)}
        </div>
      </Section>

      <Section title="The kit" eyebrow="61 components">
        <p><code>Collage/Treatment</code>, <code>Label</code>, <code>Ticket</code>, <code>Block</code>, <code>Pixel steps</code>, <code>Orbit</code>, <code>Node grid</code>, with <code>Tape</code> and <code>Stamp</code> under review. <code>Collage/Cutout</code> and <code>Paper note</code> were retired on 2026-11-28.</p>
        <FigmaFigure tall src="/figma/collage-kit.webp" alt="The collage kit: treatments, labels, tickets, stamps, blocks and orbit" caption="Collage / 03 Kit (scroll)" node="12:5428" />
      </Section>
    </>
  );
}
