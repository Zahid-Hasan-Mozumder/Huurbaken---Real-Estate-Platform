import type { Metadata } from "next";
import { CtaBanner } from "@/components/layout/CtaBanner";
import { PageHero } from "@/components/layout/PageHero";
import { SiteShell } from "@/components/layout/SiteShell";
import { HOW_IT_WORKS_NL } from "@/lib/content/how-it-works.nl";

export const metadata: Metadata = {
  title: HOW_IT_WORKS_NL.meta.title,
  description: HOW_IT_WORKS_NL.meta.description,
};

export default function HowItWorksPage() {
  const { hero, stagesHeader, stages, comparison, valuationAndDocs } = HOW_IT_WORKS_NL;

  return (
    <SiteShell>
      <PageHero
        breadcrumbLabel={hero.breadcrumb}
        eyebrow={hero.eyebrow}
        title={hero.title}
        description={hero.description}
      />

      {/* 1. Detailed 4-Stage Purchasing Timeline */}
      <section aria-labelledby="stages-heading" className="bg-canvas py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-6">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.16em] text-gold-600 uppercase">
              {stagesHeader.eyebrow}
            </p>
            <h2
              id="stages-heading"
              className="mt-3 font-display text-3xl font-bold tracking-tight text-ink-900 sm:text-4xl"
            >
              {stagesHeader.title}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-ink-600">{stagesHeader.subtitle}</p>
          </div>

          <div className="mt-14 flex flex-col gap-6">
            {stages.map((stage) => (
              <article
                key={stage.number}
                className="grid gap-6 rounded-2xl border border-border bg-surface p-7 shadow-(--shadow-card) lg:grid-cols-12 lg:items-start lg:p-9"
              >
                <div className="lg:col-span-5">
                  <div className="flex items-center gap-3">
                    <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-forest-900 font-display text-base font-bold text-gold-400">
                      {stage.number}
                    </span>
                    <span className="rounded-full bg-forest-50 px-3 py-1 text-xs font-semibold text-forest-700">
                      {stage.timing}
                    </span>
                  </div>
                  <h3 className="mt-5 font-display text-xl font-bold text-ink-900 sm:text-2xl">
                    {stage.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-ink-600 sm:text-base">
                    {stage.summary}
                  </p>
                </div>

                <div className="rounded-xl border border-border/80 bg-canvas p-6 lg:col-span-7">
                  <ul className="flex flex-col gap-3.5 text-sm leading-relaxed text-ink-600">
                    {stage.details.map((detail) => (
                      <li key={detail} className="flex items-start gap-3">
                        <svg
                          className="mt-0.5 h-4 w-4 shrink-0 text-gold-600"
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
                        <span>{detail}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 2. Direct vs. Traditional Broker Comparison */}
      <section aria-labelledby="comparison-heading" className="bg-sand-100 py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-6">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.16em] text-gold-600 uppercase">
              {comparison.eyebrow}
            </p>
            <h2
              id="comparison-heading"
              className="mt-3 font-display text-3xl font-bold tracking-tight text-ink-900 sm:text-4xl"
            >
              {comparison.title}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-ink-600">{comparison.subtitle}</p>
          </div>

          <div className="mt-12 overflow-hidden rounded-2xl border border-border bg-surface shadow-(--shadow-card)">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px] text-left text-sm">
                <thead>
                  <tr className="border-b border-border bg-forest-900 text-canvas">
                    <th scope="col" className="px-6 py-4 font-display font-semibold">
                      {comparison.columns.topic}
                    </th>
                    <th scope="col" className="px-6 py-4 font-display font-semibold text-gold-400">
                      {comparison.columns.huurbaken}
                    </th>
                    <th scope="col" className="px-6 py-4 font-display font-semibold text-canvas/80">
                      {comparison.columns.traditional}
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {comparison.rows.map((row) => (
                    <tr key={row.topic} className="transition-colors hover:bg-canvas/70">
                      <th scope="row" className="px-6 py-4 font-display font-semibold text-ink-900">
                        {row.topic}
                      </th>
                      <td className="bg-forest-50/45 px-6 py-4 font-medium text-forest-900">
                        {row.huurbaken}
                      </td>
                      <td className="px-6 py-4 text-ink-600">{row.traditional}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Valuation Criteria & Helpful Documents */}
      <section aria-labelledby="valuation-heading" className="bg-surface py-20 lg:py-28">
        <div className="mx-auto grid max-w-7xl gap-12 px-6 lg:grid-cols-12 lg:gap-16">
          {/* Left: Valuation */}
          <div className="lg:col-span-7">
            <p className="text-xs font-semibold tracking-[0.16em] text-gold-600 uppercase">
              {valuationAndDocs.valuationEyebrow}
            </p>
            <h2
              id="valuation-heading"
              className="mt-3 font-display text-3xl font-bold tracking-tight text-ink-900"
            >
              {valuationAndDocs.valuationTitle}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-ink-600">
              {valuationAndDocs.valuationIntro}
            </p>

            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {valuationAndDocs.valuationFactors.map((factor) => (
                <div
                  key={factor.title}
                  className="rounded-xl border border-border bg-canvas p-5"
                >
                  <h3 className="font-display text-base font-bold text-forest-900">
                    {factor.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-600">{factor.description}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Documents */}
          <div className="lg:col-span-5">
            <div className="rounded-2xl border border-border bg-canvas p-8 shadow-(--shadow-card)">
              <p className="text-xs font-semibold tracking-[0.16em] text-gold-600 uppercase">
                {valuationAndDocs.docsEyebrow}
              </p>
              <h2 className="mt-3 font-display text-2xl font-bold text-ink-900">
                {valuationAndDocs.docsTitle}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-ink-600">
                {valuationAndDocs.docsIntro}
              </p>

              <ul className="mt-6 flex flex-col gap-3 text-sm text-ink-900">
                {valuationAndDocs.docsList.map((doc) => (
                  <li key={doc} className="flex items-start gap-3">
                    <span
                      className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-gold-500"
                      aria-hidden="true"
                    />
                    <span>{doc}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-7 rounded-xl border border-forest-700/20 bg-forest-50 p-4 text-xs leading-relaxed text-forest-900">
                {valuationAndDocs.docsReassurance}
              </div>
            </div>
          </div>
        </div>
      </section>

      <CtaBanner />
    </SiteShell>
  );
}
