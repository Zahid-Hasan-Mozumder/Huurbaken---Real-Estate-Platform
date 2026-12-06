export type Locale = "nl" | "en";

export const DEFAULT_LOCALE: Locale = "nl";

export const SUPPORTED_LOCALES: readonly Locale[] = ["nl", "en"] as const;

export function isLocale(value: unknown): value is Locale {
  return value === "nl" || value === "en";
}
