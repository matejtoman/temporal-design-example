"use client";
import { useMemo, useState } from "react";
import { FORMATS, LEADS } from "@/data/formats";
import { CopyButton } from "./CopyButton";

const REGISTERS = [
  { id: "auto", label: "Pick for me", line: "Register: pick from the request (Community / DevRel for meetups, events, OSS, contributors; otherwise Enterprise)." },
  { id: "enterprise", label: "Enterprise", line: "Register: Enterprise (default look, no Ziggy)." },
  { id: "community", label: "Community / DevRel", line: "Register: Community / DevRel (bolder colour, bigger accents, collage; Ziggy only as an approved render)." },
];
const ACCENTS = ["Lime", "Blue", "Violet", "Pink", "Orange", "Yellow", "Lilac", "Sage"];

export function BrandAgent() {
  const [format, setFormat] = useState<string>("linkedin");
  const [lead, setLead] = useState<string>("grid");
  const [mode, setMode] = useState<"Dark" | "Light">("Dark");
  const [accent, setAccent] = useState("Lime");
  const [register, setRegister] = useState("auto");
  const [variants, setVariants] = useState(4);
  const [message, setMessage] = useState("Durable execution: your code keeps running, even when everything else fails.");
  const [cta, setCta] = useState("Try Temporal Cloud");

  const f = FORMATS.find((x) => x.id === format)!;
  const l = LEADS.find((x) => x.id === lead)!;
  const prompt = useMemo(
    () =>
      [
        `Use the temporal-asset skill to make a ${f.name} (${f.size}, format id: ${f.id}) in the Temporal Design System Figma file.`,
        ``,
        `Message: "${message.trim()}"`,
        cta.trim() ? `CTA: "${cta.trim()}"` : `CTA: none`,
        `Lead style: ${l.label} (${l.hint})`,
        `Mode: ${mode}. Main accent: ${accent}.`,
        REGISTERS.find((x) => x.id === register)!.line,
        f.recipes.length ? `Start from recipe ${f.recipes.join(" or ")} (page 08 Applications) and adapt it.` : `No recipe exists for this format yet: follow docs/build-brief.md and the Layout/* frame for it.`,
        ``,
        `Rules:`,
        `- Build ${variants} named variants side by side (e.g. "${f.id} / A ${l.label}"), each a real option, not a recolor.`,
        `- Use only components from pages 02–07, variables and text styles. No raw hex, no Aeonik.`,
        `- Use the official Logo/Temporal component.`,
        `- Run the WCAG 2.2 AA contrast audit (figma-plugins/contrast-check/core.js) and fix every fail.`,
        `- Reply with the frame links, the audit counts and one line on how the variants differ.`,
      ].join("\n"),
    [f, l, message, cta, mode, accent, register, variants]
  );

  return (
    <div className="agent-box" id="brand-agent">
      <div style={{ display: "grid", gap: "var(--spacing-xs)" }}>
        <p className="eyebrow ts-eyebrow-s">Brand Agent · v1 prompt builder</p>
        <h2 className="ts-headline-h3 section-title">Make an on-brand asset</h2>
        <p className="muted ts-body-m">
          Pick a format and a lead style, write the message, copy the prompt. The agent builds the asset in Figma
          from our components and recipes, in several named variants, then checks contrast. You pick and refine.
        </p>
      </div>
      <div className="grid grid-2" style={{ alignItems: "start" }}>
        <div className="tool-controls">
          <label className="field">
            <span>Format</span>
            <select className="input" value={format} onChange={(e) => setFormat(e.target.value)}>
              {["Social", "Web", "Slides", "Print", "Events"].map((g) => (
                <optgroup key={g} label={g}>
                  {FORMATS.filter((x) => x.group === g).map((x) => (
                    <option key={x.id} value={x.id}>{x.name} · {x.size}</option>
                  ))}
                </optgroup>
              ))}
            </select>
          </label>
          <label className="field">
            <span>Message</span>
            <textarea className="input" value={message} onChange={(e) => setMessage(e.target.value)} />
          </label>
          <label className="field">
            <span>Call to action (optional)</span>
            <input className="input" value={cta} onChange={(e) => setCta(e.target.value)} />
          </label>
          <fieldset className="field">
            <legend>Lead style</legend>
            <div className="seg">
              {LEADS.map((x) => (
                <label key={x.id} title={x.hint}>
                  <input type="radio" name="lead" checked={lead === x.id} onChange={() => setLead(x.id)} />
                  <span>{x.label}</span>
                </label>
              ))}
            </div>
          </fieldset>
          <fieldset className="field">
            <legend>Register</legend>
            <div className="seg">
              {REGISTERS.map((x) => (
                <label key={x.id}>
                  <input type="radio" name="register" checked={register === x.id} onChange={() => setRegister(x.id)} />
                  <span>{x.label}</span>
                </label>
              ))}
            </div>
          </fieldset>
          <div className="grid" style={{ gridTemplateColumns: "1fr 1fr 1fr", gap: "var(--spacing-sm)" }}>
            <label className="field">
              <span>Mode</span>
              <select className="input" value={mode} onChange={(e) => setMode(e.target.value as "Dark" | "Light")}>
                <option>Dark</option><option>Light</option>
              </select>
            </label>
            <label className="field">
              <span>Accent</span>
              <select className="input" value={accent} onChange={(e) => setAccent(e.target.value)}>
                {ACCENTS.map((a) => <option key={a}>{a}</option>)}
              </select>
            </label>
            <label className="field">
              <span>Variants</span>
              <select className="input" value={variants} onChange={(e) => setVariants(+e.target.value)}>
                {[2, 3, 4, 5, 6, 8].map((n) => <option key={n}>{n}</option>)}
              </select>
            </label>
          </div>
        </div>
        <div className="tool-preview">
          <pre className="code" aria-label="Generated prompt">{prompt}</pre>
          <div className="btn-row">
            <CopyButton text={prompt} label="Copy prompt" />
          </div>
          <div className="callout ts-body-s">
            <strong>How to run it:</strong> open Claude Code in the <code>temporal-design</code> repo with the Figma
            connector on, paste the prompt. The <code>temporal-asset</code> skill (in progress) reads the recipes and
            components and builds in the Figma file. Until the skill ships, the same prompt works with Claude + the
            Figma MCP, just slower.
          </div>
        </div>
      </div>
    </div>
  );
}
