import { PageHeader, Section, FigmaFigure, Rules, Callout } from "@/components/ui";
import { PAGES } from "@/lib/figma";

export const metadata = { title: "Grids" };

const GRIDS = [
  ["Wormhole tunnel", "Launches, big moments. Preferred spatial grid. Dark only."], ["Gravity well", "Pull focus to one product or stat."],
  ["Polar orbit", "Circular, orbit-led compositions."], ["Time rings", "Time, history, durability stories."],
  ["Horizon plane", "Perspective floors for events and webinars."], ["Constellation map", "Connected nodes. Dark only."],
];

export default function GridsPage() {
  return (
    <>
      <PageHeader eyebrow="Foundations · 04" title="Grids">
        <p>Two kinds of grid. <strong>Layout grids</strong> keep things aligned. <strong>Expressive grids</strong> are graphics that give a piece its structure and its space feel. Prefer the <strong>spatial grids</strong>: Wormhole tunnel first, then Gravity well, Polar orbit and Time rings. The flat Grid/Node field is no longer the default; keep it for the Deck-cover &quot;grid-led&quot; look.</p>
      </PageHeader>

      <Section title="Grid/Node field" eyebrow="Deck cover look">
        <p>The Deck cover grid: hairline lines with big cells on the right 60%, scattered teal, yellow, pink and orange nodes, white crosshairs and one white marker. Scale it uniformly and right-align it; text sits in the clear left side.</p>
        <FigmaFigure src="/figma/grid-node-field.webp" alt="Grid/Node field: thin grid on the right with scattered colored nodes" caption="Grid/Node field (page 02)" node="39:3206" />
      </Section>

      <Section title="Layout grids" eyebrow="Margins and columns">
        <div className="table-wrap">
          <table className="table">
            <thead><tr><th>Format</th><th>Columns</th><th>Margin</th><th>Gutter</th><th>Figma frame</th></tr></thead>
            <tbody>
              {[["Web 1440", "12", "96", "24", "Layout/Web 1440"], ["Web mobile 390", "4", "24", "16", "—"], ["Slides 1920", "12", "128", "32", "Layout/Slides 1920"], ["Social 1080", "6", "64", "24", "Layout/Social 1080"], ["Story 1080×1920", "6", "64 + 250 safe top/bottom", "24", "Layout/Social story"], ["LinkedIn 1200×627", "12", "48", "24", "Layout/LinkedIn 1200x627"]].map((r) => (
                <tr key={r[0]}>{r.map((c, i) => <td key={i} className={i ? "muted" : ""}>{c}</td>)}</tr>
              ))}
            </tbody>
          </table>
        </div>
        <Callout tone="draft">Margins (96 web / 128 slides / 64 social) are a <strong>draft</strong> waiting for a team decision.</Callout>
      </Section>

      <Section title="Expressive grids" eyebrow="6 components">
        <FigmaFigure src="/figma/grids-overview.webp" alt="Overview of the seven grid components: the node field and six expressive grids" caption="Grid / 00 Overview (page 02)" node="12:11781" />
        <div className="grid grid-3">
          {GRIDS.map(([n, d]) => <div className="card" key={n}><h3>Grid/{n}</h3><p>{d}</p></div>)}
        </div>
        <FigmaFigure src="/figma/grids-components.webp" alt="The seven grid components at 1440×810" caption="Grid / 00 Components: the 7 masters" node="12:4652" />
        <FigmaFigure src="/figma/grids-options.webp" alt="Grid options: highlight colours (lilac, sage, blue, subtle white) and grids with Nodes off" caption="Grid / 00b Highlight colours & node options" node="173:437" />
      </Section>

      <Section title="Rules">
        <Rules kind="do" items={[
          "Use one expressive grid per piece. Let it run off the edge or crop it into a circle, arch or band.",
          "Lines use color/grid/line, nodes color/node/*, orbits color/orbit. No lime in grids.",
          "Cover one side of the canvas, not everything. Nodes are optional: every Grid/* has a Nodes property (default on), and Nodes off is often right, especially behind text. When on, not every intersection gets a node; teal is the most common.",
          "Prefer the spatial grids (Wormhole tunnel, Gravity well, Polar orbit, Time rings) over the flat Node field.",
          "Make the orbit large and cropped by the canvas edge, seen from the side, never a small complete ellipse. Its highlight can be any accent token (lilac, sage, blue, violet, pink default) or a subtle white (color/border/strong), one colour per asset.",
          "Put a full-canvas grid in a clipping frame named Grid · clear of logo that starts below (or ends above) the logo's clear space.",
          "Snap headlines, CTAs and filled cells to the grid lines.",
        ]} />
        <Rules kind="dont" items={[
          "Don't use Constellation map or Wormhole tunnel on light backgrounds: the stars wash out.",
          "Don't use golden-ratio, golden-spiral, Fibonacci or isometric grids, or any other spiral grid. They were retired on 2026-11-28 (Grid/Golden spiral, Fibonacci modular, Isometric depth, Galaxy spiral).",
          "Keep grid lines and nodes out of the logo's clear space, and keep orbits and nodes off text boxes (only the hairlines may run behind text).",
          "Don't stack two expressive grids, or put text on the busiest part of one without a scrim.",
        ]} />
        <p><a className="figma-link ts-eyebrow-s" href={`https://www.figma.com/design/GnCOLptVmEvva3lS6BU3rT/Temporal-Design-System?node-id=${PAGES.grids.replace(":", "-")}`} target="_blank" rel="noreferrer">Open page 02 Grid exploration ↗</a></p>
      </Section>
    </>
  );
}
