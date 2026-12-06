"use client";

import Link from "next/link";
import { PageHero } from "@/components/layout/PageHero";
import { getPrivacyPolicyContent } from "@/lib/content/privacy-policy";
import { getSiteChrome } from "@/lib/i18n/chrome";
import { useDocumentTitle, useLanguage } from "@/lib/i18n/LanguageProvider";
import { SITE_CONTACT, SITE_ROUTES } from "@/lib/site";

export function PrivacyPolicyView() {
  const { locale } = useLanguage();
  const {
    meta,
    hero,
    lastUpdatedLabel,
    lastUpdatedValue,
    tocTitle,
    tocAriaLabel,
    contactFormCta,
    sections,
  } = getPrivacyPolicyContent(locale);
  const { footer } = getSiteChrome(locale);

  useDocumentTitle(`${meta.title} | Huurbaken`);

  return (
    <>
      <PageHero
        breadcrumbLabel={hero.breadcrumb}
        eyebrow={hero.eyebrow}
        title={hero.title}
        description={hero.description}
      />

      <section className="bg-canvas py-16 lg:py-24">
        <div className="mx-auto grid max-w-7xl gap-10 px-6 lg:grid-cols-12 lg:items-start">
          {/* Left Sticky Table of Contents & Privacy Contact */}
          <aside className="lg:sticky lg:top-28 lg:col-span-4">
            <div className="rounded-2xl border border-border bg-surface p-6 shadow-(--shadow-card)">
              <p className="text-xs font-medium text-ink-500">
                {lastUpdatedLabel}:{" "}
                <span className="font-semibold text-ink-900">{lastUpdatedValue}</span>
              </p>

              <h2 className="mt-5 font-display text-xs font-semibold tracking-[0.14em] text-forest-700 uppercase">
                {tocTitle}
              </h2>
              <nav aria-label={tocAriaLabel} className="mt-3 flex flex-col gap-2">
                {sections.map((section) => (
                  <a
                    key={section.id}
                    href={`#${section.id}`}
                    className="rounded-lg px-2.5 py-1.5 text-sm text-ink-600 transition-colors hover:bg-canvas hover:text-forest-900"
                  >
                    <span className="mr-2 font-semibold text-gold-600">{section.number}.</span>
                    <span>{section.title}</span>
                  </a>
                ))}
              </nav>
            </div>

            <div className="mt-6 rounded-2xl border border-border bg-sand-100 p-6">
              <p className="font-display text-sm font-bold text-forest-900">
                {SITE_CONTACT.companyName}
              </p>
              <p className="mt-1 text-xs text-ink-600">
                {SITE_CONTACT.addressLine1}, {footer.addressCountry}
              </p>
              <p className="mt-1 text-xs text-ink-500">{SITE_CONTACT.kvk}</p>
              <div className="mt-4 flex flex-col gap-1.5 text-xs font-semibold text-forest-900">
                <a href={SITE_CONTACT.emailHref} className="hover:text-gold-600">
                  {SITE_CONTACT.email}
                </a>
                <a href={SITE_CONTACT.phoneHref} className="hover:text-gold-600">
                  {SITE_CONTACT.phoneDisplay}
                </a>
              </div>
              <Link
                href={SITE_ROUTES.contact}
                className="mt-5 inline-flex w-full items-center justify-center rounded-lg bg-forest-900 px-4 py-2.5 text-xs font-semibold text-canvas transition-colors hover:bg-forest-950"
              >
                {contactFormCta}
              </Link>
            </div>
          </aside>

          {/* Right Legal Sections */}
          <div className="flex flex-col gap-6 lg:col-span-8">
            {sections.map((section) => (
              <article
                key={section.id}
                id={section.id}
                className="scroll-mt-28 rounded-2xl border border-border bg-surface p-7 shadow-(--shadow-card) sm:p-9"
              >
                <div className="flex items-baseline gap-3">
                  <span className="font-display text-lg font-extrabold text-gold-600">
                    {section.number}.
                  </span>
                  <h2 className="font-display text-xl font-bold text-ink-900 sm:text-2xl">
                    {section.title}
                  </h2>
                </div>

                <div className="mt-4 flex flex-col gap-3 text-sm leading-relaxed text-ink-600 sm:text-base">
                  {section.paragraphs.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>

                {"bullets" in section && section.bullets && (
                  <ul className="mt-4 flex flex-col gap-2.5 text-sm leading-relaxed text-ink-600 sm:text-base">
                    {section.bullets.map((bullet) => (
                      <li key={bullet} className="flex items-start gap-3">
                        <span
                          className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-gold-500"
                          aria-hidden="true"
                        />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
