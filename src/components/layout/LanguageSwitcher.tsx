"use client";

import { useLanguage } from "@/lib/i18n/LanguageProvider";
import type { Locale } from "@/lib/i18n/types";

interface LanguageSwitcherProps {
  variant?: "light" | "dark";
  className?: string;
}

const OPTIONS: readonly { code: Locale; label: string; fullName: string }[] = [
  { code: "nl", label: "NL", fullName: "Nederlands" },
  { code: "en", label: "EN", fullName: "English" },
];

export function LanguageSwitcher({
  variant = "light",
  className = "",
}: LanguageSwitcherProps) {
  const { locale, setLocale } = useLanguage();

  const wrapperClasses =
    variant === "dark"
      ? "border-canvas/20 bg-forest-900/70"
      : "border-border bg-canvas";

  return (
    <div
      role="group"
      aria-label={locale === "nl" ? "Taalkeuze" : "Language selector"}
      className={`inline-flex items-center rounded-full border p-0.5 ${wrapperClasses} ${className}`}
    >
      {OPTIONS.map((option) => {
        const isActive = locale === option.code;
        const activeClasses =
          variant === "dark"
            ? "bg-gold-500 text-forest-950 shadow-2xs"
            : "bg-forest-900 text-canvas shadow-2xs";
        const inactiveClasses =
          variant === "dark"
            ? "text-canvas/75 hover:text-canvas"
            : "text-ink-600 hover:text-forest-900";

        return (
          <button
            key={option.code}
            type="button"
            onClick={() => setLocale(option.code)}
            aria-pressed={isActive}
            aria-label={option.fullName}
            title={option.fullName}
            className={`cursor-pointer rounded-full px-2.5 py-1 text-xs font-semibold tracking-wide transition-colors ${
              isActive ? activeClasses : inactiveClasses
            }`}
          >
            {option.label}
          </button>
        );
      })}
    </div>
  );
}
