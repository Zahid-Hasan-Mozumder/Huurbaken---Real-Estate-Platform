import { PRIVACY_POLICY_EN } from "@/lib/content/privacy-policy.en";
import { PRIVACY_POLICY_NL } from "@/lib/content/privacy-policy.nl";
import type { Locale } from "@/lib/i18n/types";

export function getPrivacyPolicyContent(locale: Locale) {
  if (locale === "en") {
    return PRIVACY_POLICY_EN;
  }
  return {
    ...PRIVACY_POLICY_NL,
    tocAriaLabel: "Inhoudsopgave privacybeleid",
    contactFormCta: "Naar het contactformulier",
  };
}
