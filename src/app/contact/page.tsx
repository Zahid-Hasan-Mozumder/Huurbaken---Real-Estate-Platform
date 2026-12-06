import type { Metadata } from "next";
import { ContactPageView } from "@/components/contact/ContactPageView";
import { SiteShell } from "@/components/layout/SiteShell";
import { CONTACT_CONTENT } from "@/lib/content/contact";

export const metadata: Metadata = {
  title: CONTACT_CONTENT.nl.meta.title,
  description: CONTACT_CONTENT.nl.meta.description,
};

export default function ContactPage() {
  return (
    <SiteShell>
      <ContactPageView />
    </SiteShell>
  );
}
