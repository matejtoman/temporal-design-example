"use client";
import { useState } from "react";
import { primitives, semantic } from "@/lib/tokens";
import { ratioOf, parseHex } from "@/lib/contrast";

const OPTIONS = [
  ...Object.keys(primitives).filter((k) => !k.startsWith("alpha/")).map((k) => ({ id: k, label: k, value: primitives[k] })),
];

function Pick({ label, value, onChange }: { label: string; value: string; onChange: (v: string) => void }) {
  const match = OPTIONS.find((o) => o.value.toUpperCase() === value.toUpperCase());
  return (
    <div className="field">
      <span>{label}</span>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 120px", gap: "var(--spacing-xs)" }}>
        <select className="input" value={match?.value ?? ""} onChange={(e) => onChange(e.target.value)} aria-label={`${label} token`}>
          {!match && <option value="">Custom</option>}
          {OPTIONS.map((o) => <option key={o.id} value={o.value}>{o.label}</option>)}
        </select>
        <input className="input mono" value={value} onChange={(e) => onChange(e.target.value)} aria-label={`${label} hex`} spellCheck={false} />
      </div>
    </div>
  );
}

function Verdict({ ok, label }: { ok: boolean; label: string }) {
  return (
    <div style={{ display: "flex", justifyContent: "space-between", gap: "var(--spacing-sm)", alignItems: "center" }}>
      <span className="ts-body-s">{label}</span>
      <span className={`chip ${ok ? "chip-pass" : "chip-fail"}`}>{ok ? "Pass ✓" : "Fail ✕"}</span>
    </div>
  );
}

export function ContrastChecker() {
  const [fg, setFg] = useState(semantic.dark["color/accent/primary"]);
  const [bg, setBg] = useState(semantic.dark["color/bg/canvas"]);
  const r = ratioOf(fg, bg);
  const valid = r !== null && parseHex(bg)?.a === 1;
  return (
    <div className="tool tool-wide">
      <div className="tool-controls">
        <Pick label="Text / mark color" value={fg} onChange={setFg} />
        <Pick label="Background" value={bg} onChange={setBg} />
        <button className="btn btn-secondary" onClick={() => { setFg(bg); setBg(fg); }}>Swap ⇅</button>
      </div>
      <div className="tool-preview">
        <div style={{ background: valid ? bg : undefined, color: valid ? fg : undefined, padding: "var(--spacing-xl)", border: "var(--stroke-hairline) solid var(--color-border-default)", display: "grid", gap: "var(--spacing-sm)" }}>
          <span className="ts-headline-h3">Durable execution</span>
          <span className="ts-body-m">Body text at 18 px. Your code keeps running, even when everything fails.</span>
          <span className="ts-eyebrow-s">Eyebrow · 12 px</span>
        </div>
        {valid ? (
          <div className="panel" style={{ display: "grid", gap: "var(--spacing-sm)" }}>
            <div className="ts-headline-h2" style={{ fontSize: 48 }} aria-live="polite">{r!.toFixed(2)} : 1</div>
            <Verdict ok={r! >= 4.5} label="AA · normal text (under 24 px)" />
            <Verdict ok={r! >= 3} label="AA · large text (24 px+, 18.66 px bold) and icons, borders, chart marks" />
            <Verdict ok={r! >= 7} label="AAA · normal text" />
            <Verdict ok={r! >= 4.5} label="AAA · large text" />
          </div>
        ) : (
          <p className="callout callout-missing">Enter valid hex values (background must be opaque).</p>
        )}
      </div>
    </div>
  );
}
