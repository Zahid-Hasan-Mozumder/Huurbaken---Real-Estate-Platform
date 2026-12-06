import { FAQ_EN } from "@/lib/content/faq.en";
import { FAQ_NL } from "@/lib/content/faq.nl";
import type { Locale } from "@/lib/i18n/types";

export function getFaqContent(locale: Locale) {
  if (locale === "en") {
    return FAQ_EN;
  }
  return {
    ...FAQ_NL,
    ui: {
      searchLabel: "Zoek in veelgestelde vragen",
      clearButton: "Wis",
      topicsHeading: "Onderwerpen",
      categoriesAriaLabel: "FAQ categorieën",
      resultSingular: "resultaat gevonden",
      resultPlural: "resultaten gevonden",
      resultFor: "voor",
      getInTouch: "Neem contact op",
    },
  };
}
