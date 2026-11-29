import { PageHeader, Section, Callout, FigmaLink } from "@/components/ui";
import { TemplateGallery } from "@/components/TemplateGallery";

export const metadata = { title: "Templates" };

export default function TemplatesPage() {
  return (
    <>
      <PageHeader eyebrow="Build · 03" title="Templates">
        <p>20 ready-made assets for events, social, one-pagers and blog and email headers, rebuilt in the Deck look. Each one has a <strong>recipe</strong>: format, grid, elements, color and type, naming the exact components, so a designer or the Brand Agent can make a new one that still looks like the system.</p>
      </PageHeader>
      <Callout>
        To make your own: open the template in Figma, duplicate the frame, swap text and images. Or copy the agent prompt and let Claude build variants for you. Recipes are read from the <code>Card/Recipe</code> components on page 08. Stats, quotes and customers in them are placeholders.
      </Callout>
      <Section title="The recipe every template follows" eyebrow="9 layers">
        <ol className="ts-body-m muted" style={{ margin: 0, paddingLeft: 20, display: "grid", gap: 6, maxWidth: 860 }}>
          <li><strong>Base:</strong> near-black + Atmosphere/Starfield (Dark), or Holographic light (Light).</li>
          <li><strong>One corner glow:</strong> Glow cool or Glow warm, partly off-canvas.</li>
          <li><strong>Structure:</strong> a spatial grid (Wormhole tunnel first, then Gravity well, Polar orbit, Time rings), a Horizon plane floor, or Grid/Node field for the Deck-cover look.</li>
          <li><strong>One orbit:</strong> Mark/Orbit arc across the width.</li>
          <li><strong>Imagery, sparingly:</strong> the asteroid, a shooting star, or a geometric collage block.</li>
          <li><strong>Type:</strong> Inter Light headline with one highlighted word (mint, or a lime box). Grey mono labels.</li>
          <li><strong>UI pieces:</strong> lime Button, Blue or Lime Tag, Logo/Temporal.</li>
          <li><strong>Pixel blocks:</strong> one Pixel blocks/* instance.</li>
          <li><strong>Grain:</strong> Texture/Grain full size over the background, under the content; text boxes stay clean.</li>
        </ol>
      </Section>

      <Section title="All templates">
        <TemplateGallery />
      </Section>
      <Section title="Slides" eyebrow="Google Slides">
        <p>Three slide directions (A Deep space, B Collage, C Pop editorial) with 10 layouts each. The team still has to pick one (rule 30).</p>
        <p><FigmaLink node="10:100" label="Open page 09 Slides templates ↗" /></p>
      </Section>
    </>
  );
}
