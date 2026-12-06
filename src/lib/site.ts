export const SITE_ROUTES = {
  home: "/",
  howItWorks: "/how-it-works",
  about: "/about",
  faq: "/faq",
  contact: "/contact",
  privacyPolicy: "/privacy-policy",
  brand: "/brand",
} as const;

export const SITE_CONTACT = {
  companyName: "Huurbaken B.V.",
  brandName: "Huurbaken",
  phoneDisplay: "+31 (0)20 808 4210",
  phoneHref: "tel:+31208084210",
  email: "info@huurbaken.nl",
  emailHref: "mailto:info@huurbaken.nl",
  addressLine1: "Herengracht 420",
  addressLine2: "1017 BZ Amsterdam, Nederland",
  officeHoursNl: "Maandag t/m vrijdag: 08:30 – 18:00",
  kvk: "KvK 89421035",
} as const;

export interface NavItem {
  label: string;
  href: string;
}

/** 5-item primary navigation (4 links + 1 prominent conversion CTA button) */
export const NAVBAR_LINKS_NL: readonly NavItem[] = [
  { label: "Home", href: SITE_ROUTES.home },
  { label: "Hoe het werkt", href: SITE_ROUTES.howItWorks },
  { label: "Over ons", href: SITE_ROUTES.about },
  { label: "FAQ", href: SITE_ROUTES.faq },
] as const;

export const NAVBAR_CTA_NL: NavItem = {
  label: "Verkoop uw woning",
  href: SITE_ROUTES.contact,
};

export const FOOTER_NAV_LINKS_NL: readonly NavItem[] = [
  { label: "Home", href: SITE_ROUTES.home },
  { label: "Hoe het werkt", href: SITE_ROUTES.howItWorks },
  { label: "Over ons", href: SITE_ROUTES.about },
  { label: "Veelgestelde vragen", href: SITE_ROUTES.faq },
  { label: "Contact / Verkoop uw woning", href: SITE_ROUTES.contact },
] as const;

export const FOOTER_LEGAL_LINKS_NL: readonly NavItem[] = [
  { label: "Privacybeleid", href: SITE_ROUTES.privacyPolicy },
] as const;
