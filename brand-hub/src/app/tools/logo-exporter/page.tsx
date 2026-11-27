import { PageHeader } from "@/components/ui";
import { LogoExporter } from "@/components/LogoExporter";

export const metadata = { title: "Logo exporter" };

export default function Page() {
  return (
    <>
      <PageHeader eyebrow="Tools · 01" title="Logo exporter">
        <p>Get the logo in the exact size, color, background and aspect ratio you need: avatars, partner pages, event slides, banners. Everything runs in your browser.</p>
      </PageHeader>
      <LogoExporter />
    </>
  );
}
