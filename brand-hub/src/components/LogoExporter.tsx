"use client";
import { useMemo, useState } from "react";
import type { LogoType } from "@/data/logo";
import { buildLogoSvg } from "@/lib/logo-svg";
import { downloadBlob, downloadText, svgToPng } from "@/lib/download";
import { primitives } from "@/lib/tokens";
import { ratioOf } from "@/lib/contrast";

const COLORWAYS = [
  { id: "on-dark", label: "On dark (white)", mark: "brand/moonlight-white", word: "brand/moonlight-white" },
  { id: "on-light", label: "On light (deep space)", mark: "brand/deep-space", word: "brand/deep-space" },
  { id: "accent", label: "Accent (lime mark)", mark: "brand/aurora-lime", word: "brand/moonlight-white" },
];
const BACKGROUNDS = [
  { id: "none", label: "Transparent", token: null },
  { id: "deep", label: "Deep Space", token: "brand/deep-space" },
  { id: "950", label: "Space 950", token: "space/950" },
  { id: "white", label: "Moonlight White", token: "brand/moonlight-white" },
  { id: "lime", label: "Aurora Lime", token: "brand/aurora-lime" },
  { id: "blue", label: "Neptune Blue", token: "brand/neptune-blue" },
  { id: "violet", label: "Nebula Violet", token: "brand/nebula-violet" },
  { id: "sage", label: "Moondust Sage", token: "brand/moondust-sage" },
];
const RATIOS = [
  { id: "fit", label: "Fit to logo", r: null },
  { id: "1:1", label: "1:1 square (avatars)", r: 1 },
  { id: "16:9", label: "16:9", r: 16 / 9 },
  { id: "1.91:1", label: "1.91:1 (link cards)", r: 1.91 },
  { id: "4:1", label: "4:1 (banners)", r: 4 },
  { id: "3:1", label: "3:1 (partner pages)", r: 3 },
];

export function LogoExporter() {
  const [type, setType] = useState<LogoType>("full");
  const [colorway, setColorway] = useState("on-dark");
  const [bg, setBg] = useState("deep");
  const [ratio, setRatio] = useState("fit");
  const [width, setWidth] = useState(1200);
  const [padding, setPadding] = useState(0.5);

  const cw = COLORWAYS.find((c) => c.id === colorway)!;
  const b = BACKGROUNDS.find((x) => x.id === bg)!;
  const rt = RATIOS.find((x) => x.id === ratio)!;
  const { svg, width: w, height: h } = useMemo(() => {
    const vbRatio = type === "full" ? (173 + padding * 86) / (43 + padding * 86) : (44 + padding * 86) / (43 + padding * 86);
    const height = Math.round(width / (rt.r ?? vbRatio));
    return buildLogoSvg({ type, mark: primitives[cw.mark], word: primitives[cw.word], width, height, padding, background: b.token ? primitives[b.token] : null });
  }, [type, cw, b, rt, width, padding]);

  const contrast = b.token ? ratioOf(primitives[cw.id === "accent" ? cw.word : cw.mark], primitives[b.token]) : null;
  const name = `temporal-${type === "full" ? "logo" : "mark"}-${colorway}-${bg}-${w}x${h}`;
  const dataUrl = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;

  return (
    <div className="tool">
      <div className="tool-controls">
        <fieldset className="field"><legend>Logo</legend>
          <div className="seg">
            {(["full", "mark"] as const).map((t) => (
              <label key={t}><input type="radio" name="type" checked={type === t} onChange={() => setType(t)} /><span>{t === "full" ? "Full logo" : "Mark only"}</span></label>
            ))}
          </div>
        </fieldset>
        <label className="field"><span>Color</span>
          <select className="input" value={colorway} onChange={(e) => setColorway(e.target.value)}>
            {COLORWAYS.map((c) => <option key={c.id} value={c.id}>{c.label}</option>)}
          </select>
        </label>
        <label className="field"><span>Background</span>
          <select className="input" value={bg} onChange={(e) => setBg(e.target.value)}>
            {BACKGROUNDS.map((c) => <option key={c.id} value={c.id}>{c.label}</option>)}
          </select>
        </label>
        <label className="field"><span>Aspect ratio</span>
          <select className="input" value={ratio} onChange={(e) => setRatio(e.target.value)}>
            {RATIOS.map((c) => <option key={c.id} value={c.id}>{c.label}</option>)}
          </select>
        </label>
        <label className="field"><span>Width: {width} px</span>
          <input type="range" min={64} max={4000} step={8} value={width} onChange={(e) => setWidth(+e.target.value)} />
        </label>
        <label className="field"><span>Clear space: {padding}× mark height</span>
          <input type="range" min={0} max={2} step={0.25} value={padding} onChange={(e) => setPadding(+e.target.value)} />
        </label>
        <div className="btn-row">
          <button className="btn btn-primary" onClick={async () => downloadBlob(await svgToPng(svg, w, h), `${name}.png`)}>Download PNG</button>
          <button className="btn btn-secondary" onClick={() => downloadText(svg, `${name}.svg`)}>Download SVG</button>
        </div>
      </div>
      <div className="tool-preview">
        <div className="checker" style={{ border: "var(--stroke-hairline) solid var(--color-border-default)", padding: "var(--spacing-md)", display: "flex", justifyContent: "center" }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={dataUrl} alt="Logo export preview" style={{ maxWidth: "100%", maxHeight: 420, width: "auto", height: "auto" }} />
        </div>
        <p className="ts-body-s muted">{w} × {h} px{b.token ? "" : " · transparent background (checkerboard is only the preview)"}</p>
        {contrast !== null && contrast < 3 && (
          <div className="callout callout-missing ts-body-s"><strong>Low contrast ({contrast.toFixed(1)} : 1).</strong> The logo needs at least 3 : 1 against its background. Try a different color or background.</div>
        )}
        {colorway === "accent" && b.token && !["deep", "950"].includes(bg) && (
          <div className="callout callout-draft ts-body-s">The Accent (lime mark) version is meant for Deep Space backgrounds only.</div>
        )}
      </div>
    </div>
  );
}
