import { HOME_CONTENT_EN } from "@/lib/content/home.en";
import { HOME_CONTENT_NL } from "@/lib/content/home.nl";
import type { Locale } from "@/lib/i18n/types";

export function getHomeContent(locale: Locale) {
  return locale === "en" ? HOME_CONTENT_EN : HOME_CONTENT_NL;
}
