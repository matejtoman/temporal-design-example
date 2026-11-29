import { PageHeader, Section, FigmaFigure, Rules, Callout } from "@/components/ui";
import { DnaStage, Hl } from "@/components/DnaStage";

export const metadata = { title: "Style DNA" };

const MOVES: { n: string; t: string; d: React.ReactNode; swatch?: string }[] = [
  { n: "01", t: "Near-black base", d: <>Backgrounds are a neutral near-black (<code>color/bg/canvas</code>), not navy. Deep Space blue is a palette color, never a background.</>, swatch: "var(--prim-night-900)" },
  { n: "02", t: "A real starfield", d: <>Atmosphere comes from imagery: the Deck starfield photo over the black, plus an engraved asteroid or a shooting star. Vary the sky per asset with the Starfield versions and Space background tones. Use <code>Atmosphere/*</code> in Figma.</> },
  { n: "03", t: "Thin node grid", d: <>Hairline grid lines (<code>color/grid/line</code>) with big cells, covering one side, not everything. Small squares on some intersections in teal, yellow, pink and orange; teal most often.</>, swatch: "var(--color-node-teal)" },
  { n: "04", t: "One orbit", d: <>A single thin arc (<code>color/orbit</code>, pink by default), large and cropped by the canvas edge so it is seen from the side, sweeps across the composition, sometimes with a small white square riding on it.</>, swatch: "var(--color-orbit)" },
  { n: "05", t: "Grain on the background", d: <>A <code>Texture/Grain</code> layer covers the background of every asset (Dark or Light variant), under the content, so cards and text boxes stay clean. It is deliberately subtle (toned down on 2026-11-28); without it the piece looks flat and digital, with too much it looks dirty.</> },
  { n: "06", t: "One highlighted word", d: <>Light, big headlines in near-white with <strong>one</strong> word picked out: mint text, or a lime box with dark text.</>, swatch: "var(--color-accent-highlight)" },
  { n: "07", t: "Holographic light", d: <>Light mode is not flat white: a pale base with the holographic image at 40%, a soft glow, and pixel blocks along the edges.</> },
  { n: "08", t: "Pixel blocks and glows", d: <>Stepped bars in muted slate, violet and rose with one or two pops. One soft corner glow (pink → orange → yellow, or teal), partly off-canvas.</>, swatch: "var(--color-block-violet)" },
];

const REGISTERS: [string, string, string][] = [
  ["Use for", "Product, platform and solution marketing, webinars, case studies, one-pagers, sales, ads, press, the web", "Meetups, Replay and developer events, OSS and contributors, hackathons, community newsletters and social, DevRel content, swag"],
  ["Feel", "Calm, confident, precise", "Fun, whimsical, bold. Still Temporal"],
  ["Colour", "70 / 20 / 10, one accent per asset", "Same palette, no new colours. Up to three pops, about 60 / 25 / 15 (draft)"],
  ["Accents", "One highlighted word, one or two glows, small pixel blocks", "Bigger highlight boxes, pixel blocks up to 2×, two stronger glows (draft)"],
  ["Composition", "On the grid, straight, one focal point, a calm third", "Collage-led, overlaps, tilts of 3–8° (draft), tape and tickets"],
  ["Signature traits", "The Deck moves only; Pixel blocks stepped bars", "8-bit pixel rings, brackets and chevrons, colour-stripe barcodes, dot-matrix squares, tilted photo cards on a glowing orbit, mono labels like REPL >> (Community only)"],
  ["Ziggy", "Never", "Allowed, only here, approved renders only (04 · 11 Ziggy)"],
];

export default function StyleDnaPage() {
  return (
    <>
      <PageHeader eyebrow="Start · 02" title="Style DNA">
        <p>What makes an asset look like Temporal, measured from the brand Deck. If a piece has these eight moves, it reads as Cosmic Pop. If it misses them, it reads as generic &ldquo;space tech&rdquo;. The moves come in two registers: Enterprise (the default) and Community / DevRel.</p>
      </PageHeader>

      <DnaStage minHeight={420}>
        <p className="ts-eyebrow-s muted">Live example · built from tokens</p>
        <h2 className="ts-headline-h1" style={{ fontSize: "clamp(36px, 5vw, 72px)" }}>Never lose a <Hl box>workflow</Hl> again.</h2>
        <p className="ts-body-m muted">Switch the Hub to Light mode to see the holographic version.</p>
      </DnaStage>

      <Section title="The eight moves" eyebrow="Checklist">
        <div className="grid grid-2">
          {MOVES.map((m) => (
            <div className="card" key={m.n} style={{ gridTemplateColumns: "auto 1fr", columnGap: "var(--spacing-md)" }}>
              <span className="ts-mono-code muted" style={{ gridRow: "span 2" }}>{m.n}</span>
              <h3 style={{ display: "flex", alignItems: "center", gap: 10 }}>{m.swatch && <span style={{ width: 10, height: 10, background: m.swatch, display: "inline-block", outline: "var(--stroke-hairline) solid var(--color-border-strong)" }} />}{m.t}</h3>
              <p>{m.d}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section title="Color jobs" eyebrow="Who does what">
        <Rules kind="note" items={[
          <><strong>Lime</strong> = buttons, tags and the highlight box. Not for grids or small decoration.</>,
          <><strong>Blue</strong> = category tags (Webinar, Engineering). <strong>Mint</strong> = the highlighted word on dark.</>,
          <><strong>Node colors</strong> (teal, yellow, pink, orange) stay small and scattered. Never big fills.</>,
          <>Labels: small uppercase Space Mono in grey. Supporting copy: grey, regular, short.</>,
        ]} />
      </Section>

      <Section title="Two registers" eyebrow="Enterprise vs Community / DevRel" id="registers">
        <p className="ts-body-m muted">Same space world, same palette. Enterprise is the default. Community / DevRel assets (meetups, Replay, open source, contributor and developer programmes) can be more fun, whimsical, colourful and bold. Ziggy, the mascot, appears only there. Decided 2026-11-28; limits marked draft still need sign-off.</p>
        <div className="table-wrap">
          <table className="table">
            <thead><tr><th scope="col"></th><th scope="col">Enterprise (default)</th><th scope="col">Community / DevRel</th></tr></thead>
            <tbody>
              {REGISTERS.map(([k, e, c]) => (<tr key={k}><th scope="row">{k}</th><td>{e}</td><td>{c}</td></tr>))}
            </tbody>
          </table>
        </div>
        <Rules kind="note" items={[
          <><strong>Same in both:</strong> one space world, brand colours through tokens only, logo, type and Ziggy protection, one message, the channel CTA rules, grain under the content, WCAG 2.2 AA.</>,
          <><strong>How to pick:</strong> developers as a community (an event, a meetup, open source, contributors, DevRel) → Community / DevRel. Buyers, teams and organisations (product, platform, sales, press) → Enterprise. If unsure, Enterprise.</>,
          <>Community <em>can</em> be louder; it doesn&rsquo;t have to be. Enterprise never borrows the Community moves, and never uses Ziggy.</>,
        ]} />
        <Rules kind="dont" items={[
          "Ziggy in an Enterprise asset (the asset lint flags it).",
          "8-bit pixel shapes or colour-stripe barcodes in an Enterprise asset: they belong to Community / DevRel.",
          "Redrawn, AI-generated, cut-out or grain-treated Ziggy: approved renders only (04 Foundations · 11 Ziggy).",
          "New colours or off-palette gradients to make a Community piece \"pop\".",
        ]} />
        <Callout>Example pair in Figma: <code>08 Applications › 05 Registers</code> (node <code>111:2009</code>), recipes RG-01 and RG-02. Full note: <code>04 Foundations › 10 Brand registers</code>.</Callout>
      </Section>

      <Section title="Don'ts">
        <Rules kind="dont" items={[
          "Blue-black or navy backgrounds.",
          "Flat, vector-only scenes with no starfield or photo.",
          "Lime everywhere: it is for the CTA and one highlight.",
          "Thick or bright grid lines, or a node on every intersection.",
          "Missing grain, or heavy dirty grain.",
          "Golden spirals, Fibonacci grids and isometric cubes (retired 2026-11-28).",
          "Any graphic element behind the logo, inside its clear space, or behind a line of text.",
          "Centered stock layouts with no grid, orbit or imagery.",
        ]} />
      </Section>

      <Section title="Reference builds" eyebrow="From Figma">
        <Callout>Source: <code>docs/style-dna.md</code> in the repo, measured from the Deck (Figma page 01, frame 5:503).</Callout>
        <FigmaFigure src="/figma/linkedin-cover-test.webp" alt="LinkedIn cover style test built to match the Deck: near-black, starfield, node grid, orbit, highlighted word" caption="LinkedIn cover 1584×396 · style test (Deck-faithful)" node="33:2452" />
        <div className="grid grid-2">
          <FigmaFigure src="/figma/gfx-usage-dark.webp" alt="Dark usage composition in the Deck cover style" caption="Usage · Dark (Deck cover)" node="12:5738" />
          <FigmaFigure src="/figma/gfx-usage-light.webp" alt="Light usage composition with holographic light" caption="Usage · Light (Deck social)" node="12:5839" />
        </div>
        <FigmaFigure src="/figma/grid-node-field.webp" alt="Grid/Node field: thin grid on the right with scattered colored nodes and crosshairs" caption="Grid/Node field: the Deck cover grid" node="39:3206" />
      </Section>
    </>
  );
}
