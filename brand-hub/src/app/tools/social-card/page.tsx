import { PageHeader } from "@/components/ui";
import { SocialCard } from "@/components/SocialCard";

export const metadata = { title: "Social card" };

export default function Page() {
  return (
    <>
      <PageHeader eyebrow="Tools · 02" title="Social card">
        <p>Make an on-brand LinkedIn, X or Instagram card in a minute. Pick a template, write the copy, download the PNG. For anything bigger, use the Brand Agent or a Figma template.</p>
      </PageHeader>
      <SocialCard />
    </>
  );
}
