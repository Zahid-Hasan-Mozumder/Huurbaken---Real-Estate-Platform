import type { Metadata } from "next";
import { HuurbakenLogo } from "@/components/brand/HuurbakenLogo";
import { BRAND_ASSETS, BRAND_COLORS, BRAND_TYPOGRAPHY } from "@/lib/brand";

export const metadata: Metadata = {
  title: "Brand Identity & Design System",
  description:
    "Official Huurbaken visual identity, SVG logo variants, favicon set, HEX color palette, typography hierarchy, and UI tokens.",
};

const GROUPS = ["Primary", "Accent", "Neutral", "Semantic"] as const;

export default function BrandGuidePage() {
  return (
    <div className="min-h-screen bg-canvas text-ink-900">
      {/* Top Editorial Header */}
      <header className="border-b border-border bg-surface/90 backdrop-blur-sm sticky top-0 z-20">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <HuurbakenLogo size="md" />
          <div className="flex items-center gap-3">
            <span className="rounded-full bg-forest-50 px-3 py-1 text-xs font-semibold tracking-wide text-forest-700 uppercase">
              Brand System v1.0
            </span>
          </div>
        </div>
      </header>

      {/* Dark Heritage Forest Hero Band */}
      <section className="bg-forest-900 text-canvas">
        <div className="mx-auto max-w-6xl px-6 py-16 md:py-20">
          <p className="mb-4 text-xs font-semibold tracking-[0.18em] text-gold-400 uppercase">
            Huurbaken Visual Identity
          </p>
          <h1 className="max-w-3xl font-display text-4xl font-bold tracking-tight text-canvas md:text-5xl">
            Rust, zekerheid en institutioneel vertrouwen voor vastgoedeigenaren.
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-canvas/80 md:text-lg">
            Deep Heritage Forest Green paired with Warm Architectural Gold and Alabaster surfaces.
            Designed for clarity, discretion, and long-term stewardship in Dutch residential real
            estate.
          </p>
        </div>
      </section>

      <main className="mx-auto flex max-w-6xl flex-col gap-16 px-6 py-16">
        {/* 1. Logo System & Favicons */}
        <section aria-labelledby="logo-section">
          <div className="mb-8 flex flex-col gap-2 border-b border-border pb-4 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-xs font-semibold tracking-[0.14em] text-gold-600 uppercase">
                01 / Logo &amp; Favicon
              </p>
              <h2 id="logo-section" className="mt-1 font-display text-2xl font-bold text-ink-900">
                Logo Lockups &amp; App Icons
              </h2>
            </div>
            <p className="text-sm text-ink-600">
              Original scalable SVGs with transparent negative space
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            {/* Light Canvas Lockup */}
            <div className="flex flex-col justify-between rounded-2xl border border-border bg-canvas p-8 shadow-(--shadow-card)">
              <div className="flex min-h-36 items-center justify-center rounded-xl border border-border/70 bg-surface p-6">
                <HuurbakenLogo size="lg" variant="default" />
              </div>
              <div className="mt-5 flex items-center justify-between text-xs text-ink-600">
                <span className="font-semibold text-ink-900">Primary Lockup (Light Surfaces)</span>
                <code className="rounded bg-sand-100 px-2 py-0.5 text-forest-900">
                  {BRAND_ASSETS.logoPrimary}
                </code>
              </div>
            </div>

            {/* Dark Forest Reversed Lockup */}
            <div className="flex flex-col justify-between rounded-2xl border border-forest-900 bg-forest-900 p-8 shadow-(--shadow-card)">
              <div className="flex min-h-36 items-center justify-center rounded-xl border border-canvas/10 bg-forest-950 p-6">
                <HuurbakenLogo size="lg" variant="light" />
              </div>
              <div className="mt-5 flex items-center justify-between text-xs text-canvas/80">
                <span className="font-semibold text-canvas">Reversed Lockup (Dark Surfaces)</span>
                <code className="rounded bg-canvas/10 px-2 py-0.5 text-gold-400">
                  {BRAND_ASSETS.logoLight}
                </code>
              </div>
            </div>

            {/* Standalone Mark on Sandstone */}
            <div className="flex flex-col justify-between rounded-2xl border border-border bg-sand-100 p-8">
              <div className="flex min-h-32 items-center justify-center gap-8">
                <HuurbakenLogo size="lg" showWordmark={false} />
                <HuurbakenLogo size="md" showWordmark={false} />
                <HuurbakenLogo size="sm" showWordmark={false} />
              </div>
              <div className="mt-5 flex items-center justify-between text-xs text-ink-600">
                <span className="font-semibold text-ink-900">Standalone Emblem Mark</span>
                <code className="rounded bg-surface px-2 py-0.5 text-forest-900">
                  {BRAND_ASSETS.logoMark}
                </code>
              </div>
            </div>

            {/* Favicon & Apple Icon Preview */}
            <div className="flex flex-col justify-between rounded-2xl border border-border bg-surface p-8 shadow-(--shadow-card)">
              <div className="flex min-h-32 items-center justify-center gap-8">
                <div className="flex flex-col items-center gap-2">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/icon.svg"
                    alt="Huurbaken 64px icon"
                    width={64}
                    height={64}
                    className="rounded-xl shadow-sm"
                  />
                  <span className="text-[11px] font-medium text-ink-500">64px SVG</span>
                </div>
                <div className="flex flex-col items-center gap-2">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/icon.svg"
                    alt="Huurbaken 32px favicon"
                    width={32}
                    height={32}
                    className="rounded-md shadow-sm"
                  />
                  <span className="text-[11px] font-medium text-ink-500">32px Tab</span>
                </div>
                <div className="flex flex-col items-center gap-2">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/icon.svg"
                    alt="Huurbaken 16px favicon"
                    width={16}
                    height={16}
                  />
                  <span className="text-[11px] font-medium text-ink-500">16px Mini</span>
                </div>
              </div>
              <div className="mt-5 flex flex-wrap items-center justify-between gap-2 text-xs text-ink-600">
                <span className="font-semibold text-ink-900">Favicon &amp; Touch Icons</span>
                <code className="rounded bg-forest-50 px-2 py-0.5 text-forest-700">
                  favicon.ico · icon.svg · apple-icon.png
                </code>
              </div>
            </div>
          </div>
        </section>

        {/* 2. Color Palette */}
        <section aria-labelledby="color-section">
          <div className="mb-8 flex flex-col gap-2 border-b border-border pb-4 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-xs font-semibold tracking-[0.14em] text-gold-600 uppercase">
                02 / Color Palette
              </p>
              <h2 id="color-section" className="mt-1 font-display text-2xl font-bold text-ink-900">
                Documented HEX Tokens
              </h2>
            </div>
            <p className="text-sm text-ink-600">WCAG AA/AAA verified editorial &amp; form palette</p>
          </div>

          <div className="flex flex-col gap-10">
            {GROUPS.map((group) => {
              const tokens = BRAND_COLORS.filter((c) => c.group === group);
              return (
                <div key={group}>
                  <h3 className="mb-4 font-display text-sm font-semibold tracking-wider text-forest-700 uppercase">
                    {group} Colors
                  </h3>
                  <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                    {tokens.map((color) => (
                      <div
                        key={color.token}
                        className="overflow-hidden rounded-xl border border-border bg-surface shadow-(--shadow-card)"
                      >
                        <div
                          className="flex h-24 items-end justify-between p-4"
                          style={{ backgroundColor: color.hex }}
                        >
                          <span
                            className={`font-mono text-xs font-semibold ${color.textOnSwatch === "light" ? "text-canvas" : "text-ink-900"
                              }`}
                          >
                            {color.hex}
                          </span>
                          <span
                            className={`rounded px-1.5 py-0.5 font-mono text-[10px] ${color.textOnSwatch === "light"
                                ? "bg-canvas/15 text-canvas"
                                : "bg-ink-900/10 text-ink-900"
                              }`}
                          >
                            {color.token}
                          </span>
                        </div>
                        <div className="p-4">
                          <p className="font-display text-sm font-semibold text-ink-900">
                            {color.name}
                          </p>
                          <p className="mt-1 text-xs leading-relaxed text-ink-600">{color.usage}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* 3. Typography */}
        <section aria-labelledby="typography-section">
          <div className="mb-8 flex flex-col gap-2 border-b border-border pb-4 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-xs font-semibold tracking-[0.14em] text-gold-600 uppercase">
                03 / Typography
              </p>
              <h2
                id="typography-section"
                className="mt-1 font-display text-2xl font-bold text-ink-900"
              >
                {BRAND_TYPOGRAPHY.display.name} + {BRAND_TYPOGRAPHY.body.name}
              </h2>
            </div>
            <p className="text-sm text-ink-600">Self-hosted via next/font/google</p>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            <div className="rounded-2xl border border-border bg-surface p-8 shadow-(--shadow-card)">
              <span className="inline-block rounded bg-forest-50 px-2.5 py-1 text-xs font-semibold text-forest-700">
                Display &amp; Headings — {BRAND_TYPOGRAPHY.display.name}
              </span>
              <p className="mt-5 font-display text-4xl font-bold tracking-tight text-ink-900">
                Verkoop uw verhuurde woning direct en zorgeloos.
              </p>
              <p className="mt-3 font-display text-xl font-semibold text-forest-900">
                Sell your rented residential property directly with full certainty.
              </p>
              <p className="mt-4 text-xs text-ink-500">
                Weights: {BRAND_TYPOGRAPHY.display.weights.join(", ")} · {BRAND_TYPOGRAPHY.display.role}
              </p>
            </div>

            <div className="rounded-2xl border border-border bg-surface p-8 shadow-(--shadow-card)">
              <span className="inline-block rounded bg-sand-100 px-2.5 py-1 text-xs font-semibold text-forest-900">
                Body &amp; UI — {BRAND_TYPOGRAPHY.body.name}
              </span>
              <p className="mt-5 text-base leading-relaxed text-ink-900">
                Huurbaken koopt verhuurde woningen, appartementen en complete woonpanden rechtstreeks
                van particuliere en professionele eigenaren — met behoud van bestaande huurders en
                zonder makelaarscourtage.
              </p>
              <p className="mt-3 text-sm leading-relaxed text-ink-600">
                Clear line heights and neutral spacing ensure dense forms, validation messages, and
                FAQ explanations remain effortless to scan in both Dutch and English.
              </p>
              <p className="mt-4 text-xs text-ink-500">
                Weights: {BRAND_TYPOGRAPHY.body.weights.join(", ")} · {BRAND_TYPOGRAPHY.body.role}
              </p>
            </div>
          </div>
        </section>

        {/* 4. Component & Form Token Preview */}
        <section aria-labelledby="components-section">
          <div className="mb-8 flex flex-col gap-2 border-b border-border pb-4 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-xs font-semibold tracking-[0.14em] text-gold-600 uppercase">
                04 / Visual Language Preview
              </p>
              <h2
                id="components-section"
                className="mt-1 font-display text-2xl font-bold text-ink-900"
              >
                Buttons, Badges &amp; Form Feedback States
              </h2>
            </div>
            <p className="text-sm text-ink-600">Consistent visual primitives across all 6 pages</p>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            {/* Buttons & CTAs */}
            <div className="rounded-2xl border border-border bg-surface p-8 shadow-(--shadow-card)">
              <h3 className="font-display text-sm font-semibold tracking-wider text-ink-500 uppercase">
                Conversion CTAs
              </h3>
              <div className="mt-5 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  className="cursor-pointer rounded-lg bg-forest-900 px-5 py-3 text-sm font-semibold text-canvas transition-colors hover:bg-forest-950"
                >
                  Verkoop uw woning
                </button>
                <button
                  type="button"
                  className="cursor-pointer rounded-lg bg-gold-500 px-5 py-3 text-sm font-semibold text-forest-950 transition-colors hover:bg-gold-600 hover:text-canvas"
                >
                  Vraag gratis advies aan
                </button>
                <button
                  type="button"
                  className="cursor-pointer rounded-lg border border-forest-900 bg-transparent px-5 py-3 text-sm font-semibold text-forest-900 transition-colors hover:bg-forest-50"
                >
                  Neem contact op
                </button>
              </div>
              <div className="mt-6 rounded-xl bg-sand-100 p-4 text-xs leading-relaxed text-ink-600">
                <span className="font-semibold text-forest-900">Editorial Surface Rule:</span> Warm
                Canvas (<code>#FAF9F5</code>) alternating with Sandstone (<code>#F3ECE0</code>) and
                crisp elevated White cards (<code>#FFFFFF</code>), anchored by Heritage Forest (
                <code>#13382B</code>) hero and footer sections.
              </div>
            </div>

            {/* Form & Feedback States */}
            <div className="rounded-2xl border border-border bg-surface p-8 shadow-(--shadow-card)">
              <h3 className="font-display text-sm font-semibold tracking-wider text-ink-500 uppercase">
                Form &amp; Validation States
              </h3>
              <div className="mt-5 flex flex-col gap-3">
                <div className="rounded-lg border border-success-border bg-success-bg px-4 py-3 text-xs font-medium text-success">
                  Uw woningaanvraag is veilig ontvangen. Wij nemen binnen 24 uur contact met u op.
                </div>
                <div className="rounded-lg border border-error-border bg-error-bg px-4 py-3 text-xs font-medium text-error">
                  Vul een geldig e-mailadres in om uw aanvraag te versturen.
                </div>
                <div className="rounded-lg border border-warning-border bg-warning-bg px-4 py-3 text-xs font-medium text-warning">
                  Deze aanvraag is zojuist al verzonden. Controleer uw inbox voor onze bevestiging.
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
