import Link from "next/link";
import { PageHeader, Section, Status, FigmaLink } from "@/components/ui";
import { RULES } from "@/data/rules";

export const metadata = { title: "Rules index" };

export default function RulesPage() {
  const groups = Array.from(new Set(RULES.map((r) => r.group)));
  const count = (s: string) => RULES.filter((r) => r.status === s).length;
  return (
    <>
      <PageHeader eyebrow="Rules · 02" title="Rules index">
        <p>Every rule in the Cosmic Pop system, where it lives and how settled it is. <strong>Defined</strong> = ready to use. <strong>Draft</strong> = written, waiting for a team decision. <strong>Missing</strong> = not written yet.</p>
      </PageHeader>
      <div className="grid grid-3">
        {(["Defined", "Draft", "Missing"] as const).map((s) => (
          <div className="card" key={s}>
            <span className="ts-stat-number" style={{ fontSize: 64 }}>{count(s)}</span>
            <Status s={s} />
          </div>
        ))}
      </div>
      <p className="ts-body-s muted" style={{ marginTop: "var(--spacing-md)" }}>Source: <FigmaLink node="16:16777" label="Foundations / 08 Rules index ↗" /></p>
      {groups.map((g) => (
        <Section key={g} title={g}>
          <div className="table-wrap">
            <table className="table">
              <thead><tr><th style={{ width: 40 }}>#</th><th>Rule</th><th>Where (Figma)</th><th>Status</th><th>Notes</th></tr></thead>
              <tbody>
                {RULES.filter((r) => r.group === g).map((r) => (
                  <tr key={r.n}>
                    <td className="mono muted">{String(r.n).padStart(2, "0")}</td>
                    <td>{r.href ? <Link href={r.href}>{r.rule}</Link> : r.rule}</td>
                    <td className="muted">{r.where}</td>
                    <td><Status s={r.status} /></td>
                    <td className="muted">{r.notes}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Section>
      ))}
    </>
  );
}
