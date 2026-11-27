import { PageHeader, Section, FigmaFigure, Rules, Callout } from "@/components/ui";

export const metadata = { title: "Imagery" };

export default function ImageryPage() {
  return (
    <>
      <PageHeader eyebrow="Foundations · 05" title="Imagery">
        <p>Five materials make our pictures: <strong>vintage space photography</strong>, <strong>real people at our events</strong>, <strong>textures</strong> (starfields, noise, holo light), <strong>cutouts</strong> for collage and <strong>3D / grid renders</strong>. Everything is treated to feel like one archive.</p>
      </PageHeader>
      <Callout tone="missing">
        <strong>Missing: photo licensing and sourcing policy</strong> (rule 37). Today the file uses a few Deck images and 6 AI-generated space photos. Decide: NASA public-domain archive, AI images, or both, and who approves them.
      </Callout>
      <Section title="Do and don't">
        <Rules kind="do" items={[
          "Treat photos the same way in one piece: Mono, Duotone (one accent) or Halftone, plus grain.",
          "People: real speakers, customers and team at Temporal events. Square crops, no rounded corners.",
          "Space photos: vintage NASA-era feel (film grain, warm blacks), not glossy sci-fi renders. The Deck starfield sits behind every dark asset.",
          "Grain (Texture/Grain) over the background and under the content, so cards and text boxes stay clean. The engraved asteroid uses blend Lighten so its black disappears.",
          "Text over an image always sits on color/overlay/scrim or a solid area.",
        ]} />
        <Rules kind="dont" items={["No stock photos of people pointing at screens.", "No glossy 3D astronauts or neon sci-fi cities.", "Don't use Replay's images in Temporal work."]} />
      </Section>
      <Section title="The full guide" eyebrow="From Figma">
        <FigmaFigure tall src="/figma/imagery.webp" alt="Imagery and illustration guide: materials, treatments, do and don't, recipes" caption="Foundations / 06 Imagery & illustration (scroll)" node="74:6346" />
      </Section>
    </>
  );
}
