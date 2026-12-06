"use client";

import { PropertySubmissionForm } from "@/components/contact/PropertySubmissionForm";
import { PageHero } from "@/components/layout/PageHero";
import { getContactContent } from "@/lib/content/contact";
import { getSiteChrome } from "@/lib/i18n/chrome";
import { useDocumentTitle, useLanguage } from "@/lib/i18n/LanguageProvider";
import { SITE_CONTACT } from "@/lib/site";

export function ContactPageView() {
  const { locale } = useLanguage();
  const content = getContactContent(locale);
  const { footer } = getSiteChrome(locale);

  useDocumentTitle(`${content.meta.title} | Huurbaken`);

  return (
    <>
      <PageHero
        breadcrumbLabel={content.hero.breadcrumb}
        eyebrow={content.hero.eyebrow}
        title={content.hero.title}
        description={content.hero.description}
      />

      <section className="bg-canvas py-16 lg:py-24">
        <div className="mx-auto grid max-w-7xl gap-10 px-6 lg:grid-cols-12 lg:items-start">
          {/* Left: Property Submission Form */}
          <div className="lg:col-span-7">
            <PropertySubmissionForm />
          </div>

          {/* Right: Direct Contact & Reassurance Sidebar */}
          <aside className="flex flex-col gap-6 lg:sticky lg:top-28 lg:col-span-5">
            <div className="rounded-2xl bg-forest-900 p-8 text-canvas shadow-(--shadow-card)">
              <p className="text-xs font-semibold tracking-[0.16em] text-gold-400 uppercase">
                {content.sidebar.directEyebrow}
              </p>
              <h2 className="mt-2 font-display text-2xl font-bold text-canvas">
                {content.sidebar.directTitle}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-canvas/80">
                {content.sidebar.directDescription}
              </p>

              <div className="mt-6 flex flex-col gap-3.5 border-t border-canvas/15 pt-6 text-sm">
                <a
                  href={SITE_CONTACT.phoneHref}
                  className="inline-flex items-center gap-3 font-semibold text-canvas transition-colors hover:text-gold-400"
                >
                  <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-canvas/10 text-gold-400">
                    <svg
                      className="h-4 w-4"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                    </svg>
                  </span>
                  <span>{SITE_CONTACT.phoneDisplay}</span>
                </a>

                <a
                  href={SITE_CONTACT.emailHref}
                  className="inline-flex items-center gap-3 font-semibold text-canvas transition-colors hover:text-gold-400"
                >
                  <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-canvas/10 text-gold-400">
                    <svg
                      className="h-4 w-4"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <rect width="20" height="16" x="2" y="4" rx="2" />
                      <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                    </svg>
                  </span>
                  <span>{SITE_CONTACT.email}</span>
                </a>

                <div className="pt-2 text-xs text-canvas/70">
                  <p className="font-semibold text-canvas/90">{content.sidebar.addressHeading}</p>
                  <p className="mt-0.5">
                    {SITE_CONTACT.addressLine1}, {footer.addressCountry}
                  </p>
                  <p className="mt-1 text-canvas/60">{footer.officeHours}</p>
                </div>
              </div>
            </div>

            <div className="rounded-2xl border border-border bg-sand-100 p-7">
              <p className="text-xs font-semibold tracking-[0.14em] text-gold-600 uppercase">
                {content.sidebar.nextStepsEyebrow}
              </p>
              <ol className="mt-4 flex flex-col gap-4">
                {content.sidebar.nextSteps.map((step, idx) => (
                  <li key={step.title} className="flex items-start gap-3.5">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-forest-900 font-display text-xs font-bold text-gold-400">
                      {idx + 1}
                    </span>
                    <div>
                      <p className="font-display text-sm font-bold text-ink-900">{step.title}</p>
                      <p className="mt-0.5 text-xs leading-relaxed text-ink-600">
                        {step.description}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
