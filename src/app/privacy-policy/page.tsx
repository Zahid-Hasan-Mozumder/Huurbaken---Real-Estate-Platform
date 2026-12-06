import type { Metadata } from "next";
import { SiteShell } from "@/components/layout/SiteShell";
import { PrivacyPolicyView } from "@/components/pages/PrivacyPolicyView";
import { PRIVACY_POLICY_NL } from "@/lib/content/privacy-policy.nl";

export const metadata: Metadata = {
  title: PRIVACY_POLICY_NL.meta.title,
  description: PRIVACY_POLICY_NL.meta.description,
};

export default function PrivacyPolicyPage() {
  return (
    <SiteShell>
      <PrivacyPolicyView />
    </SiteShell>
  );
}
