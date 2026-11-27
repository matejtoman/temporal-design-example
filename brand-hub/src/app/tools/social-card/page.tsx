import { PageHeader } from "@/components/ui";
import { SocialCard } from "@/components/SocialCard";

export const metadata = { title: "Social share card" };

export default function Page() {
  return (
    <>
      <PageHeader eyebrow="Tools · 02" title="Social share card">
        <p>Make the image people see when a Temporal web page is shared on LinkedIn, X, Slack or iMessage (Open Graph, 1200×627). It can carry one CTA, because the whole preview links to the page. Pick a template, write the copy, download the PNG. For anything bigger, use the Brand Agent or a Figma template.</p>
      </PageHeader>
      <SocialCard />
    </>
  );
}
