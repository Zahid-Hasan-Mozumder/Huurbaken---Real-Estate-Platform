"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { HuurbakenLogo } from "@/components/brand/HuurbakenLogo";
import { LanguageSwitcher } from "@/components/layout/LanguageSwitcher";
import { useDocumentTitle, useLanguage } from "@/lib/i18n/LanguageProvider";
import { SITE_ROUTES } from "@/lib/site";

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

const SAMPLE_SUBMISSIONS = [
  {
    id: "HB-2026-148",
    owner: "M. van der Berg",
    address: "Keizersgracht 512, Amsterdam",
    typeNl: "Appartement",
    typeEn: "Apartment",
    units: 1,
    rented: true,
    photos: 6,
    locale: "NL",
    statusNl: "Nieuw",
    statusEn: "New",
    dateNl: "Vandaag, 14:20",
    dateEn: "Today, 14:20",
  },
  {
    id: "HB-2026-147",
    owner: "J. Hendriks",
    address: "Oudegracht 188, Utrecht",
    typeNl: "Woonpand",
    typeEn: "Multi-Unit Building",
    units: 6,
    rented: true,
    photos: 10,
    locale: "NL",
    statusNl: "In beoordeling",
    statusEn: "In Review",
    dateNl: "Gisteren, 16:45",
    dateEn: "Yesterday, 16:45",
  },
  {
    id: "HB-2026-146",
    owner: "E. Visser-De Vries",
    address: "Kralingse Plaslaan 44, Rotterdam",
    typeNl: "Eengezinswoning",
    typeEn: "Single-Family Home",
    units: 1,
    rented: true,
    photos: 4,
    locale: "EN",
    statusNl: "Bod verstuurd",
    statusEn: "Offer Sent",
    dateNl: "3 dec 2026",
    dateEn: "Dec 3, 2026",
  },
  {
    id: "HB-2026-145",
    owner: "R. Bakker",
    address: "Laan van Meerdervoort 310, Den Haag",
    typeNl: "Portefeuille",
    typeEn: "Portfolio",
    units: 14,
    rented: true,
    photos: 8,
    locale: "NL",
    statusNl: "Opname gepland",
    statusEn: "Inspection Scheduled",
    dateNl: "1 dec 2026",
    dateEn: "Dec 1, 2026",
  },
] as const;

export function AdminDashboardView({ username, expiresAt }: AdminDashboardViewProps) {
  const router = useRouter();
  const { locale } = useLanguage();
  const isEn = locale === "en";

  useDocumentTitle(isEn ? "Admin Dashboard | Huurbaken" : "Beheeromgeving | Huurbaken");

  const [sessionExpiresAt, setSessionExpiresAt] = useState(expiresAt);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [refreshMessage, setRefreshMessage] = useState<string | null>(null);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [isLoggingOut, setIsLoggingOut] = useState(false);
  const [hoveredMonthIndex, setHoveredMonthIndex] = useState<number | null>(null);

  useEffect(() => {
    if (!sidebarOpen) return;
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setSidebarOpen(false);
      }
    }
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [sidebarOpen]);

  const maxMonthlyTotal = Math.max(...MONTHLY_LEADS.map((m) => m.total));

  async function handleRefreshSession() {
    setIsRefreshing(true);
    setRefreshMessage(null);
    try {
      const res = await fetch("/api/admin/refresh", {
        method: "POST",
        credentials: "same-origin",
      });
      if (res.ok) {
        const data = (await res.json()) as { expiresAt?: number };
        if (data.expiresAt) {
          setSessionExpiresAt(data.expiresAt);
        }
        setRefreshMessage(
          isEn ? "Session tokens rotated (+15m access)." : "Sessietokens vernieuwd (+15m toegang)."
        );
      } else {
        router.replace("/admin/login");
      }
    } finally {
      setIsRefreshing(false);
    }
  }

  async function handleLogout() {
    setIsLoggingOut(true);
    try {
      await fetch("/api/admin/logout", {
        method: "POST",
        credentials: "same-origin",
      });
    } finally {
      setIsLoggingOut(false);
      window.location.replace("/admin/login");
    }
  }

  const expiryTimeLabel = new Date(sessionExpiresAt * 1000).toLocaleTimeString(
    isEn ? "en-GB" : "nl-NL",
    { hour: "2-digit", minute: "2-digit" }
  );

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
    <div className="min-h-screen bg-canvas text-ink-900">
      {/* Drawer Backdrop */}
      {sidebarOpen && (
        <div
          aria-hidden="true"
          onClick={() => setSidebarOpen(false)}
          className="fixed inset-0 z-40 bg-forest-950/50 backdrop-blur-[2px] transition-opacity"
        />
      )}

      {/* Slide-Over Hamburger Sidebar Drawer */}
      <aside
        id="admin-sidebar-drawer"
        aria-label={isEn ? "Admin sidebar navigation" : "Beheermenu"}
        aria-hidden={!sidebarOpen}
        className={`fixed inset-y-0 left-0 z-50 flex w-72 flex-col justify-between bg-forest-950 p-6 text-canvas shadow-2xl transition-transform duration-200 ease-out ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full pointer-events-none"
        }`}
      >
        <div>
          <div className="flex items-center justify-between gap-3">
            <Link
              href={SITE_ROUTES.home}
              onClick={() => setSidebarOpen(false)}
              className="inline-block rounded-md"
            >
              <HuurbakenLogo variant="light" size="sm" />
            </Link>
            <button
              type="button"
              onClick={() => setSidebarOpen(false)}
              aria-label={isEn ? "Close menu" : "Menu sluiten"}
              className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-canvas/15 text-canvas/80 transition-colors hover:border-gold-400 hover:text-gold-400"
            >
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
                <path d="M18 6 6 18" />
                <path d="m6 6 12 12" />
              </svg>
            </button>
          </div>

          <p className="mt-8 px-3 text-[11px] font-semibold tracking-[0.16em] text-gold-400 uppercase">
            {isEn ? "Admin Workspace" : "Beheeromgeving"}
          </p>

          <nav aria-label="Admin navigation" className="mt-3 flex flex-col gap-1">
            <Link
              href="/admin"
              onClick={() => setSidebarOpen(false)}
              className="flex items-center gap-3 rounded-xl bg-forest-900 px-3.5 py-2.5 text-sm font-semibold text-canvas"
            >
              <svg
                className="h-4 w-4 text-gold-400"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <rect width="7" height="9" x="3" y="3" rx="1" />
                <rect width="7" height="5" x="14" y="3" rx="1" />
                <rect width="7" height="9" x="14" y="12" rx="1" />
                <rect width="7" height="5" x="3" y="16" rx="1" />
              </svg>
              <span>{isEn ? "Analytics Overview" : "Statistieken & Overzicht"}</span>
            </Link>

            <a
              href="#recent-submissions"
              onClick={() => setSidebarOpen(false)}
              className="flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium text-canvas/75 transition-colors hover:bg-forest-900/60 hover:text-canvas"
            >
              <svg
                className="h-4 w-4 text-canvas/60"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                <path d="M14 2v6h6" />
                <path d="M16 13H8" />
                <path d="M16 17H8" />
              </svg>
              <span>{isEn ? "Recent Submissions" : "Recente aanvragen"}</span>
            </a>

            <Link
              href={SITE_ROUTES.brand}
              onClick={() => setSidebarOpen(false)}
              className="flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium text-canvas/75 transition-colors hover:bg-forest-900/60 hover:text-canvas"
            >
              <svg
                className="h-4 w-4 text-canvas/60"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <circle cx="13.5" cy="6.5" r=".5" fill="currentColor" />
                <circle cx="17.5" cy="10.5" r=".5" fill="currentColor" />
                <circle cx="8.5" cy="7.5" r=".5" fill="currentColor" />
                <circle cx="6.5" cy="12.5" r=".5" fill="currentColor" />
                <path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2z" />
              </svg>
              <span>{isEn ? "Brand Guidelines" : "Huisstijl (/brand)"}</span>
            </Link>

            <Link
              href={SITE_ROUTES.home}
              onClick={() => setSidebarOpen(false)}
              className="flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium text-canvas/75 transition-colors hover:bg-forest-900/60 hover:text-canvas"
            >
              <svg
                className="h-4 w-4 text-canvas/60"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
                <polyline points="15 3 21 3 21 9" />
                <line x1="10" x2="21" y1="14" y2="3" />
              </svg>
              <span>{isEn ? "View Public Site" : "Naar publieke site"}</span>
            </Link>
          </nav>
        </div>

        {/* Session Status Box */}
        <div className="rounded-xl border border-canvas/10 bg-forest-900/80 p-4 text-xs">
          <div className="flex items-center gap-2.5">
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-gold-500 font-display text-xs font-bold text-forest-950 uppercase">
              {username.slice(0, 2)}
            </span>
            <div className="min-w-0">
              <p className="truncate font-semibold text-canvas">{username}</p>
              <p className="text-[11px] text-canvas/65">
                {isEn ? `Access until ${expiryTimeLabel}` : `Toegang tot ${expiryTimeLabel}`}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={handleRefreshSession}
            disabled={isRefreshing}
            className="mt-3 w-full cursor-pointer rounded-lg border border-canvas/20 px-3 py-1.5 text-xs font-medium text-canvas/85 transition-colors hover:border-gold-400 hover:text-gold-400 disabled:opacity-50"
          >
            {isRefreshing
              ? isEn
                ? "Refreshing..."
                : "Vernieuwen..."
              : isEn
                ? "Rotate Session Token"
                : "Vernieuw sessietoken"}
          </button>
        </div>
      </aside>

      {/* Main Workspace */}
      <div className="flex min-w-0 flex-1 flex-col">
        {/* Top Bar */}
        <header className="sticky top-0 z-20 flex flex-wrap items-center justify-between gap-4 border-b border-border bg-surface/95 px-6 py-4 backdrop-blur-md">
          <div className="flex items-center gap-3.5">
            <button
              type="button"
              onClick={() => setSidebarOpen((prev) => !prev)}
              aria-expanded={sidebarOpen}
              aria-controls="admin-sidebar-drawer"
              aria-label={
                sidebarOpen
                  ? isEn
                    ? "Close navigation menu"
                    : "Navigatiemenu sluiten"
                  : isEn
                    ? "Open navigation menu"
                    : "Navigatiemenu openen"
              }
              className="inline-flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-lg border border-border bg-canvas text-forest-900 transition-colors hover:border-forest-900 hover:bg-forest-50"
            >
              <svg
                className="h-5 w-5"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <line x1="4" x2="20" y1="7" y2="7" />
                <line x1="4" x2="20" y1="12" y2="12" />
                <line x1="4" x2="20" y1="17" y2="17" />
              </svg>
            </button>

            <Link href={SITE_ROUTES.home} className="hidden sm:inline-flex">
              <HuurbakenLogo size="sm" showWordmark={false} />
            </Link>

            <div>
              <h1 className="font-display text-lg font-bold text-ink-900 sm:text-xl">
                {isEn ? "Acquisition Analytics Dashboard" : "Aankoop & Aanvragen Dashboard"}
              </h1>
              <p className="text-xs text-ink-500">
                {isEn
                  ? `Signed in as ${username} · Static preview metrics`
                  : `Ingelogd als ${username} · Statische voorbeeldstatistieken`}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <LanguageSwitcher />
            <button
              type="button"
              onClick={handleLogout}
              disabled={isLoggingOut}
              className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-border bg-canvas px-4 py-2 text-xs font-semibold text-forest-900 transition-colors hover:border-forest-900 hover:bg-forest-50 disabled:opacity-60 sm:text-sm"
            >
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
                <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
                <polyline points="16 17 21 12 16 7" />
                <line x1="21" x2="9" y1="12" y2="12" />
              </svg>
              <span>
                {isLoggingOut
                  ? isEn
                    ? "Signing out..."
                    : "Uitloggen..."
                  : isEn
                    ? "Sign Out"
                    : "Uitloggen"}
              </span>
            </button>
          </div>
        </header>

        <main className="mx-auto flex w-full max-w-7xl flex-col gap-8 px-6 py-8">
          {/* Preview Banner & Session Refresh Toast */}
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between rounded-2xl border border-gold-500/30 bg-sand-100 px-5 py-4">
            <div className="flex items-start gap-3">
              <span
                className="mt-1 h-2.5 w-2.5 shrink-0 rounded-full bg-gold-500"
                aria-hidden="true"
              />
              <p className="text-xs leading-relaxed text-ink-900 sm:text-sm">
                <span className="font-semibold text-forest-900">
                  {isEn ? "Static Analytics Preview:" : "Statisch overzicht:"}
                </span>{" "}
                {isEn
                  ? "Charts and recent leads currently display representative sample metrics. Once the public submission form API is connected, this dashboard will reflect live PostgreSQL records."
                  : "Grafieken en recente aanvragen tonen momenteel representatieve voorbeeldcijfers. Zodra het aanvraagformulier is gekoppeld, toont dit dashboard live PostgreSQL-data."}
              </p>
            </div>
            {refreshMessage && (
              <span className="shrink-0 rounded-full border border-success-border bg-success-bg px-3 py-1 text-xs font-semibold text-success">
                {refreshMessage}
              </span>
            )}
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
            {/* Monthly Inquiries Bar Chart */}
            <div className="rounded-2xl border border-border bg-surface p-6 shadow-(--shadow-card) lg:col-span-7">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h2 className="font-display text-base font-bold text-ink-900 sm:text-lg">
                    {isEn ? "Monthly Property Inquiries (6 Months)" : "Maandelijkse woningaanvragen (6 mnd)"}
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

            {/* Property Type & Regional Split */}
            <div className="flex flex-col gap-6 lg:col-span-5">
              {/* Property Types */}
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

              {/* Regional Split */}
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
                        <span className="w-8 text-right font-semibold text-ink-900">
                          {item.share}%
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>

          {/* 3. Recent Property Submissions Preview Table */}
          <section
            id="recent-submissions"
            className="scroll-mt-24 overflow-hidden rounded-2xl border border-border bg-surface shadow-(--shadow-card)"
          >
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border px-6 py-5">
              <div>
                <h2 className="font-display text-base font-bold text-ink-900 sm:text-lg">
                  {isEn ? "Recent Property Submissions (Sample)" : "Recente woningaanvragen (voorbeeld)"}
                </h2>
                <p className="mt-0.5 text-xs text-ink-500">
                  {isEn
                    ? "Preview schema aligned with PropertySubmission & PropertyPhoto (max 10 photos)"
                    : "Voorbeeldweergave op basis van PropertySubmission & PropertyPhoto (max. 10 foto's)"}
                </p>
              </div>
              <span className="rounded-full bg-forest-50 px-3 py-1 text-xs font-semibold text-forest-700">
                PostgreSQL + Prisma
              </span>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full min-w-[780px] text-left text-sm">
                <thead>
                  <tr className="border-b border-border bg-canvas text-xs font-semibold tracking-wider text-ink-500 uppercase">
                    <th className="px-6 py-3.5">{isEn ? "Reference" : "Referentie"}</th>
                    <th className="px-6 py-3.5">{isEn ? "Owner" : "Eigenaar"}</th>
                    <th className="px-6 py-3.5">{isEn ? "Property Address" : "Pandadres"}</th>
                    <th className="px-6 py-3.5">{isEn ? "Type / Units" : "Type / Eenheden"}</th>
                    <th className="px-6 py-3.5">{isEn ? "Photos" : "Foto's"}</th>
                    <th className="px-6 py-3.5">{isEn ? "Status" : "Status"}</th>
                    <th className="px-6 py-3.5">{isEn ? "Received" : "Ontvangen"}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {SAMPLE_SUBMISSIONS.map((lead) => (
                    <tr key={lead.id} className="transition-colors hover:bg-canvas/70">
                      <td className="px-6 py-4 font-mono text-xs font-semibold text-forest-900">
                        {lead.id}
                      </td>
                      <td className="px-6 py-4 font-medium text-ink-900">
                        {lead.owner}
                        <span className="ml-2 rounded bg-sand-100 px-1.5 py-0.5 text-[10px] font-semibold text-forest-900">
                          {lead.locale}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-ink-600">{lead.address}</td>
                      <td className="px-6 py-4 text-ink-600">
                        <span>{isEn ? lead.typeEn : lead.typeNl}</span>
                        <span className="ml-1.5 text-xs text-ink-500">
                          ({lead.units} {lead.units === 1 ? (isEn ? "unit" : "eenheid") : isEn ? "units" : "eenheden"})
                        </span>
                      </td>
                      <td className="px-6 py-4 text-xs font-medium text-forest-700">
                        {lead.photos} / 10
                      </td>
                      <td className="px-6 py-4">
                        <span className="inline-flex rounded-full bg-forest-50 px-2.5 py-1 text-xs font-semibold text-forest-900">
                          {isEn ? lead.statusEn : lead.statusNl}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-xs text-ink-500">
                        {isEn ? lead.dateEn : lead.dateNl}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        </main>
      </div>
    </div>
  );
}
