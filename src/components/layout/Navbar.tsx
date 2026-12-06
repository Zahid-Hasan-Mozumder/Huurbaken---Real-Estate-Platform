"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { HuurbakenLogo } from "@/components/brand/HuurbakenLogo";
import {
  NAVBAR_CTA_NL,
  NAVBAR_LINKS_NL,
  SITE_CONTACT,
  SITE_ROUTES,
} from "@/lib/site";

export function Navbar() {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-surface/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-6 py-4">
        {/* Brand Logo */}
        <Link
          href={SITE_ROUTES.home}
          className="rounded-md focus-visible:outline-2 focus-visible:outline-gold-500"
          onClick={() => setMobileMenuOpen(false)}
        >
          <HuurbakenLogo size="md" />
        </Link>

        {/* Desktop Navigation (5 items total: 4 links + 1 primary CTA) */}
        <nav aria-label="Hoofdnavigatie" className="hidden items-center gap-8 lg:flex">
          {NAVBAR_LINKS_NL.map((item) => {
            const isActive =
              item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`text-sm font-medium transition-colors ${
                  isActive
                    ? "text-forest-900 font-semibold"
                    : "text-ink-600 hover:text-forest-900"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Desktop Right Actions: Accessible Phone + Primary CTA */}
        <div className="hidden items-center gap-5 lg:flex">
          <a
            href={SITE_CONTACT.phoneHref}
            className="inline-flex items-center gap-2 text-sm font-medium text-ink-600 transition-colors hover:text-forest-900"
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

          <Link
            href={NAVBAR_CTA_NL.href}
            className="inline-flex items-center justify-center rounded-lg bg-forest-900 px-5 py-2.5 text-sm font-semibold text-canvas shadow-xs transition-colors hover:bg-forest-950"
          >
            {NAVBAR_CTA_NL.label}
          </Link>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          type="button"
          onClick={() => setMobileMenuOpen((prev) => !prev)}
          aria-expanded={mobileMenuOpen}
          aria-controls="mobile-navigation"
          aria-label={mobileMenuOpen ? "Menu sluiten" : "Menu openen"}
          className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-border text-forest-900 transition-colors hover:bg-forest-50 lg:hidden"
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

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div
          id="mobile-navigation"
          className="border-t border-border bg-surface px-6 pb-6 pt-4 lg:hidden"
        >
          <nav aria-label="Mobiele navigatie" className="flex flex-col gap-1">
            {NAVBAR_LINKS_NL.map((item) => {
              const isActive =
                item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`rounded-lg px-3 py-2.5 text-base font-medium transition-colors ${
                    isActive
                      ? "bg-forest-50 text-forest-900 font-semibold"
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
              href={NAVBAR_CTA_NL.href}
              onClick={() => setMobileMenuOpen(false)}
              className="inline-flex items-center justify-center rounded-lg bg-forest-900 px-5 py-3 text-sm font-semibold text-canvas transition-colors hover:bg-forest-950"
            >
              {NAVBAR_CTA_NL.label}
            </Link>
            <div className="flex flex-col gap-2 pt-1 text-sm text-ink-600">
              <a
                href={SITE_CONTACT.phoneHref}
                className="inline-flex items-center gap-2 hover:text-forest-900"
              >
                <span className="font-medium text-forest-900">Tel:</span>
                <span>{SITE_CONTACT.phoneDisplay}</span>
              </a>
              <a
                href={SITE_CONTACT.emailHref}
                className="inline-flex items-center gap-2 hover:text-forest-900"
              >
                <span className="font-medium text-forest-900">E-mail:</span>
                <span>{SITE_CONTACT.email}</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
