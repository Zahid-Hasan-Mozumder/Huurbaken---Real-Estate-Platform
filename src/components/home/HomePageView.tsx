"use client";

import Image from "next/image";
import Link from "next/link";
import { FaqAccordion } from "@/components/home/FaqAccordion";
import { getHomeContent } from "@/lib/content/home";
import { useDocumentTitle, useLanguage } from "@/lib/i18n/LanguageProvider";
import { SITE_CONTACT, SITE_ROUTES } from "@/lib/site";

function BenefitIcon({ id }: { id: string }) {
  switch (id) {
    case "no-fees":
      return (
        <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <circle cx="12" cy="12" r="9" />
          <path d="M14.5 9.2A3.5 3.5 0 0 0 9 12a3.5 3.5 0 0 0 5.5 2.8" />
          <path d="M7.5 10.75h5" />
          <path d="M7.5 13.25h5" />
        </svg>
      );
    case "discretion":
      return (
        <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10" />
          <path d="m9 12 2 2 4-4" />
        </svg>
      );
    case "certainty":
      return (
        <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M3 21h18" />
          <path d="M5 21V7l7-4 7 4v14" />
          <path d="M9 21v-6h6v6" />
          <path d="M9 10h.01" />
          <path d="M15 10h.01" />
        </svg>
      );
    case "tenants":
      return (
        <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
          <circle cx="9" cy="7" r="4" />
          <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
          <path d="M16 3.13a4 4 0 0 1 0 7.75" />
        </svg>
      );
    case "flexible-date":
      return (
        <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <rect width="18" height="18" x="3" y="4" rx="2" />
          <path d="M16 2v4" />
          <path d="M8 2v4" />
          <path d="M3 10h18" />
          <path d="m9 16 2 2 4-4" />
        </svg>
      );
    default:
      return (
        <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
          <path d="M14 2v6h6" />
          <path d="m9 15 2 2 4-4" />
        </svg>
      );
  }
}

export function HomePageView() {
  const { locale } = useLanguage();
  const { hero, trustBar, howWeBuy, benefits, process, propertyTypes, faq, nextSteps, finalCta } =
    getHomeContent(locale);

  useDocumentTitle(
    locale === "en"
      ? "Huurbaken — Direct Buyer of Rented Residential Properties"
      : "Huurbaken — Directe aankoop van verhuurde woningen en panden"
  );

  return (
    <>
      {/* 1. Editorial Hero Section */}
      <section className="relative overflow-hidden bg-canvas">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 py-16 lg:grid-cols-12 lg:gap-14 lg:py-24">
          {/* Left Narrative & CTAs */}
          <div className="lg:col-span-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-3.5 py-1.5 text-xs font-semibold tracking-[0.12em] text-forest-700 uppercase shadow-2xs">
              <span className="h-1.5 w-1.5 rounded-full bg-gold-500" aria-hidden="true" />
              {hero.eyebrow}
            </div>

            <h1 className="mt-6 font-display text-4xl font-bold leading-[1.1] tracking-tight text-ink-900 sm:text-5xl lg:text-[3.35rem]">
              {hero.headline}
            </h1>

            <p className="mt-6 max-w-xl text-base leading-relaxed text-ink-600 sm:text-lg">
              {hero.subheadline}
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="mt-8 flex flex-col gap-3.5 sm:flex-row sm:items-center">
              <Link
                href={SITE_ROUTES.contact}
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-forest-900 px-6 py-3.5 text-sm font-semibold text-canvas shadow-sm transition-colors hover:bg-forest-950 sm:text-base"
              >
                <span>{hero.primaryCta}</span>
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
                className="inline-flex items-center justify-center rounded-lg border border-forest-900/25 bg-surface px-6 py-3.5 text-sm font-semibold text-forest-900 transition-colors hover:border-forest-900 hover:bg-forest-50 sm:text-base"
              >
                {hero.secondaryCta}
              </Link>
            </div>

            {/* Direct Phone & Email Strip */}
            <div className="mt-8 flex flex-col gap-2 border-t border-border pt-6 sm:flex-row sm:items-center sm:gap-6">
              <span className="text-xs font-medium text-ink-500">{hero.directContactLabel}</span>
              <div className="flex flex-wrap items-center gap-5 text-sm font-semibold text-forest-900">
                <a
                  href={SITE_CONTACT.phoneHref}
                  className="inline-flex items-center gap-1.5 transition-colors hover:text-gold-600"
                >
                  <span>{SITE_CONTACT.phoneDisplay}</span>
                </a>
                <span className="text-border" aria-hidden="true">
                  |
                </span>
                <a
                  href={SITE_CONTACT.emailHref}
                  className="inline-flex items-center gap-1.5 transition-colors hover:text-gold-600"
                >
                  <span>{SITE_CONTACT.email}</span>
                </a>
              </div>
            </div>
          </div>

          {/* Right Framed Architectural Photography */}
          <div className="relative lg:col-span-6">
            <div className="relative overflow-hidden rounded-2xl border border-border bg-sand-100 shadow-(--shadow-elevated)">
              <div className="relative aspect-[4/3] w-full">
                <Image
                  src={hero.heroImage}
                  alt={hero.heroImageAlt}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>

              <div className="border-t border-border bg-surface/95 px-6 py-4 backdrop-blur-sm">
                <div className="flex items-start gap-3">
                  <span
                    className="mt-1 h-2.5 w-2.5 shrink-0 rounded-full bg-gold-500"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="font-display text-sm font-semibold text-forest-900">
                      {hero.floatingBadgeTitle}
                    </p>
                    <p className="mt-0.5 text-xs text-ink-600">{hero.floatingBadgeCopy}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Heritage Forest Trust Bar */}
      <section
        aria-label={locale === "en" ? "Huurbaken core guarantees" : "Kernzekerheden van Huurbaken"}
        className="bg-forest-900 text-canvas"
      >
        <div className="mx-auto grid max-w-7xl gap-8 px-6 py-12 sm:grid-cols-2 lg:grid-cols-4 lg:gap-0 lg:divide-x lg:divide-canvas/15">
          {trustBar.map((item) => (
            <div key={item.label} className="lg:px-8 lg:first:pl-0 lg:last:pr-0">
              <p className="font-display text-3xl font-bold tracking-tight text-gold-400">
                {item.value}
              </p>
              <p className="mt-1.5 font-display text-sm font-semibold text-canvas">{item.label}</p>
              <p className="mt-1 text-xs leading-relaxed text-canvas/75">{item.detail}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 3. How Huurbaken Purchases Rented Properties */}
      <section aria-labelledby="how-we-buy-heading" className="bg-surface py-20 lg:py-28">
        <div className="mx-auto grid max-w-7xl gap-12 px-6 lg:grid-cols-12 lg:items-start lg:gap-16">
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold tracking-[0.16em] text-gold-600 uppercase">
              {howWeBuy.eyebrow}
            </p>
            <h2
              id="how-we-buy-heading"
              className="mt-3 font-display text-3xl font-bold tracking-tight text-ink-900 sm:text-4xl"
            >
              {howWeBuy.title}
            </h2>
            <p className="mt-5 text-base leading-relaxed text-ink-600">{howWeBuy.lead}</p>
            <p className="mt-4 text-sm leading-relaxed text-ink-600">{howWeBuy.body}</p>

            <div className="mt-8">
              <Link
                href={SITE_ROUTES.howItWorks}
                className="inline-flex items-center gap-2 font-display text-sm font-semibold text-forest-900 underline decoration-gold-500 decoration-2 underline-offset-4 transition-colors hover:text-forest-700"
              >
                <span>{howWeBuy.ctaLabel}</span>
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
            </div>
          </div>

          <div className="flex flex-col gap-5 lg:col-span-7">
            {howWeBuy.pillars.map((pillar, index) => (
              <div
                key={pillar.title}
                className="rounded-2xl border border-border bg-canvas p-7 transition-colors hover:border-forest-700/30"
              >
                <div className="flex items-start gap-5">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-forest-900 font-display text-sm font-bold text-gold-400">
                    0{index + 1}
                  </span>
                  <div>
                    <h3 className="font-display text-lg font-bold text-ink-900">{pillar.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-ink-600">
                      {pillar.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Benefits of Selling Directly to Huurbaken */}
      <section aria-labelledby="benefits-heading" className="bg-sand-100 py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-6">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.16em] text-gold-600 uppercase">
              {benefits.eyebrow}
            </p>
            <h2
              id="benefits-heading"
              className="mt-3 font-display text-3xl font-bold tracking-tight text-ink-900 sm:text-4xl"
            >
              {benefits.title}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-ink-600">{benefits.subtitle}</p>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {benefits.items.map((item) => (
              <article
                key={item.id}
                className="flex flex-col rounded-2xl border border-border bg-surface p-7 shadow-(--shadow-card)"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-forest-50 text-forest-900">
                  <BenefitIcon id={item.id} />
                </div>
                <h3 className="mt-5 font-display text-lg font-bold text-ink-900">{item.title}</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-ink-600">{item.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Step-by-Step Purchasing Process */}
      <section aria-labelledby="process-heading" className="bg-canvas py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-6">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold tracking-[0.16em] text-gold-600 uppercase">
                {process.eyebrow}
              </p>
              <h2
                id="process-heading"
                className="mt-3 font-display text-3xl font-bold tracking-tight text-ink-900 sm:text-4xl"
              >
                {process.title}
              </h2>
              <p className="mt-4 text-base leading-relaxed text-ink-600">{process.subtitle}</p>
            </div>

            <Link
              href={SITE_ROUTES.howItWorks}
              className="inline-flex shrink-0 items-center gap-2 rounded-lg border border-border bg-surface px-5 py-2.5 text-sm font-semibold text-forest-900 transition-colors hover:border-forest-900 hover:bg-forest-50"
            >
              <span>{process.ctaLabel}</span>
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
          </div>

          <div className="relative mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {process.steps.map((step) => (
              <div
                key={step.step}
                className="relative flex flex-col rounded-2xl border border-border bg-surface p-7 shadow-(--shadow-card)"
              >
                <div className="flex items-center justify-between">
                  <span className="font-display text-3xl font-extrabold tracking-tight text-gold-500">
                    {step.step}
                  </span>
                  <span className="ml-4 h-px flex-1 bg-border" aria-hidden="true" />
                </div>
                <h3 className="mt-6 font-display text-lg font-bold text-ink-900">{step.title}</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-ink-600">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Types of Properties Accepted */}
      <section aria-labelledby="property-types-heading" className="bg-forest-900 py-20 text-canvas lg:py-28">
        <div className="mx-auto max-w-7xl px-6">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.16em] text-gold-400 uppercase">
              {propertyTypes.eyebrow}
            </p>
            <h2
              id="property-types-heading"
              className="mt-3 font-display text-3xl font-bold tracking-tight text-canvas sm:text-4xl"
            >
              {propertyTypes.title}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-canvas/80">
              {propertyTypes.subtitle}
            </p>
          </div>

          <div className="mt-12 grid gap-7 lg:grid-cols-3">
            {propertyTypes.cards.map((card) => (
              <article
                key={card.id}
                className="group flex flex-col overflow-hidden rounded-2xl border border-canvas/12 bg-forest-950"
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden">
                  <Image
                    src={card.image}
                    alt={card.imageAlt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 33vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                </div>

                <div className="flex flex-1 flex-col p-7">
                  <p className="text-xs font-semibold tracking-[0.14em] text-gold-400 uppercase">
                    {card.subtitle}
                  </p>
                  <h3 className="mt-2 font-display text-xl font-bold text-canvas">{card.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-canvas/75">{card.description}</p>

                  <ul className="mt-6 flex flex-col gap-2.5 border-t border-canvas/10 pt-5 text-xs text-canvas/85">
                    {card.highlights.map((highlight) => (
                      <li key={highlight} className="flex items-start gap-2.5">
                        <svg
                          className="mt-0.5 h-4 w-4 shrink-0 text-gold-400"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2.2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          aria-hidden="true"
                        >
                          <path d="M20 6 9 17l-5-5" />
                        </svg>
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-10 flex flex-col items-start justify-between gap-6 rounded-2xl border border-gold-400/25 bg-forest-950/70 p-7 md:flex-row md:items-center">
            <div className="max-w-2xl">
              <p className="font-display text-base font-semibold text-gold-400">
                {propertyTypes.footnoteLabel}
              </p>
              <p className="mt-1.5 text-sm leading-relaxed text-canvas/80">
                {propertyTypes.footnoteText}
              </p>
            </div>
            <Link
              href={SITE_ROUTES.contact}
              className="inline-flex shrink-0 items-center justify-center rounded-lg bg-gold-500 px-5 py-3 text-sm font-semibold text-forest-950 transition-colors hover:bg-gold-400"
            >
              {propertyTypes.footnoteCta}
            </Link>
          </div>
        </div>
      </section>

      {/* 7. Frequently Asked Questions Preview */}
      <section aria-labelledby="faq-heading" className="bg-canvas py-20 lg:py-28">
        <div className="mx-auto grid max-w-7xl gap-12 px-6 lg:grid-cols-12 lg:items-start">
          <div className="lg:sticky lg:top-28 lg:col-span-5">
            <p className="text-xs font-semibold tracking-[0.16em] text-gold-600 uppercase">
              {faq.eyebrow}
            </p>
            <h2
              id="faq-heading"
              className="mt-3 font-display text-3xl font-bold tracking-tight text-ink-900 sm:text-4xl"
            >
              {faq.title}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-ink-600">{faq.subtitle}</p>

            <div className="mt-7 flex flex-wrap items-center gap-4">
              <Link
                href={SITE_ROUTES.faq}
                className="inline-flex items-center gap-2 rounded-lg bg-forest-900 px-5 py-3 text-sm font-semibold text-canvas transition-colors hover:bg-forest-950"
              >
                <span>{faq.allFaqCta}</span>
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
            </div>

            <div className="mt-8 rounded-2xl border border-border bg-surface p-6">
              <p className="font-display text-sm font-semibold text-ink-900">{faq.contactPrompt}</p>
              <p className="mt-1 text-xs leading-relaxed text-ink-600">
                {locale === "en" ? "Call us on " : "Bel ons op "}
                <a
                  href={SITE_CONTACT.phoneHref}
                  className="font-semibold text-forest-900 underline decoration-gold-500 underline-offset-2"
                >
                  {SITE_CONTACT.phoneDisplay}
                </a>
                {locale === "en" ? " or email " : " of mail naar "}
                <a
                  href={SITE_CONTACT.emailHref}
                  className="font-semibold text-forest-900 underline decoration-gold-500 underline-offset-2"
                >
                  {SITE_CONTACT.email}
                </a>
                .
              </p>
            </div>
          </div>

          <div className="lg:col-span-7">
            <FaqAccordion items={faq.items} />
          </div>
        </div>
      </section>

      {/* 8. Next Steps After Submitting + Final Conversion CTA */}
      <section aria-labelledby="next-steps-heading" className="bg-sand-100 py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-6">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.16em] text-gold-600 uppercase">
              {nextSteps.eyebrow}
            </p>
            <h2
              id="next-steps-heading"
              className="mt-3 font-display text-3xl font-bold tracking-tight text-ink-900 sm:text-4xl"
            >
              {nextSteps.title}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-ink-600">{nextSteps.subtitle}</p>
          </div>

          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            {nextSteps.steps.map((step) => (
              <div
                key={step.title}
                className="rounded-2xl border border-border bg-surface p-7 shadow-(--shadow-card)"
              >
                <span className="inline-block rounded-full bg-forest-50 px-3 py-1 text-xs font-semibold text-forest-700">
                  {step.badge}
                </span>
                <h3 className="mt-4 font-display text-lg font-bold text-ink-900">{step.title}</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-ink-600">{step.description}</p>
              </div>
            ))}
          </div>

          <div className="mt-14 overflow-hidden rounded-3xl bg-forest-900 px-8 py-12 text-canvas shadow-(--shadow-elevated) sm:px-12 lg:px-16 lg:py-16">
            <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-8">
                <p className="text-xs font-semibold tracking-[0.16em] text-gold-400 uppercase">
                  {finalCta.eyebrow}
                </p>
                <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-canvas sm:text-4xl">
                  {finalCta.title}
                </h2>
                <p className="mt-4 max-w-2xl text-base leading-relaxed text-canvas/80">
                  {finalCta.description}
                </p>
              </div>

              <div className="flex flex-col gap-3.5 lg:col-span-4">
                <Link
                  href={SITE_ROUTES.contact}
                  className="inline-flex items-center justify-center gap-2 rounded-lg bg-gold-500 px-6 py-4 text-sm font-semibold text-forest-950 transition-colors hover:bg-gold-400 sm:text-base"
                >
                  <span>{finalCta.primaryCta}</span>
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
                  className="inline-flex items-center justify-center rounded-lg border border-canvas/25 bg-transparent px-6 py-3.5 text-sm font-semibold text-canvas transition-colors hover:border-canvas/50 hover:bg-canvas/10 sm:text-base"
                >
                  {finalCta.secondaryCta}
                </Link>

                <div className="mt-2 flex flex-col gap-1 text-center text-xs text-canvas/75">
                  <a href={SITE_CONTACT.phoneHref} className="hover:text-gold-400">
                    {SITE_CONTACT.phoneDisplay}
                  </a>
                  <a href={SITE_CONTACT.emailHref} className="hover:text-gold-400">
                    {SITE_CONTACT.email}
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
