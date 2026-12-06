import type { Metadata } from "next";
import { SiteShell } from "@/components/layout/SiteShell";
import { AboutPageView } from "@/components/pages/AboutPageView";
import { ABOUT_NL } from "@/lib/content/about.nl";

export const metadata: Metadata = {
  title: ABOUT_NL.meta.title,
  description: ABOUT_NL.meta.description,
};

export default function AboutPage() {
  return (
    <SiteShell>
      <AboutPageView />
    </SiteShell>
  );
}
