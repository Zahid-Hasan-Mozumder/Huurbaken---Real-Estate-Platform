"use client";

import Image from "next/image";
import { CtaBanner } from "@/components/layout/CtaBanner";
import { PageHero } from "@/components/layout/PageHero";
import { getAboutContent } from "@/lib/content/about";
import { getSiteChrome } from "@/lib/i18n/chrome";
import { useDocumentTitle, useLanguage } from "@/lib/i18n/LanguageProvider";
import { SITE_CONTACT } from "@/lib/site";

export function AboutPageView() {
  const { locale } = useLanguage();
  const { meta, hero, story, values, whoWeServe, coverage } = getAboutContent(locale);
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

      {/* 1. Mission & Story Split */}
      <section aria-labelledby="story-heading" className="bg-surface py-20 lg:py-28">
        <div className="mx-auto grid max-w-7xl gap-12 px-6 lg:grid-cols-12 lg:items-center lg:gap-16">
          <div className="lg:col-span-6">
            <p className="text-xs font-semibold tracking-[0.16em] text-gold-600 uppercase">
              {story.eyebrow}
            </p>
            <h2
              id="story-heading"
              className="mt-3 font-display text-3xl font-bold tracking-tight text-ink-900 sm:text-4xl"
            >
              {story.title}
            </h2>

            <div className="mt-6 flex flex-col gap-4 text-base leading-relaxed text-ink-600">
              {story.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>

            <blockquote className="mt-8 border-l-3 border-gold-500 bg-canvas py-4 pl-5 pr-4">
              <p className="font-display text-base font-semibold italic text-forest-900">
                {story.quote}
              </p>
              <footer className="mt-2 text-xs font-medium text-ink-500">
                — {story.quoteAuthor}
              </footer>
            </blockquote>
          </div>

          <div className="lg:col-span-6">
            <div className="overflow-hidden rounded-2xl border border-border bg-sand-100 shadow-(--shadow-elevated)">
              <div className="relative aspect-[4/3] w-full">
                <Image
                  src={story.image}
                  alt={story.imageAlt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Core Values */}
      <section aria-labelledby="values-heading" className="bg-canvas py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-6">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.16em] text-gold-600 uppercase">
              {values.eyebrow}
            </p>
            <h2
              id="values-heading"
              className="mt-3 font-display text-3xl font-bold tracking-tight text-ink-900 sm:text-4xl"
            >
              {values.title}
            </h2>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {values.items.map((item) => (
              <article
                key={item.code}
                className="flex flex-col rounded-2xl border border-border bg-surface p-7 shadow-(--shadow-card)"
              >
                <span className="font-display text-2xl font-extrabold text-gold-500">
                  {item.code}
                </span>
                <h3 className="mt-4 font-display text-lg font-bold text-ink-900">{item.title}</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-ink-600">{item.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Who We Serve */}
      <section aria-labelledby="serve-heading" className="bg-forest-900 py-20 text-canvas lg:py-28">
        <div className="mx-auto max-w-7xl px-6">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.16em] text-gold-400 uppercase">
              {whoWeServe.eyebrow}
            </p>
            <h2
              id="serve-heading"
              className="mt-3 font-display text-3xl font-bold tracking-tight text-canvas sm:text-4xl"
            >
              {whoWeServe.title}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-canvas/80">{whoWeServe.subtitle}</p>
          </div>

          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            {whoWeServe.profiles.map((profile) => (
              <div
                key={profile.title}
                className="rounded-2xl border border-canvas/15 bg-forest-950 p-8"
              >
                <h3 className="font-display text-xl font-bold text-gold-400">{profile.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-canvas/80">{profile.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Nationwide Coverage & Direct Accountability */}
      <section aria-labelledby="coverage-heading" className="bg-surface py-20 lg:py-24">
        <div className="mx-auto grid max-w-7xl gap-10 px-6 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-7">
            <p className="text-xs font-semibold tracking-[0.16em] text-gold-600 uppercase">
              {coverage.eyebrow}
            </p>
            <h2
              id="coverage-heading"
              className="mt-3 font-display text-3xl font-bold tracking-tight text-ink-900"
            >
              {coverage.title}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-ink-600">{coverage.description}</p>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-2xl border border-border bg-canvas p-7 shadow-(--shadow-card)">
              <p className="font-display text-sm font-bold text-forest-900">
                {SITE_CONTACT.companyName}
              </p>
              <dl className="mt-4 flex flex-col gap-3 text-sm text-ink-600">
                <div>
                  <dt className="text-xs font-semibold tracking-wider text-ink-500 uppercase">
                    {coverage.officeAddressLabel}
                  </dt>
                  <dd className="mt-0.5 text-ink-900">
                    {SITE_CONTACT.addressLine1}, {footer.addressCountry}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs font-semibold tracking-wider text-ink-500 uppercase">
                    {coverage.phoneEmailLabel}
                  </dt>
                  <dd className="mt-0.5 flex flex-col gap-1">
                    <a
                      href={SITE_CONTACT.phoneHref}
                      className="font-medium text-forest-900 hover:text-gold-600"
                    >
                      {SITE_CONTACT.phoneDisplay}
                    </a>
                    <a
                      href={SITE_CONTACT.emailHref}
                      className="font-medium text-forest-900 hover:text-gold-600"
                    >
                      {SITE_CONTACT.email}
                    </a>
                  </dd>
                </div>
                <div>
                  <dt className="text-xs font-semibold tracking-wider text-ink-500 uppercase">
                    {coverage.registrationLabel}
                  </dt>
                  <dd className="mt-0.5 text-ink-900">
                    {SITE_CONTACT.kvk} · {footer.officeHours}
                  </dd>
                </div>
              </dl>
            </div>
          </div>
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
