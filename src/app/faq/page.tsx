import type { Metadata } from "next";
import { FaqCenter } from "@/components/faq/FaqCenter";
import { CtaBanner } from "@/components/layout/CtaBanner";
import { SiteShell } from "@/components/layout/SiteShell";
import { FAQ_NL } from "@/lib/content/faq.nl";

export const metadata: Metadata = {
  title: FAQ_NL.meta.title,
  description: FAQ_NL.meta.description,
};

export default function FaqPage() {
  return (
    <SiteShell>
      <FaqCenter />
      <CtaBanner />
    </SiteShell>
  );
}
