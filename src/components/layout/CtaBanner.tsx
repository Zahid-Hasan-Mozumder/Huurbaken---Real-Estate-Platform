"use client";

import Link from "next/link";
import { getSiteChrome } from "@/lib/i18n/chrome";
import { useLanguage } from "@/lib/i18n/LanguageProvider";
import { SITE_CONTACT, SITE_ROUTES } from "@/lib/site";

interface CtaBannerProps {
  eyebrow?: string;
  title?: string;
  description?: string;
  primaryLabel?: string;
  secondaryLabel?: string;
}

export function CtaBanner(props: CtaBannerProps) {
  const { locale } = useLanguage();
  const defaults = getSiteChrome(locale).ctaBanner;

  const eyebrow = props.eyebrow ?? defaults.eyebrow;
  const title = props.title ?? defaults.title;
  const description = props.description ?? defaults.description;
  const primaryLabel = props.primaryLabel ?? defaults.primaryLabel;
  const secondaryLabel = props.secondaryLabel ?? defaults.secondaryLabel;

  return (
    <section className="bg-sand-100 py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-6">
        <div className="overflow-hidden rounded-3xl bg-forest-900 px-8 py-12 text-canvas shadow-(--shadow-elevated) sm:px-12 lg:px-16 lg:py-16">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-8">
              <p className="text-xs font-semibold tracking-[0.16em] text-gold-400 uppercase">
                {eyebrow}
              </p>
              <h2 className="mt-3 font-display text-2xl font-bold tracking-tight text-canvas sm:text-3xl lg:text-4xl">
                {title}
              </h2>
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-canvas/80">
                {description}
              </p>
            </div>

            <div className="flex flex-col gap-3.5 lg:col-span-4">
              <Link
                href={SITE_ROUTES.contact}
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-gold-500 px-6 py-4 text-sm font-semibold text-forest-950 transition-colors hover:bg-gold-400 sm:text-base"
              >
                <span>{primaryLabel}</span>
                <svg
                  className="h-4 w-4"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M5 12h14" />
                  <path d="m12 5 7 7-7 7" />
                </svg>
              </Link>

              <Link
                href={SITE_ROUTES.contact}
                className="inline-flex items-center justify-center rounded-lg border border-canvas/25 px-6 py-3.5 text-sm font-semibold text-canvas transition-colors hover:border-canvas/50 hover:bg-canvas/10 sm:text-base"
              >
                {secondaryLabel}
              </Link>

              <div className="mt-1 flex flex-wrap items-center justify-center gap-x-4 gap-y-1 text-xs text-canvas/75">
                <a href={SITE_CONTACT.phoneHref} className="hover:text-gold-400">
                  {SITE_CONTACT.phoneDisplay}
                </a>
                <span aria-hidden="true">·</span>
                <a href={SITE_CONTACT.emailHref} className="hover:text-gold-400">
                  {SITE_CONTACT.email}
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
