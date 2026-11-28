import Link from "next/link";
import { PageHeader, Section, FigmaLink, Rules, Callout } from "@/components/ui";
import { ContrastChecker } from "@/components/ContrastChecker";
import { BRAND_COLORS, DNA_COLORS, primitives, semantic, colorDescriptions, primVar, cssVar } from "@/lib/tokens";
import { ratioOf } from "@/lib/contrast";

export const metadata = { title: "Color" };

const SEMANTIC_GROUPS: [string, string][] = [
  ["Backgrounds", "color/bg/"],
  ["Text", "color/text/"],
  ["Borders", "color/border/"],
  ["Accents", "color/accent/"],
  ["Grid, nodes and orbit", "color/(node|grid|orbit)"],
  ["Muted blocks", "color/block/"],
  ["Overlays", "color/overlay/"],
];
const ROLE: Record<string, string> = {
  "color/bg/canvas": "Page background", "color/bg/deep": "Deepest panels", "color/bg/surface": "Cards and panels", "color/bg/inverse": "Inverted blocks",
  "color/text/primary": "Headlines and body", "color/text/secondary": "Supporting text", "color/text/accent": "Accent text, links", "color/text/inverse": "Text on inverse",
  "color/border/default": "Dividers, card edges", "color/border/strong": "Inputs, outline buttons", "color/accent/primary": "Buttons, big lime fills",
};

const COMBOS: { name: string; bg: string; text: string; accent: string }[] = [
  { name: "Night", bg: "night/900", text: "brand/moonlight-white", accent: "brand/signal-mint" },
  { name: "Night 950", bg: "night/950", text: "brand/moonlight-white", accent: "brand/aurora-lime" },
  { name: "Lime field", bg: "brand/aurora-lime", text: "night/900", accent: "brand/neptune-blue" },
  { name: "Neptune field", bg: "brand/neptune-blue", text: "brand/moonlight-white", accent: "brand/aurora-lime" },
  { name: "Violet field", bg: "brand/nebula-violet", text: "brand/moonlight-white", accent: "brand/aurora-lime" },
  { name: "Moonlight", bg: "brand/moonlight-white", text: "night/900", accent: "brand/neptune-blue" },
  { name: "Solar", bg: "brand/solar-yellow", text: "night/900", accent: "brand/supernova-pink" },
  { name: "Sage paper", bg: "brand/moondust-sage", text: "night/900", accent: "brand/neptune-blue" },
];

export default function ColorPage() {
  return (
    <>
      <PageHeader eyebrow="Foundations · 02" title="Color">
        <p>Near-black base, a few bright pops, and small node colors from the Deck. Designers and code use the <strong>semantic tokens</strong> (bottom), which switch between Dark and Light mode. The brand names are for talking about color.</p>
      </PageHeader>

      <Section title="Palette" eyebrow="Brand colors">
        <div className="grid grid-4">
          {BRAND_COLORS.map((c) => (
            <div className="swatch" key={c.token}>
              <div className="swatch-chip" style={{ background: primVar(c.token), color: ratioOf(primitives["night/900"], primitives[c.token])! > 4.5 ? "var(--color-text-on-light)" : "var(--color-text-on-dark)" }}>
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
          <>Ratio (draft): about <strong>70% near-black, 20% supporting, 10% pop</strong>. Not every accent in one piece: pick one lead accent and one support.</>,
          <>Small accents (lines, markers, sparkles) use <code>color/accent/signal</code>: mint on dark, Neptune blue on light, so they stay visible.</>,
        ]} />
      </Section>

      <Section title="Style DNA colors" eyebrow="Nodes · lines · highlight · blocks">
        <p>Small marks from the brand Deck. They switch with Dark/Light mode like every other token. See <Link href="/style-dna/">Style DNA</Link> for how they come together.</p>
        <div className="grid grid-2">
          {DNA_COLORS.map((g) => (
            <div className="card" key={g.group}>
              <h3>{g.group}</h3>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--spacing-sm)" }}>
                {g.tokens.map((t) => (
                  <div key={t.token} style={{ display: "grid", gap: 4, justifyItems: "start" }}>
                    <span className="checker" style={{ width: 64, height: 40, display: "block", border: "var(--stroke-hairline) solid var(--color-border-default)", position: "relative" }}>
                      <span style={{ position: "absolute", inset: 0, background: cssVar(t.token) }} />
                    </span>
                    <span className="ts-caption">{t.name}</span>
                    <code className="muted" style={{ fontSize: 11 }}>{t.token}</code>
                  </div>
                ))}
              </div>
              <p>{g.note}</p>
            </div>
          ))}
        </div>
        <Rules kind="dont" items={["Mint text on white or light backgrounds: it fails contrast. On light, the highlight token turns Neptune blue by itself.", "Node colors as big fills, backgrounds or text."]} />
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
                  {Object.keys(semantic.dark).filter((k) => new RegExp("^" + prefix).test(k)).map((k) => (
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
