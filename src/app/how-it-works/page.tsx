import type { Metadata } from "next";
import { SiteShell } from "@/components/layout/SiteShell";
import { HowItWorksView } from "@/components/pages/HowItWorksView";
import { HOW_IT_WORKS_NL } from "@/lib/content/how-it-works.nl";

export const metadata: Metadata = {
  title: HOW_IT_WORKS_NL.meta.title,
  description: HOW_IT_WORKS_NL.meta.description,
};

export default function HowItWorksPage() {
  return (
    <SiteShell>
      <HowItWorksView />
    </SiteShell>
  );
}
