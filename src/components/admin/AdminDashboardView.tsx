"use client";

import { useState } from "react";
import Link from "next/link";
import { AdminShell } from "@/components/admin/AdminShell";
import { useDocumentTitle, useLanguage } from "@/lib/i18n/LanguageProvider";

interface AdminDashboardViewProps {
  username: string;
  expiresAt: number;
}

const MONTHLY_LEADS = [
  { monthNl: "Jul", monthEn: "Jul", total: 16, rented: 13 },
  { monthNl: "Aug", monthEn: "Aug", total: 21, rented: 18 },
  { monthNl: "Sep", monthEn: "Sep", total: 24, rented: 20 },
  { monthNl: "Okt", monthEn: "Oct", total: 27, rented: 23 },
  { monthNl: "Nov", monthEn: "Nov", total: 29, rented: 25 },
  { monthNl: "Dec", monthEn: "Dec", total: 31, rented: 27 },
] as const;

const PROPERTY_TYPE_BREAKDOWN = [
  { key: "APARTMENT", labelNl: "Appartementen", labelEn: "Apartments", count: 62, pct: 42 },
  {
    key: "SINGLE_FAMILY_HOME",
    labelNl: "Eengezinswoningen",
    labelEn: "Single-Family Homes",
    count: 41,
    pct: 28,
  },
  {
    key: "MULTI_UNIT_BUILDING",
    labelNl: "Woonpanden (meergezins)",
    labelEn: "Multi-Unit Buildings",
    count: 28,
    pct: 19,
  },
  {
    key: "PORTFOLIO",
    labelNl: "Portefeuilles & gemengd",
    labelEn: "Portfolios & Mixed-Use",
    count: 17,
    pct: 11,
  },
] as const;

const REGIONAL_BREAKDOWN = [
  { region: "Amsterdam & Noord-Holland", share: 34 },
  { region: "Utrecht", share: 21 },
  { region: "Rotterdam & Zuid-Holland", share: 24 },
  { region: "Noord-Brabant & Gelderland", share: 13 },
  { region: "Overig Nederland", share: 8 },
] as const;

export function AdminDashboardView({ username, expiresAt }: AdminDashboardViewProps) {
  const { locale } = useLanguage();
  const isEn = locale === "en";

  useDocumentTitle(isEn ? "Admin Dashboard | Huurbaken" : "Beheeromgeving | Huurbaken");

  const [hoveredMonthIndex, setHoveredMonthIndex] = useState<number | null>(null);
  const maxMonthlyTotal = Math.max(...MONTHLY_LEADS.map((m) => m.total));

  const kpiCards = [
    {
      label: isEn ? "Total Property Inquiries" : "Totaal woningaanvragen",
      value: "148",
      delta: isEn ? "+18.4% vs last month" : "+18,4% t.o.v. vorige maand",
      tone: "forest" as const,
    },
    {
      label: isEn ? "Currently Rented Leads" : "Verhuurde panden",
      value: "126",
      delta: isEn ? "85.1% of all inquiries" : "85,1% van alle aanvragen",
      tone: "gold" as const,
    },
    {
      label: isEn ? "Multi-Unit & Portfolios" : "Woonpanden & portefeuilles",
      value: "34",
      delta: isEn ? "412 residential units total" : "412 wooneenheden totaal",
      tone: "forest" as const,
    },
    {
      label: isEn ? "Avg. First Response" : "Gem. eerste reactietijd",
      value: isEn ? "4.2 hrs" : "4,2 uur",
      delta: isEn ? "Within 24h SLA guarantee" : "Ruim binnen 24u-belofte",
      tone: "success" as const,
    },
  ];

  return (
    <AdminShell
      username={username}
      expiresAt={expiresAt}
      title={isEn ? "Acquisition Analytics Dashboard" : "Aankoop & Aanvragen Dashboard"}
      subtitle={
        isEn
          ? `Signed in as ${username} · Static analytics overview`
          : `Ingelogd als ${username} · Statisch statistiekenoverzicht`
      }
    >
      {/* Quick Link Banner to Live Listed Properties */}
      <div className="flex flex-col gap-3 rounded-2xl border border-gold-500/30 bg-sand-100 px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-start gap-3">
          <span
            className="mt-1 h-2.5 w-2.5 shrink-0 rounded-full bg-gold-500"
            aria-hidden="true"
          />
          <p className="text-xs leading-relaxed text-ink-900 sm:text-sm">
            <span className="font-semibold text-forest-900">
              {isEn ? "Static Analytics Overview:" : "Statisch overzicht:"}
            </span>{" "}
            {isEn
              ? "Charts below show static preview metrics. Open Listed Properties to inspect real PostgreSQL submissions and MinIO S3 photos."
              : "De grafieken hieronder tonen voorbeeldstatistieken. Open Ingediende panden voor live PostgreSQL-aanvragen en MinIO S3-foto's."}
          </p>
        </div>
        <Link
          href="/admin/properties"
          className="inline-flex shrink-0 items-center justify-center rounded-lg bg-forest-900 px-4 py-2 text-xs font-semibold text-canvas transition-colors hover:bg-forest-950"
        >
          {isEn ? "Open Listed Properties →" : "Bekijk ingediende panden →"}
        </Link>
      </div>

      {/* 1. KPI Summary Grid */}
      <section aria-label={isEn ? "Key metrics" : "Kerncijfers"}>
        <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {kpiCards.map((kpi) => (
            <article
              key={kpi.label}
              className="rounded-2xl border border-border bg-surface p-6 shadow-(--shadow-card)"
            >
              <p className="text-xs font-semibold tracking-wide text-ink-500 uppercase">
                {kpi.label}
              </p>
              <p className="mt-3 font-display text-3xl font-extrabold tracking-tight text-forest-900">
                {kpi.value}
              </p>
              <p
                className={`mt-2 text-xs font-medium ${
                  kpi.tone === "success"
                    ? "text-success"
                    : kpi.tone === "gold"
                      ? "text-gold-600"
                      : "text-forest-700"
                }`}
              >
                {kpi.delta}
              </p>
            </article>
          ))}
        </div>
      </section>

      {/* 2. Charts Row */}
      <section className="grid gap-6 lg:grid-cols-12">
        <div className="rounded-2xl border border-border bg-surface p-6 shadow-(--shadow-card) lg:col-span-7">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="font-display text-base font-bold text-ink-900 sm:text-lg">
                {isEn
                  ? "Monthly Property Inquiries (6 Months)"
                  : "Maandelijkse woningaanvragen (6 mnd)"}
              </h2>
              <p className="mt-0.5 text-xs text-ink-500">
                {isEn
                  ? "Total submissions vs. currently rented properties"
                  : "Totaal aantal aanvragen t.o.v. verhuurde objecten"}
              </p>
            </div>
            <div className="flex items-center gap-4 text-xs text-ink-600">
              <span className="inline-flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-xs bg-forest-900" />
                {isEn ? "Total" : "Totaal"}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-xs bg-gold-500" />
                {isEn ? "Rented" : "Verhuurd"}
              </span>
            </div>
          </div>

          <div className="mt-8 grid h-56 grid-cols-6 items-end gap-3 sm:gap-5">
            {MONTHLY_LEADS.map((item, idx) => {
              const totalHeightPct = Math.round((item.total / maxMonthlyTotal) * 100);
              const rentedHeightPct = Math.round((item.rented / maxMonthlyTotal) * 100);
              const isHovered = hoveredMonthIndex === idx;

              return (
                <div
                  key={item.monthEn}
                  onMouseEnter={() => setHoveredMonthIndex(idx)}
                  onMouseLeave={() => setHoveredMonthIndex(null)}
                  className="flex h-full flex-col items-center justify-end gap-2"
                >
                  <span
                    className={`text-[11px] font-semibold transition-colors ${
                      isHovered ? "text-forest-900" : "text-ink-500"
                    }`}
                  >
                    {item.total}
                  </span>

                  <div className="flex h-40 w-full max-w-14 items-end justify-center gap-1.5">
                    <div
                      className="w-1/2 rounded-t-md bg-forest-900 transition-opacity"
                      style={{
                        height: `${totalHeightPct}%`,
                        opacity: hoveredMonthIndex === null || isHovered ? 1 : 0.55,
                      }}
                      title={`${isEn ? item.monthEn : item.monthNl}: ${item.total}`}
                    />
                    <div
                      className="w-1/2 rounded-t-md bg-gold-500 transition-opacity"
                      style={{
                        height: `${rentedHeightPct}%`,
                        opacity: hoveredMonthIndex === null || isHovered ? 1 : 0.55,
                      }}
                      title={`${isEn ? "Rented" : "Verhuurd"}: ${item.rented}`}
                    />
                  </div>

                  <span className="text-xs font-medium text-ink-600">
                    {isEn ? item.monthEn : item.monthNl}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        <div className="flex flex-col gap-6 lg:col-span-5">
          <div className="rounded-2xl border border-border bg-surface p-6 shadow-(--shadow-card)">
            <h2 className="font-display text-base font-bold text-ink-900">
              {isEn ? "Submissions by Property Type" : "Aanvragen per woningtype"}
            </h2>
            <div className="mt-5 flex flex-col gap-4">
              {PROPERTY_TYPE_BREAKDOWN.map((row) => (
                <div key={row.key}>
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-medium text-ink-900">
                      {isEn ? row.labelEn : row.labelNl}
                    </span>
                    <span className="font-semibold text-forest-900">
                      {row.count} ({row.pct}%)
                    </span>
                  </div>
                  <div className="mt-1.5 h-2 overflow-hidden rounded-full bg-forest-50">
                    <div
                      className="h-full rounded-full bg-forest-900"
                      style={{ width: `${row.pct}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-2xl border border-border bg-surface p-6 shadow-(--shadow-card)">
            <h2 className="font-display text-base font-bold text-ink-900">
              {isEn ? "Regional Distribution" : "Regionale spreiding"}
            </h2>
            <div className="mt-4 flex flex-col gap-3">
              {REGIONAL_BREAKDOWN.map((item) => (
                <div key={item.region} className="flex items-center justify-between gap-4 text-xs">
                  <span className="text-ink-600">{item.region}</span>
                  <div className="flex items-center gap-2.5">
                    <div className="h-1.5 w-24 overflow-hidden rounded-full bg-sand-100">
                      <div
                        className="h-full rounded-full bg-gold-500"
                        style={{ width: `${item.share * 2.5}%` }}
                      />
                    </div>
                    <span className="w-8 text-right font-semibold text-ink-900">{item.share}%</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </AdminShell>
  );
}
