import { PageHeader, Section, FigmaFigure, Rules, Callout } from "@/components/ui";

export const metadata = { title: "Components" };

const ITEMS = [
  ["/figma/comp-buttons.webp", "Buttons: Primary, Secondary, Ghost, Link in M and L", "Button · Primary / Secondary / Ghost / Link × M / L", "12:1603", "Primary (lime) once per view, for the main action. Secondary for the rest."],
  ["/figma/comp-tags.webp", "Tags in 8 accent colors plus outline, and eyebrows", "Tag (8 accents + Outline) · Eyebrow", "12:1641", "Tags label a category or ticket type. Eyebrows sit above every headline."],
  ["/figma/comp-cards.webp", "Feature, blog, event and resource cards", "Card · Feature / Blog / Event / Resource", "12:2280", "Sharp corners. One accent marker per card."],
  ["/figma/comp-stats-quotes.webp", "Stat blocks and quotes", "Stat block · Quote · Large / Card", "12:2348", "Stats and quotes are placeholders until real, approved numbers exist."],
  ["/figma/comp-nav-footer.webp", "Navigation bar and footer parts", "Nav bar · Footer pieces", "12:2925", "Nav and footer use the Auto logo color."],
  ["/figma/comp-light-preview.webp", "The same components in Light mode", "Light mode preview", "12:4249", "Every component works in Dark and Light."],
];

export default function ComponentsPage() {
  return (
    <>
      <PageHeader eyebrow="Build · 01" title="Components">
        <p>The building blocks for web, social and slides: buttons, tags, eyebrows, cards, stats, quotes, logo walls, nav and footer. All of them are bound to tokens, so Dark/Light switches for free.</p>
      </PageHeader>
      <Callout tone="draft">Button radius is a <strong>draft</strong>: pill today, sharp would match the cards (rule 18).</Callout>
      {ITEMS.map(([src, alt, cap, node, note]) => (
        <Section key={node} title={cap.split(" · ")[0]}>
          <p>{note}</p>
          <FigmaFigure src={src} alt={alt} caption={cap} node={node} />
        </Section>
      ))}
      <Section title="Rules">
        <Rules kind="do" items={["Use instances from page 06. Override text and the icon only.", "Text on blue and violet uses color/text/on-dark; on lime, yellow, pink, lilac and sage it uses color/text/on-light."]} />
        <Rules kind="dont" items={["Don't detach a component to restyle it. Ask for a new variant instead.", "Don't use real-looking customer logos from the Logo component: they're placeholders."]} />
      </Section>
    </>
  );
}
