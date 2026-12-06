"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { HuurbakenLogo } from "@/components/brand/HuurbakenLogo";
import { LanguageSwitcher } from "@/components/layout/LanguageSwitcher";
import { getSiteChrome } from "@/lib/i18n/chrome";
import { useLanguage } from "@/lib/i18n/LanguageProvider";
import { SITE_CONTACT, SITE_ROUTES } from "@/lib/site";

export function Navbar() {
  const pathname = usePathname();
  const { locale } = useLanguage();
  const chrome = getSiteChrome(locale);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-surface/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-6 py-4">
        {/* Brand Logo */}
        <Link
          href={SITE_ROUTES.home}
          className="rounded-md focus-visible:outline-2 focus-visible:outline-gold-500"
          onClick={() => setMobileMenuOpen(false)}
        >
          <HuurbakenLogo size="md" />
        </Link>

        {/* Desktop Navigation (5 primary items: 4 links + 1 CTA button) */}
        <nav aria-label={chrome.navAriaLabel} className="hidden items-center gap-7 lg:flex">
          {chrome.navLinks.map((item) => {
            const isActive =
              item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`text-sm font-medium transition-colors ${
                  isActive
                    ? "font-semibold text-forest-900"
                    : "text-ink-600 hover:text-forest-900"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Desktop Right Actions: Language Switcher + Phone + Primary CTA */}
        <div className="hidden items-center gap-4 lg:flex">
          <a
            href={SITE_CONTACT.phoneHref}
            className="hidden items-center gap-1.5 text-sm font-medium text-ink-600 transition-colors hover:text-forest-900 xl:inline-flex"
          >
            <svg
              className="h-4 w-4 text-gold-600"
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
            <span>{SITE_CONTACT.phoneDisplay}</span>
          </a>

          <LanguageSwitcher />

          <Link
            href={chrome.navCta.href}
            className="inline-flex items-center justify-center rounded-lg bg-forest-900 px-5 py-2.5 text-sm font-semibold text-canvas shadow-xs transition-colors hover:bg-forest-950"
          >
            {chrome.navCta.label}
          </Link>
        </div>

        {/* Mobile Right Controls: Always-visible Language Switcher + Menu Toggle */}
        <div className="flex items-center gap-2.5 lg:hidden">
          <LanguageSwitcher />
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation"
            aria-label={mobileMenuOpen ? chrome.closeMenuLabel : chrome.openMenuLabel}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-border text-forest-900 transition-colors hover:bg-forest-50"
          >
            {mobileMenuOpen ? (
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
                <path d="M18 6 6 18" />
                <path d="m6 6 12 12" />
              </svg>
            ) : (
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
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div
          id="mobile-navigation"
          className="border-t border-border bg-surface px-6 pb-6 pt-4 lg:hidden"
        >
          <nav aria-label={chrome.mobileNavAriaLabel} className="flex flex-col gap-1">
            {chrome.navLinks.map((item) => {
              const isActive =
                item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`rounded-lg px-3 py-2.5 text-base font-medium transition-colors ${
                    isActive
                      ? "bg-forest-50 font-semibold text-forest-900"
                      : "text-ink-600 hover:bg-canvas hover:text-forest-900"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="mt-4 flex flex-col gap-3 border-t border-border pt-4">
            <Link
              href={chrome.navCta.href}
              onClick={() => setMobileMenuOpen(false)}
              className="inline-flex items-center justify-center rounded-lg bg-forest-900 px-5 py-3 text-sm font-semibold text-canvas transition-colors hover:bg-forest-950"
            >
              {chrome.navCta.label}
            </Link>
            <div className="flex flex-col gap-2 pt-1 text-sm text-ink-600">
              <a
                href={SITE_CONTACT.phoneHref}
                className="inline-flex items-center gap-2 hover:text-forest-900"
              >
                <span className="font-medium text-forest-900">{chrome.phoneLabel}</span>
                <span>{SITE_CONTACT.phoneDisplay}</span>
              </a>
              <a
                href={SITE_CONTACT.emailHref}
                className="inline-flex items-center gap-2 hover:text-forest-900"
              >
                <span className="font-medium text-forest-900">{chrome.emailLabel}</span>
                <span>{SITE_CONTACT.email}</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
