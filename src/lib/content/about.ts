import { ABOUT_EN } from "@/lib/content/about.en";
import { ABOUT_NL } from "@/lib/content/about.nl";
import type { Locale } from "@/lib/i18n/types";

export function getAboutContent(locale: Locale) {
  if (locale === "en") {
    return ABOUT_EN;
  }
  return {
    ...ABOUT_NL,
    coverage: {
      ...ABOUT_NL.coverage,
      officeAddressLabel: "Kantooradres",
      phoneEmailLabel: "Telefoon & E-mail",
      registrationLabel: "Registratie & Bereikbaarheid",
    },
  };
}
