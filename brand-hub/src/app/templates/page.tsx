import { PageHeader, Section, Callout, FigmaLink } from "@/components/ui";
import { TemplateGallery } from "@/components/TemplateGallery";

export const metadata = { title: "Templates" };

export default function TemplatesPage() {
  return (
    <>
      <PageHeader eyebrow="Build · 03" title="Templates">
        <p>20 ready-made assets for events, social, one-pagers and blog and email headers. Each one has a <strong>recipe</strong>: format, grid, elements, color and type, so a designer or the Brand Agent can make a new one that still looks like the system.</p>
      </PageHeader>
      <Callout>
        To make your own: open the template in Figma, duplicate the frame, swap text and images. Or copy the agent prompt and let Claude build variants for you. Recipes are read from the <code>Card/Recipe</code> components on page 08. Stats, quotes and customers in them are placeholders.
      </Callout>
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
