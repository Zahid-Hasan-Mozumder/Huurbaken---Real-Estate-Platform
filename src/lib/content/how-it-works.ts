import { HOW_IT_WORKS_EN } from "@/lib/content/how-it-works.en";
import { HOW_IT_WORKS_NL } from "@/lib/content/how-it-works.nl";
import type { Locale } from "@/lib/i18n/types";

export function getHowItWorksContent(locale: Locale) {
  return locale === "en" ? HOW_IT_WORKS_EN : HOW_IT_WORKS_NL;
}
