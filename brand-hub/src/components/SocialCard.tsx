"use client";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { toPng } from "html-to-image";
import { Logo } from "./Logo";
import { downloadDataUrl } from "@/lib/download";

// Cards use fixed brand primitives (not the Dark/Light semantic tokens), so an exported card
// looks the same whatever theme the Brand Hub is in.
const P = {
  deep: "var(--prim-night-900)",
  deep950: "var(--prim-night-950)",
  white: "var(--prim-brand-moonlight-white)",
  lilacGrey: "var(--prim-night-300)",
  line: "var(--prim-alpha-white-16)",
  lime: "var(--prim-brand-aurora-lime)",
  blue: "var(--prim-brand-neptune-blue)",
  pink: "var(--prim-brand-supernova-pink)",
  limeGlow: "var(--prim-alpha-lime-16)",
};

const SIZES = {
  linkedin: { w: 1200, h: 627, label: "LinkedIn / X 1200×627" },
  square: { w: 1080, h: 1080, label: "Square 1080×1080" },
} as const;
type SizeId = keyof typeof SIZES;

const TEMPLATES = [
  { id: "grid", label: "Grid-led", recipe: "SO-01" },
  { id: "stat", label: "Stat-led", recipe: "SO-04" },
  { id: "type", label: "Type-led (lime)", recipe: "SO-03" },
] as const;
type TplId = (typeof TEMPLATES)[number]["id"];

type Fields = { eyebrow: string; headline: string; support: string; stat: string; cta: string };

const mono: CSSProperties = { fontFamily: "'Space Mono', monospace", textTransform: "uppercase", letterSpacing: "0.1em" };
const sans: CSSProperties = { fontFamily: "var(--font-sans), 'Inter', sans-serif" };

// Social images get no CTA button (docs/dos-and-donts.md › Channel rules): the click is the post itself.
// The optional fact line (date · time · place · URL) renders as a small mono tag instead.
function FactTag({ children, dark }: { children: string; dark?: boolean }) {
  return (
    <span style={{ ...mono, display: "inline-block", padding: "10px 16px", fontSize: 20, lineHeight: 1, background: dark ? P.deep : P.lime, color: dark ? P.white : P.deep }}>
      {children}
    </span>
  );
}

function GridCard({ f, w, h }: { f: Fields; w: number; h: number }) {
  const cell = w === 1200 ? 75 : 135;
  const [first, ...rest] = f.headline.split(" ");
  const pad = w === 1200 ? 64 : 96;
  return (
    <div style={{ width: w, height: h, background: P.deep, position: "relative", overflow: "hidden", color: P.white, ...sans,
      backgroundImage: `linear-gradient(${P.line} 1px, transparent 1px), linear-gradient(90deg, ${P.line} 1px, transparent 1px)`, backgroundSize: `${cell}px ${cell}px` }}>
      <div style={{ position: "absolute", left: cell * (w === 1200 ? 12 : 6), top: cell * 1, width: cell, height: cell, background: P.lime }} />
      <div style={{ position: "absolute", left: cell * (w === 1200 ? 13 : 7), top: cell * 2, width: cell, height: cell, background: P.blue }} />
      <div style={{ position: "absolute", left: cell * (w === 1200 ? 14 : 6), top: cell * 3, width: cell, height: cell, background: P.pink }} />
      <div style={{ position: "absolute", left: pad, top: pad }}><Logo height={w === 1200 ? 34 : 44} mark={P.white} word={P.white} /></div>
      <div style={{ position: "absolute", left: pad, right: pad, bottom: pad, display: "grid", gap: w === 1200 ? 24 : 36 }}>
        <span style={{ ...mono, fontSize: w === 1200 ? 18 : 22, color: P.lime }}>{f.eyebrow}</span>
        <span style={{ fontSize: w === 1200 ? 72 : 96, fontWeight: 300, lineHeight: 1.02, letterSpacing: "-0.02em", maxWidth: w === 1200 ? 760 : 880 }}>
          <span style={{ color: P.lime }}>{first}</span> {rest.join(" ")}
        </span>
        {f.cta && <div><FactTag>{f.cta}</FactTag></div>}
      </div>
    </div>
  );
}

function StatCard({ f, w, h }: { f: Fields; w: number; h: number }) {
  const pad = w === 1200 ? 64 : 96;
  return (
    <div style={{ width: w, height: h, background: P.deep950, position: "relative", overflow: "hidden", color: P.white, ...sans }}>
      <div style={{ position: "absolute", right: -w * 0.18, top: -w * 0.22, width: w * 0.7, height: w * 0.7, borderRadius: "50%", background: `radial-gradient(circle, ${P.limeGlow}, transparent 68%)` }} />
      <div style={{ position: "absolute", right: pad, top: pad, width: 120, height: 120, borderRadius: "50%", background: P.lime }} />
      <div style={{ position: "absolute", right: pad - 60, top: pad + 40, width: 240, height: 44, borderRadius: "50%", border: `3px solid ${P.white}`, transform: "rotate(-14deg)" }} />
      <div style={{ position: "absolute", left: pad, top: pad }}><Logo height={w === 1200 ? 34 : 44} mark={P.white} word={P.white} /></div>
      <div style={{ position: "absolute", left: pad, right: pad, bottom: pad, display: "grid", gap: 20 }}>
        <span style={{ ...mono, fontSize: w === 1200 ? 18 : 22, color: P.lime }}>{f.eyebrow}</span>
        <span style={{ fontSize: w === 1200 ? 200 : 260, fontWeight: 300, lineHeight: 0.9, letterSpacing: "-0.04em", color: P.lime }}>{f.stat}</span>
        <div style={{ height: 3, background: P.lime, width: 120 }} />
        <span style={{ fontSize: w === 1200 ? 30 : 40, lineHeight: 1.25, maxWidth: 820 }}>{f.headline}</span>
        {f.support && <span style={{ fontSize: w === 1200 ? 20 : 26, color: P.lilacGrey }}>{f.support}</span>}
      </div>
    </div>
  );
}

function TypeCard({ f, w, h }: { f: Fields; w: number; h: number }) {
  const pad = w === 1200 ? 64 : 96;
  const words = f.headline.split(" ");
  const last = words.pop();
  return (
    <div style={{ width: w, height: h, background: P.lime, position: "relative", overflow: "hidden", color: P.deep, ...sans }}>
      <div style={{ position: "absolute", left: pad, top: pad, right: pad, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <Logo height={w === 1200 ? 34 : 44} mark={P.deep} word={P.deep} />
        <span style={{ ...mono, fontSize: w === 1200 ? 18 : 22 }}>{f.eyebrow}</span>
      </div>
      <div style={{ position: "absolute", left: pad, right: pad, bottom: pad, display: "grid", gap: w === 1200 ? 24 : 40 }}>
        <span style={{ fontSize: w === 1200 ? 96 : 128, fontWeight: 600, lineHeight: 0.98, letterSpacing: "-0.03em" }}>
          {words.join(" ")} <span style={{ color: P.blue }}>{last}</span>
        </span>
        <div style={{ height: 2, background: P.deep }} />
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 24 }}>
          <span style={{ fontSize: w === 1200 ? 24 : 30, lineHeight: 1.35, maxWidth: 640 }}>{f.support}</span>
          {f.cta && <FactTag dark>{f.cta}</FactTag>}
        </div>
      </div>
      {/* pixel blocks */}
      {[0, 1, 2].map((i) => (
        <div key={i} style={{ position: "absolute", right: pad + i * 28, top: h * 0.32 - i * 28, width: 28, height: 28, background: P.deep }} />
      ))}
    </div>
  );
}

const DEFAULTS: Record<TplId, Fields> = {
  grid: { eyebrow: "Temporal Cloud", headline: "Reliable by design. Durable by default.", support: "", stat: "", cta: "" },
  stat: { eyebrow: "Customer story · placeholder", headline: "fewer failed payments after moving checkout to Temporal", support: "Replace with an approved, sourced number.", stat: "92%", cta: "" },
  type: { eyebrow: "Replay 2026", headline: "Code that never forgets", support: "The durable execution conference. Call for papers is open.", stat: "", cta: "" },
};

export function SocialCard() {
  const [tpl, setTpl] = useState<TplId>("grid");
  const [size, setSize] = useState<SizeId>("linkedin");
  const [fields, setFields] = useState<Record<TplId, Fields>>(DEFAULTS);
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState<string | null>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const wrapRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(0.5);
  const { w, h } = SIZES[size];
  const f = fields[tpl];
  const set = (k: keyof Fields, v: string) => setFields((s) => ({ ...s, [tpl]: { ...s[tpl], [k]: v } }));

  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return;
    const ro = new ResizeObserver(() => setScale(Math.min(1, el.clientWidth / w)));
    ro.observe(el);
    return () => ro.disconnect();
  }, [w]);

  async function exportPng() {
    if (!cardRef.current) return;
    setBusy(true); setErr(null);
    try {
      const url = await toPng(cardRef.current, { width: w, height: h, pixelRatio: 1, cacheBust: true });
      downloadDataUrl(url, `temporal-${tpl}-${w}x${h}.png`);
    } catch (e) {
      setErr("Export failed. Try again, or use a different browser. " + (e instanceof Error ? e.message : ""));
    } finally { setBusy(false); }
  }

  const Card = tpl === "grid" ? GridCard : tpl === "stat" ? StatCard : TypeCard;
  const show = { eyebrow: true, headline: true, support: tpl !== "grid", stat: tpl === "stat", cta: tpl !== "stat" };

  return (
    <div className="tool">
      <div className="tool-controls">
        <fieldset className="field"><legend>Template</legend>
          <div className="seg">{TEMPLATES.map((t) => <label key={t.id}><input type="radio" name="tpl" checked={tpl === t.id} onChange={() => setTpl(t.id)} /><span>{t.label}</span></label>)}</div>
        </fieldset>
        <fieldset className="field"><legend>Size</legend>
          <div className="seg">{(Object.keys(SIZES) as SizeId[]).map((s) => <label key={s}><input type="radio" name="size" checked={size === s} onChange={() => setSize(s)} /><span>{SIZES[s].label}</span></label>)}</div>
        </fieldset>
        {show.eyebrow && <label className="field"><span>Eyebrow</span><input className="input" value={f.eyebrow} maxLength={40} onChange={(e) => set("eyebrow", e.target.value)} /></label>}
        {show.stat && <label className="field"><span>Stat</span><input className="input" value={f.stat} maxLength={6} onChange={(e) => set("stat", e.target.value)} /></label>}
        {show.headline && <label className="field"><span>Headline {tpl === "grid" ? "(first word turns lime)" : tpl === "type" ? "(last word turns blue)" : ""}</span><textarea className="input" value={f.headline} maxLength={70} onChange={(e) => set("headline", e.target.value)} /></label>}
        {show.support && <label className="field"><span>Support line</span><input className="input" value={f.support} maxLength={90} onChange={(e) => set("support", e.target.value)} /></label>}
        {show.cta && <label className="field"><span>Fact line, optional (date · place · URL). No buttons on social: the CTA goes in the post copy.</span><input className="input" value={f.cta} maxLength={48} placeholder="e.g. Mar 12 · 10:00 PT · temporal.io/replay" onChange={(e) => set("cta", e.target.value)} /></label>}
        <div className="btn-row">
          <button className="btn btn-primary" onClick={exportPng} disabled={busy}>{busy ? "Exporting…" : "Download PNG"}</button>
          <button className="btn btn-secondary" onClick={() => setFields((s) => ({ ...s, [tpl]: DEFAULTS[tpl] }))}>Reset</button>
        </div>
        {err && <p className="callout callout-missing ts-body-s" role="alert">{err}</p>}
        <p className="ts-caption muted">Based on recipe {TEMPLATES.find((t) => t.id === tpl)!.recipe}. Text limits keep it inside the layout. Numbers and customer claims must be approved before posting.</p>
      </div>
      <div className="tool-preview" ref={wrapRef}>
        <div style={{ width: w * scale, height: h * scale, overflow: "hidden", border: "var(--stroke-hairline) solid var(--color-border-default)" }}>
          <div style={{ transform: `scale(${scale})`, transformOrigin: "top left", width: w, height: h }}>
            <div ref={cardRef}><Card f={f} w={w} h={h} /></div>
          </div>
        </div>
        <p className="ts-body-s muted">Preview at {Math.round(scale * 100)}%. Export is {w} × {h} px.</p>
      </div>
    </div>
  );
}
