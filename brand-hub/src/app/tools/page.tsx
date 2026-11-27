import Link from "next/link";
import { PageHeader } from "@/components/ui";

export const metadata = { title: "Tools" };

export default function Page() {
  return (
    <>
      <PageHeader eyebrow="Tools" title="Self-serve tools"><p>Small tools that run in your browser. Nothing is uploaded.</p></PageHeader>
      <div className="grid grid-3">
        {[["/tools/logo-exporter/", "Logo exporter", "Variant, color, size, ratio. SVG or PNG."], ["/tools/social-card/", "Social share card", "Share image for web pages (Open Graph 1200×627), with one CTA."], ["/tools/social-posts/", "Social posts", "Sizes and rules for feed posts and stories."], ["/tools/email-signature/", "Email signature", "Copy into Gmail or Outlook."]].map(([h, t, d]) => (
          <Link key={h} href={h} className="card"><h3>{t} →</h3><p>{d}</p></Link>
        ))}
      </div>
    </>
  );
}
