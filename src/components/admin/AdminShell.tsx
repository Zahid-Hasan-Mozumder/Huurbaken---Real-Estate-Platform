"use client";

import { useEffect, useState, type ReactNode } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { HuurbakenLogo } from "@/components/brand/HuurbakenLogo";
import { LanguageSwitcher } from "@/components/layout/LanguageSwitcher";
import { useLanguage } from "@/lib/i18n/LanguageProvider";
import { SITE_ROUTES } from "@/lib/site";

interface AdminShellProps {
  username: string;
  expiresAt: number;
  title: string;
  subtitle: string;
  children: ReactNode;
}

export function AdminShell({
  username,
  expiresAt,
  title,
  subtitle,
  children,
}: AdminShellProps) {
  const pathname = usePathname();
  const router = useRouter();
  const { locale } = useLanguage();
  const isEn = locale === "en";

  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [sessionExpiresAt, setSessionExpiresAt] = useState(expiresAt);
  const [refreshMessage, setRefreshMessage] = useState<string | null>(null);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [isLoggingOut, setIsLoggingOut] = useState(false);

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
          isEn ? "Session tokens rotated (+15m)." : "Sessietokens vernieuwd (+15m)."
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

  const isDashboardActive = pathname === "/admin";
  const isPropertiesActive = pathname.startsWith("/admin/properties");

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
              className={`flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm transition-colors ${
                isDashboardActive
                  ? "bg-forest-900 font-semibold text-canvas"
                  : "font-medium text-canvas/75 hover:bg-forest-900/60 hover:text-canvas"
              }`}
            >
              <svg
                className={`h-4 w-4 ${isDashboardActive ? "text-gold-400" : "text-canvas/60"}`}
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

            <Link
              href="/admin/properties"
              onClick={() => setSidebarOpen(false)}
              className={`flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm transition-colors ${
                isPropertiesActive
                  ? "bg-forest-900 font-semibold text-canvas"
                  : "font-medium text-canvas/75 hover:bg-forest-900/60 hover:text-canvas"
              }`}
            >
              <svg
                className={`h-4 w-4 ${isPropertiesActive ? "text-gold-400" : "text-canvas/60"}`}
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M3 21h18" />
                <path d="M5 21V7l7-4 7 4v14" />
                <path d="M9 21v-6h6v6" />
              </svg>
              <span>{isEn ? "Listed Properties" : "Ingediende panden"}</span>
            </Link>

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

          {refreshMessage && (
            <p className="mt-2 text-center text-[11px] font-medium text-gold-400">
              {refreshMessage}
            </p>
          )}
        </div>
      </aside>

      {/* Main Workspace */}
      <div className="flex min-w-0 flex-1 flex-col">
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

            <Link href="/admin" className="hidden sm:inline-flex">
              <HuurbakenLogo size="sm" showWordmark={false} />
            </Link>

            <div>
              <h1 className="font-display text-lg font-bold text-ink-900 sm:text-xl">{title}</h1>
              <p className="text-xs text-ink-500">{subtitle}</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <Link
              href="/admin/properties"
              className="hidden rounded-lg bg-forest-50 px-3.5 py-2 text-xs font-semibold text-forest-900 transition-colors hover:bg-forest-900 hover:text-canvas sm:inline-flex"
            >
              {isEn ? "Listed Properties" : "Ingediende panden"}
            </Link>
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
          {children}
        </main>
      </div>
    </div>
  );
}
