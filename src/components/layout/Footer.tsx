import Link from "next/link";
import { HuurbakenLogo } from "@/components/brand/HuurbakenLogo";
import {
  FOOTER_LEGAL_LINKS_NL,
  FOOTER_NAV_LINKS_NL,
  SITE_CONTACT,
  SITE_ROUTES,
} from "@/lib/site";

export function Footer() {
  return (
    <footer className="bg-forest-950 text-canvas">
      <div className="mx-auto max-w-7xl px-6 py-16">
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-5">
            <Link href={SITE_ROUTES.home} className="inline-block rounded-md">
              <HuurbakenLogo variant="light" size="md" />
            </Link>
            <p className="mt-5 max-w-md text-sm leading-relaxed text-canvas/75">
              Huurbaken is uw directe en betrouwbare aankooppartner voor verhuurde woningen,
              appartementen en complete woonpanden in Nederland. Discreet, rechtstreeks uit eigen
              vermogen en met respect voor uw huurders.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                href={SITE_ROUTES.contact}
                className="inline-flex items-center justify-center rounded-lg bg-gold-500 px-5 py-2.5 text-sm font-semibold text-forest-950 transition-colors hover:bg-gold-400"
              >
                Verkoop uw woning
              </Link>
            </div>
          </div>

          {/* Navigation Column */}
          <div className="lg:col-span-3">
            <h2 className="font-display text-xs font-semibold tracking-[0.16em] text-gold-400 uppercase">
              Navigatie
            </h2>
            <ul className="mt-4 flex flex-col gap-3">
              {FOOTER_NAV_LINKS_NL.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-sm text-canvas/80 transition-colors hover:text-canvas"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Column */}
          <div className="lg:col-span-4">
            <h2 className="font-display text-xs font-semibold tracking-[0.16em] text-gold-400 uppercase">
              Direct contact
            </h2>
            <ul className="mt-4 flex flex-col gap-3 text-sm text-canvas/80">
              <li>
                <a
                  href={SITE_CONTACT.phoneHref}
                  className="inline-flex items-center gap-2.5 font-medium text-canvas transition-colors hover:text-gold-400"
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
                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                  </svg>
                  <span>{SITE_CONTACT.phoneDisplay}</span>
                </a>
              </li>
              <li>
                <a
                  href={SITE_CONTACT.emailHref}
                  className="inline-flex items-center gap-2.5 font-medium text-canvas transition-colors hover:text-gold-400"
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
                    <rect width="20" height="16" x="2" y="4" rx="2" />
                    <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                  </svg>
                  <span>{SITE_CONTACT.email}</span>
                </a>
              </li>
              <li className="pt-1 text-canvas/70">
                <p>{SITE_CONTACT.addressLine1}</p>
                <p>{SITE_CONTACT.addressLine2}</p>
              </li>
              <li className="text-xs text-canvas/60">{SITE_CONTACT.officeHoursNl}</li>
            </ul>
          </div>
        </div>

        {/* Bottom Legal Bar */}
        <div className="mt-14 flex flex-col gap-4 border-t border-canvas/10 pt-8 text-xs text-canvas/60 sm:flex-row sm:items-center sm:justify-between">
          <p>
            &copy; 2026 {SITE_CONTACT.companyName} · {SITE_CONTACT.kvk} · Alle rechten voorbehouden.
          </p>
          <div className="flex flex-wrap items-center gap-6">
            {FOOTER_LEGAL_LINKS_NL.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="transition-colors hover:text-canvas"
              >
                {item.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
