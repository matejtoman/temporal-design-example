import { PageHeader, Section, FigmaLink, Rules, Callout } from "@/components/ui";
import { ContrastChecker } from "@/components/ContrastChecker";
import { BRAND_COLORS, primitives, semantic, colorDescriptions, primVar } from "@/lib/tokens";
import { ratioOf } from "@/lib/contrast";

export const metadata = { title: "Color" };

const SEMANTIC_GROUPS: [string, string][] = [
  ["Backgrounds", "color/bg/"],
  ["Text", "color/text/"],
  ["Borders", "color/border/"],
  ["Accents", "color/accent/"],
  ["Overlays", "color/overlay/"],
];
const ROLE: Record<string, string> = {
  "color/bg/canvas": "Page background", "color/bg/deep": "Deepest panels", "color/bg/surface": "Cards and panels", "color/bg/inverse": "Inverted blocks",
  "color/text/primary": "Headlines and body", "color/text/secondary": "Supporting text", "color/text/accent": "Accent text, links", "color/text/inverse": "Text on inverse",
  "color/border/default": "Dividers, card edges", "color/border/strong": "Inputs, outline buttons", "color/accent/primary": "Buttons, big lime fills",
};

const COMBOS: { name: string; bg: string; text: string; accent: string }[] = [
  { name: "Deep space", bg: "brand/deep-space", text: "brand/moonlight-white", accent: "brand/aurora-lime" },
  { name: "Space 950", bg: "space/950", text: "brand/moonlight-white", accent: "brand/supernova-pink" },
  { name: "Lime field", bg: "brand/aurora-lime", text: "brand/deep-space", accent: "brand/neptune-blue" },
  { name: "Neptune field", bg: "brand/neptune-blue", text: "brand/moonlight-white", accent: "brand/aurora-lime" },
  { name: "Violet field", bg: "brand/nebula-violet", text: "brand/moonlight-white", accent: "brand/aurora-lime" },
  { name: "Moonlight", bg: "brand/moonlight-white", text: "brand/deep-space", accent: "brand/neptune-blue" },
  { name: "Solar", bg: "brand/solar-yellow", text: "brand/deep-space", accent: "brand/supernova-pink" },
  { name: "Sage paper", bg: "brand/moondust-sage", text: "brand/deep-space", accent: "brand/neptune-blue" },
];

export default function ColorPage() {
  return (
    <>
      <PageHeader eyebrow="Foundations · 02" title="Color">
        <p>Deep space base, bright pop accents. Designers and code use the <strong>semantic tokens</strong> (bottom), which switch between Dark and Light mode. The brand names are for talking about color.</p>
      </PageHeader>

      <Section title="Palette" eyebrow="Brand colors">
        <div className="grid grid-4">
          {BRAND_COLORS.map((c) => (
            <div className="swatch" key={c.token}>
              <div className="swatch-chip" style={{ background: primVar(c.token), color: ratioOf(primitives["brand/deep-space"], primitives[c.token])! > 4.5 ? "var(--color-text-on-light)" : "var(--color-text-on-dark)" }}>
                {primitives[c.token]}
              </div>
              <div className="swatch-meta">
                <strong>{c.name}</strong>
                <code>{c.token}</code>
                <span className="ts-caption muted">{c.role}</span>
              </div>
            </div>
          ))}
        </div>
        <Rules kind="note" items={[
          <>Ratio (draft): about <strong>70% deep space, 20% supporting, 10% pop</strong>. Not every accent in one piece: pick one lead accent and one support.</>,
          <>Small accents (lines, markers, sparkles) use <code>color/accent/signal</code>: lime on dark, Neptune blue on light, so they stay visible.</>,
        ]} />
      </Section>

      <Section title="Approved combinations" eyebrow="Background · text · accent">
        <div className="grid grid-4">
          {COMBOS.map((c) => {
            const r = ratioOf(primitives[c.text], primitives[c.bg])!;
            return (
              <div key={c.name} className="swatch">
                <div style={{ background: primVar(c.bg), color: primVar(c.text), padding: "var(--spacing-lg)", minHeight: 150, display: "grid", alignContent: "space-between", gap: "var(--spacing-sm)" }}>
                  <span className="ts-eyebrow-s" style={{ display: "flex", gap: 8, alignItems: "center" }}>
                    <span style={{ width: 10, height: 10, background: primVar(c.accent), display: "inline-block" }} /> {c.name}
                  </span>
                  <span className="ts-headline-h4">Keeps running.</span>
                </div>
                <div className="swatch-meta"><code>text {r.toFixed(1)} : 1</code></div>
              </div>
            );
          })}
        </div>
        <Rules kind="dont" items={[
          "Neptune Blue text on any dark background (2.3–2.9 : 1).",
          "Dark text on Neptune Blue (2.6 : 1). Use white (color/text/on-dark) on blue and violet.",
          "Lime, yellow, lilac, sage, pink or orange text on Moonlight White.",
          "One pop color on another (lime on yellow, pink on lilac…).",
        ]} />
      </Section>

      <Section title="Contrast checker" eyebrow="WCAG 2.2" id="contrast">
        <p>Same math as the Figma Contrast Check plugin. Pick tokens or paste any hex.</p>
        <ContrastChecker />
      </Section>

      <Section title="Semantic tokens" eyebrow="Dark / Light">
        <Callout>These come straight from <code>tokens/tokens.json</code> (exported from Figma variables). Code uses the CSS variable; Figma uses the variable of the same name. <FigmaLink node="16:6221" /></Callout>
        {SEMANTIC_GROUPS.map(([label, prefix]) => (
          <div key={prefix} style={{ display: "grid", gap: "var(--spacing-sm)" }}>
            <h3 className="ts-headline-h4">{label}</h3>
            <div className="table-wrap">
              <table className="table">
                <thead><tr><th>Token</th><th>Dark</th><th>Light</th><th>Use for</th></tr></thead>
                <tbody>
                  {Object.keys(semantic.dark).filter((k) => k.startsWith(prefix)).map((k) => (
                    <tr key={k}>
                      <td><code>{k}</code><br /><code className="muted" style={{ fontSize: 11 }}>--{k.replace(/\//g, "-")}</code></td>
                      <td><span className="mini-swatch checker" style={{ backgroundColor: semantic.dark[k] }} /> <code className="muted">{semantic.dark[k]}</code></td>
                      <td><span className="mini-swatch checker" style={{ backgroundColor: semantic.light[k] }} /> <code className="muted">{semantic.light[k]}</code></td>
                      <td className="muted">{colorDescriptions[k] ?? ROLE[k] ?? ""}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        ))}
      </Section>
    </>
  );
}
