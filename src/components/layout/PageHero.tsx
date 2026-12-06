"use client";

import Link from "next/link";
import { getSiteChrome } from "@/lib/i18n/chrome";
import { useLanguage } from "@/lib/i18n/LanguageProvider";
import { SITE_ROUTES } from "@/lib/site";

interface PageHeroProps {
  eyebrow: string;
  title: string;
  description: string;
  breadcrumbLabel: string;
}

export function PageHero({
  eyebrow,
  title,
  description,
  breadcrumbLabel,
}: PageHeroProps) {
  const { locale } = useLanguage();
  const chrome = getSiteChrome(locale);

  return (
    <section className="bg-forest-900 text-canvas">
      <div className="mx-auto max-w-7xl px-6 py-16 lg:py-22">
        <nav aria-label="Breadcrumb" className="mb-6 flex items-center gap-2 text-xs text-canvas/65">
          <Link href={SITE_ROUTES.home} className="transition-colors hover:text-canvas">
            {chrome.breadcrumbHome}
          </Link>
          <span aria-hidden="true">/</span>
          <span className="font-medium text-gold-400">{breadcrumbLabel}</span>
        </nav>

        <p className="text-xs font-semibold tracking-[0.16em] text-gold-400 uppercase">{eyebrow}</p>
        <h1 className="mt-3 max-w-3xl font-display text-3xl font-bold tracking-tight text-canvas sm:text-4xl lg:text-5xl">
          {title}
        </h1>
        <p className="mt-5 max-w-2xl text-base leading-relaxed text-canvas/80 sm:text-lg">
          {description}
        </p>
      </div>
    </section>
  );
}
