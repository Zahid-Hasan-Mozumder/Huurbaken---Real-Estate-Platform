import type { Locale } from "@/lib/i18n/types";
import { SITE_ROUTES, type NavItem } from "@/lib/site";

export interface SiteChromeContent {
  navAriaLabel: string;
  mobileNavAriaLabel: string;
  openMenuLabel: string;
  closeMenuLabel: string;
  navLinks: readonly NavItem[];
  navCta: NavItem;
  phoneLabel: string;
  emailLabel: string;
  breadcrumbHome: string;
  footer: {
    description: string;
    primaryCta: string;
    navHeading: string;
    contactHeading: string;
    navLinks: readonly NavItem[];
    legalLinks: readonly NavItem[];
    officeHours: string;
    addressCountry: string;
    rightsReserved: string;
  };
  ctaBanner: {
    eyebrow: string;
    title: string;
    description: string;
    primaryLabel: string;
    secondaryLabel: string;
  };
}

const CHROME_CONTENT: Record<Locale, SiteChromeContent> = {
  nl: {
    navAriaLabel: "Hoofdnavigatie",
    mobileNavAriaLabel: "Mobiele navigatie",
    openMenuLabel: "Menu openen",
    closeMenuLabel: "Menu sluiten",
    navLinks: [
      { label: "Home", href: SITE_ROUTES.home },
      { label: "Hoe het werkt", href: SITE_ROUTES.howItWorks },
      { label: "Over ons", href: SITE_ROUTES.about },
      { label: "FAQ", href: SITE_ROUTES.faq },
    ],
    navCta: { label: "Verkoop uw woning", href: SITE_ROUTES.contact },
    phoneLabel: "Tel:",
    emailLabel: "E-mail:",
    breadcrumbHome: "Home",
    footer: {
      description:
        "Huurbaken is uw directe en betrouwbare aankooppartner voor verhuurde woningen, appartementen en complete woonpanden in Nederland. Discreet, rechtstreeks uit eigen vermogen en met respect voor uw huurders.",
      primaryCta: "Verkoop uw woning",
      navHeading: "Navigatie",
      contactHeading: "Direct contact",
      navLinks: [
        { label: "Home", href: SITE_ROUTES.home },
        { label: "Hoe het werkt", href: SITE_ROUTES.howItWorks },
        { label: "Over ons", href: SITE_ROUTES.about },
        { label: "Veelgestelde vragen", href: SITE_ROUTES.faq },
        { label: "Contact / Verkoop uw woning", href: SITE_ROUTES.contact },
      ],
      legalLinks: [{ label: "Privacybeleid", href: SITE_ROUTES.privacyPolicy }],
      officeHours: "Maandag t/m vrijdag: 08:30 – 18:00",
      addressCountry: "1017 BZ Amsterdam, Nederland",
      rightsReserved: "Alle rechten voorbehouden.",
    },
    ctaBanner: {
      eyebrow: "Vrijblijvend voorstel ontvangen",
      title: "Wilt u uw verhuurde woning of pand direct en discreet verkopen?",
      description:
        "Laat uw gegevens achter voor een vrijblijvende waardebepaling of bespreek uw situatie direct met ons aankoopteam in Amsterdam.",
      primaryLabel: "Verkoop uw woning",
      secondaryLabel: "Vraag gratis advies aan",
    },
  },
  en: {
    navAriaLabel: "Main navigation",
    mobileNavAriaLabel: "Mobile navigation",
    openMenuLabel: "Open menu",
    closeMenuLabel: "Close menu",
    navLinks: [
      { label: "Home", href: SITE_ROUTES.home },
      { label: "How It Works", href: SITE_ROUTES.howItWorks },
      { label: "About Us", href: SITE_ROUTES.about },
      { label: "FAQ", href: SITE_ROUTES.faq },
    ],
    navCta: { label: "Sell Your Property", href: SITE_ROUTES.contact },
    phoneLabel: "Phone:",
    emailLabel: "Email:",
    breadcrumbHome: "Home",
    footer: {
      description:
        "Huurbaken is your direct, reliable acquisition partner for rented residential homes, apartments, and multi-unit buildings across the Netherlands. Discreet, equity-backed, and respectful of your tenants.",
      primaryCta: "Sell Your Property",
      navHeading: "Navigation",
      contactHeading: "Direct Contact",
      navLinks: [
        { label: "Home", href: SITE_ROUTES.home },
        { label: "How It Works", href: SITE_ROUTES.howItWorks },
        { label: "About Us", href: SITE_ROUTES.about },
        { label: "Frequently Asked Questions", href: SITE_ROUTES.faq },
        { label: "Contact / Sell Your Property", href: SITE_ROUTES.contact },
      ],
      legalLinks: [{ label: "Privacy Policy", href: SITE_ROUTES.privacyPolicy }],
      officeHours: "Monday to Friday: 08:30 – 18:00 CET",
      addressCountry: "1017 BZ Amsterdam, Netherlands",
      rightsReserved: "All rights reserved.",
    },
    ctaBanner: {
      eyebrow: "Request a non-binding offer",
      title: "Looking to sell your rented property or building directly and discreetly?",
      description:
        "Share your property details for a non-binding valuation or speak directly with our acquisition team in Amsterdam.",
      primaryLabel: "Sell Your Property",
      secondaryLabel: "Request a Free Consultation",
    },
  },
};

export function getSiteChrome(locale: Locale): SiteChromeContent {
  return CHROME_CONTENT[locale];
}
