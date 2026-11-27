import { PageHeader, Section, FigmaFigure, Rules } from "@/components/ui";

export const metadata = { title: "Content blocks" };

const BLOCKS = [
  ["/figma/block-hero-dark.webp", "Hero block, dark theme with graphic", "Block/Hero · Dark · Graphic on", "12:6378"],
  ["/figma/block-hero-light.webp", "Hero block, light theme with graphic", "Block/Hero · Light · Graphic on", "12:6568"],
  ["/figma/block-feature-grid.webp", "Feature grid block", "Block/Feature grid", "12:6769"],
  ["/figma/block-logo-bar.webp", "Customer logo bar", "Block/Logo bar", "12:7709"],
  ["/figma/block-testimonial.webp", "Testimonial block", "Block/Testimonial", "12:7850"],
  ["/figma/block-stats.webp", "Stats block", "Block/Stats", "12:8009"],
  ["/figma/block-cta-lime.webp", "Call to action block with lime panel", "Block/CTA · Panel Lime", "16:13765"],
  ["/figma/block-blog-cards.webp", "Blog cards block", "Block/Blog cards", "12:10131"],
  ["/figma/block-footer.webp", "Footer block", "Block/Footer", "12:10342"],
];

export default function BlocksPage() {
  return (
    <>
      <PageHeader eyebrow="Build · 02" title="Content blocks">
        <p>Eight full-width sections to build web pages from: Hero, Feature grid, Logo bar, Testimonial, Stats, CTA, Blog cards, Footer. Each comes in <strong>Dark / Light</strong>, <strong>Graphic on / off</strong> and <strong>Desktop 1440 / Mobile 390</strong>.</p>
      </PageHeader>
      <Section title="Blocks" eyebrow="Desktop, Dark unless noted">
        <div className="grid" style={{ gap: "var(--spacing-2xl)" }}>
          {BLOCKS.map(([src, alt, cap, node]) => <FigmaFigure key={node} src={src} alt={alt} caption={cap} node={node} />)}
        </div>
      </Section>
      <Section title="Mobile" eyebrow="390">
        <div style={{ maxWidth: 390 }}>
          <FigmaFigure src="/figma/block-hero-mobile.webp" alt="Hero block at mobile width" caption="Block/Hero · Mobile" node="16:14770" />
        </div>
      </Section>
      <Section title="Rules">
        <Rules kind="do" items={["Alternate Dark and Light blocks to pace a long page; start with a Dark hero.", "Use Graphic on for one or two blocks per page (hero, CTA), Graphic off for the rest.", "Accessibility audit: page 07 passes WCAG 2.2 AA (895 pass, 0 fail)."]} />
        <Rules kind="dont" items={["Don't put two Graphic-on blocks next to each other.", "Don't ship placeholder quotes, logos or stats."]} />
      </Section>
    </>
  );
}
