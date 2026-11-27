"use client";
import { useMemo, useState } from "react";
import { primitives } from "@/lib/tokens";
import { CopyButton } from "./CopyButton";

// Email clients ignore CSS variables, so the signature inlines resolved values from tokens.json.
const C = {
  text: primitives["brand/deep-space"],
  muted: primitives["space/500"],
  link: primitives["brand/neptune-blue"],
  rule: primitives["brand/aurora-lime"],
};

type F = { name: string; pronouns: string; title: string; team: string; email: string; phone: string; link: string; linkLabel: string; logoUrl: string };
const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

function build(f: F) {
  const font = "font-family:Inter,Helvetica,Arial,sans-serif;";
  const line = (s: string) => (s ? `<div style="${font}font-size:13px;line-height:19px;color:${C.muted};">${s}</div>` : "");
  const logo = f.logoUrl
    ? `<img src="${esc(f.logoUrl)}" alt="Temporal" width="120" style="display:block;border:0;width:120px;height:auto;margin:0 0 10px 0;">`
    : `<div style="${font}font-size:16px;font-weight:600;letter-spacing:-0.01em;color:${C.text};margin:0 0 10px 0;">Temporal</div>`;
  const contact = [
    f.email && `<a href="mailto:${esc(f.email)}" style="color:${C.link};text-decoration:none;">${esc(f.email)}</a>`,
    f.phone && `<a href="tel:${esc(f.phone.replace(/[^+\d]/g, ""))}" style="color:${C.link};text-decoration:none;">${esc(f.phone)}</a>`,
  ].filter(Boolean).join(" &nbsp;·&nbsp; ");
  return `<table cellpadding="0" cellspacing="0" border="0" role="presentation" style="border-collapse:collapse;">
  <tr>
    <td style="border-left:3px solid ${C.rule};padding:2px 0 2px 14px;">
      ${logo}
      <div style="${font}font-size:15px;line-height:21px;font-weight:600;color:${C.text};">${esc(f.name)}${f.pronouns ? ` <span style="font-weight:400;color:${C.muted};">(${esc(f.pronouns)})</span>` : ""}</div>
      ${line(esc([f.title, f.team].filter(Boolean).join(", ")))}
      ${contact ? `<div style="${font}font-size:13px;line-height:19px;">${contact}</div>` : ""}
      ${f.link ? `<div style="${font}font-size:13px;line-height:19px;padding-top:6px;"><a href="${esc(f.link)}" style="color:${C.link};font-weight:600;text-decoration:none;">${esc(f.linkLabel || f.link)} →</a></div>` : ""}
    </td>
  </tr>
</table>`;
}

export function EmailSignature() {
  const [f, setF] = useState<F>({
    name: "Your Name", pronouns: "", title: "Developer Advocate", team: "Temporal",
    email: "first.last@temporal.io", phone: "", link: "https://temporal.io/replay", linkLabel: "Join us at Replay", logoUrl: "",
  });
  const html = useMemo(() => build(f), [f]);
  const set = (k: keyof F) => (e: React.ChangeEvent<HTMLInputElement>) => setF({ ...f, [k]: e.target.value });

  async function copyRich() {
    try {
      await navigator.clipboard.write([new ClipboardItem({ "text/html": new Blob([html], { type: "text/html" }), "text/plain": new Blob([f.name], { type: "text/plain" }) })]);
      alert("Signature copied. Paste it into your email signature settings.");
    } catch {
      alert("Your browser blocked rich copy. Select the preview, copy it, and paste.");
    }
  }

  const fields: [keyof F, string, string?][] = [
    ["name", "Full name"], ["pronouns", "Pronouns (optional)"], ["title", "Job title"], ["team", "Team or company"],
    ["email", "Email"], ["phone", "Phone (optional)"], ["link", "Link (optional)", "https://…"], ["linkLabel", "Link text"],
    ["logoUrl", "Logo image URL (optional)", "https://… hosted PNG"],
  ];
  return (
    <div className="tool">
      <div className="tool-controls">
        {fields.map(([k, label, ph]) => (
          <label className="field" key={k}><span>{label}</span><input className="input" value={f[k]} placeholder={ph} onChange={set(k)} /></label>
        ))}
      </div>
      <div className="tool-preview">
        <div style={{ background: "var(--prim-brand-moonlight-white)", padding: "var(--spacing-xl)", border: "var(--stroke-hairline) solid var(--color-border-default)" }}>
          <div dangerouslySetInnerHTML={{ __html: html }} />
        </div>
        <div className="btn-row">
          <button className="btn btn-primary" onClick={copyRich}>Copy signature</button>
          <CopyButton text={html} label="Copy HTML" className="btn btn-secondary" />
        </div>
        <div className="callout ts-body-s">
          <strong>Gmail:</strong> Settings → See all settings → Signature → paste. <strong>Outlook:</strong> Settings → Mail → Compose and reply → paste. <br />
          Logo: emails need a hosted image. Export a PNG (Full · On light, 240 px wide) from the logo exporter, host it, paste its URL above. Until then the signature shows the name “Temporal” as text.
        </div>
        <details><summary>HTML source</summary><pre className="code">{html}</pre></details>
      </div>
    </div>
  );
}
