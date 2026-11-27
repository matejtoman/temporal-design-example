import { PageHeader } from "@/components/ui";
import { EmailSignature } from "@/components/EmailSignature";

export const metadata = { title: "Email signature" };

export default function Page() {
  return (
    <>
      <PageHeader eyebrow="Tools · 03" title="Email signature">
        <p>Fill in your details and copy the signature into Gmail or Outlook. One look for everyone: name, role, contact, one link.</p>
      </PageHeader>
      <EmailSignature />
    </>
  );
}
