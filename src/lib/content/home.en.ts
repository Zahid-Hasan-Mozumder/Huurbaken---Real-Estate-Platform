import type {
  BenefitItem,
  FaqItem,
  NextStepItem,
  PillarItem,
  ProcessStep,
  PropertyTypeCard,
  TrustMetric,
} from "@/lib/content/home.nl";

export const HOME_CONTENT_EN = {
  hero: {
    eyebrow: "Direct residential acquisitions across the Netherlands",
    headline: "Sell your rented property directly, discreetly, and with complete certainty.",
    subheadline:
      "Huurbaken purchases rented residential homes, apartments, and multi-unit buildings directly from owners. Zero brokerage fees, existing tenants stay protected, and closing happens on your schedule.",
    primaryCta: "Sell Your Property",
    secondaryCta: "Request a Free Consultation",
    directContactLabel: "Prefer to speak directly with a specialist?",
    floatingBadgeTitle: "Direct acquisition with tenants in place",
    floatingBadgeCopy: "Own equity · Zero brokerage fees · Existing leases fully respected",
    heroImage: "/images/hero-dutch-residence.jpg",
    heroImageAlt:
      "Dutch residential townhouses and contemporary brick apartment facade in warm golden light",
  },
  trustBar: [
    {
      value: "100%",
      label: "Direct buyer",
      detail: "Equity-backed acquisitions with no third-party financing contingency",
    },
    {
      value: "< 24 hrs",
      label: "Personal response",
      detail: "Prompt, discreet follow-up from a dedicated property specialist",
    },
    {
      value: "€ 0",
      label: "Brokerage fees",
      detail: "No agency commission, startup fees, or hidden intermediary charges",
    },
    {
      value: "Nationwide",
      label: "Tenants stay",
      detail: "Existing rental agreements and tenant rights are honored in full",
    },
  ] satisfies readonly TrustMetric[],
  howWeBuy: {
    eyebrow: "How we buy",
    title: "How Huurbaken purchases rented properties directly",
    lead: "Selling a tenanted property on the open market often takes months, unsettles tenants, and creates financing uncertainty. Huurbaken removes that friction by stepping in directly as a dedicated, well-capitalized buyer.",
    body: "We specialize in rented residential real estate throughout the Netherlands — from single rented apartments to entire multi-unit buildings and residential portfolios. You receive a clear, transparent offer grounded in current rental income, location, and condition.",
    ctaLabel: "Learn more about our process",
    pillars: [
      {
        title: "Directly from owner to buyer",
        description:
          "You deal directly with our acquisition team. No listing agents, no public listings, and no unpredictable bidding rounds.",
      },
      {
        title: "Acquired with tenants in place",
        description:
          "Existing lease agreements and tenant protections carry over seamlessly, preserving stability and peace of mind for your tenants.",
      },
      {
        title: "Certain closing from own equity",
        description:
          "Because we purchase using our own capital, we offer maximum transaction certainty and a smooth notary transfer.",
      },
    ] satisfies readonly PillarItem[],
  },
  benefits: {
    eyebrow: "Your benefits",
    title: "Why property owners sell directly to Huurbaken",
    subtitle:
      "No hassle, no hidden fees, and no uncertainty. We combine institutional financial strength with personal, discreet guidance.",
    items: [
      {
        id: "no-fees",
        title: "No brokerage or listing fees",
        description:
          "Save thousands in agency commissions, photography, and marketing fees. Our offer is net and straightforward.",
      },
      {
        id: "discretion",
        title: "Complete discretion",
        description:
          "No for-sale signs, no public property portals, and no parades of strangers touring your tenants' homes.",
      },
      {
        id: "certainty",
        title: "Equity-backed certainty",
        description:
          "We purchase directly without external bank financing contingencies. Once agreed, your sale is genuinely secure.",
      },
      {
        id: "tenants",
        title: "Respectful tenant transition",
        description:
          "Current tenants remain comfortably in their home under their existing lease. After closing, we arrange a courteous introduction.",
      },
      {
        id: "flexible-date",
        title: "Flexible closing schedule",
        description:
          "Need liquidity quickly or prefer to transfer several months from now? We align the notary closing date with your plans.",
      },
      {
        id: "full-service",
        title: "End-to-end notary coordination",
        description:
          "From drafting the purchase agreement to coordinating documents with a licensed Dutch notary, one dedicated point of contact handles everything.",
      },
    ] satisfies readonly BenefitItem[],
  },
  process: {
    eyebrow: "Step-by-step purchasing process",
    title: "Four clear steps to a secure direct sale",
    subtitle:
      "Clear communication and short lines of contact. You know exactly where you stand at every stage.",
    ctaLabel: "Explore the full process",
    steps: [
      {
        step: "01",
        title: "Share property details",
        description:
          "Complete our short form in two minutes with your contact and property details, or call our team directly.",
      },
      {
        step: "02",
        title: "Personal review within 24 hours",
        description:
          "A dedicated acquisition advisor discusses the rental situation, your goals, and any questions — with zero obligation.",
      },
      {
        step: "03",
        title: "Discreet inspection & clear offer",
        description:
          "After a quiet, respectful walkthrough and document review, you receive a transparent, well-substantiated offer.",
      },
      {
        step: "04",
        title: "Notary transfer",
        description:
          "Happy with the terms? We formalize everything through a licensed Dutch notary and close on your chosen date.",
      },
    ] satisfies readonly ProcessStep[],
  },
  propertyTypes: {
    eyebrow: "What we acquire",
    title: "Types of rented properties and buildings we accept",
    subtitle:
      "From a single rented apartment to a substantial residential portfolio, Huurbaken evaluates rented residential assets across the Netherlands.",
    cards: [
      {
        id: "apartments",
        title: "Rented apartments",
        subtitle: "Urban & regional",
        description:
          "Self-contained apartments, upper and ground-floor flats, and studios — with or without an active homeowners' association (VvE).",
        highlights: [
          "With ongoing indefinite or fixed-term rental contracts",
          "Including deferred maintenance or lower energy ratings",
          "Across the Randstad and regional Dutch cities",
        ],
        image: "/images/property-apartment.jpg",
        imageAlt: "Contemporary Dutch residential apartment building in warm sunlight",
      },
      {
        id: "family-homes",
        title: "Rented single-family homes",
        subtitle: "Residential neighborhoods",
        description:
          "Terraced houses, corner homes, semi-detached, and detached houses with existing tenants in place.",
        highlights: [
          "Individual properties or multiple homes together",
          "Long-standing tenancies are completely welcome",
          "Fast clarity on realistic market-aligned value",
        ],
        image: "/images/property-family-home.jpg",
        imageAlt: "Classic Dutch brick terraced family homes along a tree-lined street",
      },
      {
        id: "multi-unit",
        title: "Multi-unit buildings & portfolios",
        subtitle: "Residential blocks & investments",
        description:
          "Complete residential buildings, subdivided and unsubdivided blocks, licensed room-rental properties, and mixed residential-retail buildings.",
        highlights: [
          "From 2 to 50+ residential units in a single transaction",
          "Discreet acquisition without disrupting building residents",
          "Smooth coordination alongside your tax or legal advisor",
        ],
        image: "/images/property-multi-unit.jpg",
        imageAlt: "Stately 1930s Dutch brick multi-unit corner residential building",
      },
    ] satisfies readonly PropertyTypeCard[],
    footnoteLabel: "Unsure whether your property fits?",
    footnoteText:
      "We also consider properties with ground lease (erfpacht), energy-upgrade needs, or mixed residential-commercial zoning. Reach out with no obligation for a quick assessment.",
    footnoteCta: "Request a Free Consultation",
  },
  faq: {
    eyebrow: "Frequently asked questions",
    title: "Clear answers for residential property owners",
    subtitle:
      "Have specific questions about your rented home, closing timeline, or tenant protections? Browse the most common questions below.",
    allFaqCta: "View all frequently asked questions",
    contactPrompt: "Don't see your question listed?",
    contactCta: "Get in Touch",
    items: [
      {
        id: "tenants",
        question: "What happens to my current tenants if I sell to Huurbaken?",
        answer:
          "Your tenants stay right where they are. Under Dutch tenancy law ('koop breekt geen huur'), existing rental contracts continue unchanged. Huurbaken assumes all lease rights and obligations and arranges a polite personal introduction after closing.",
      },
      {
        id: "obligation",
        question: "Am I committed to anything when I submit my property details?",
        answer:
          "No. Submitting your details and receiving an initial assessment or purchase offer is always 100% free and non-binding. You decide calmly whether our price and terms fit your situation.",
      },
      {
        id: "valuation",
        question: "How does Huurbaken determine the purchase price of a rented property?",
        answer:
          "We base our offer on a transparent review of location, property type, floor area, energy rating, maintenance condition, and current lease terms (including contract type and base rent), ensuring a realistic, well-supported offer.",
      },
      {
        id: "costs",
        question: "Do I pay brokerage commissions or advisory fees?",
        answer:
          "No. Because Huurbaken is the direct buyer rather than an intermediary, you pay € 0 in brokerage commission, startup fees, or marketing costs.",
      },
      {
        id: "timeline",
        question: "How quickly can the sale and notary transfer be completed?",
        answer:
          "We respond personally within 24 hours of your inquiry. If you wish to close rapidly, transfer at the notary can take place within a few weeks — or several months later if you prefer a longer timeline.",
      },
      {
        id: "maintenance",
        question: "Do you also buy properties with deferred maintenance or a low energy label?",
        answer:
          "Yes. We buy properties in their current ('as-is') condition, including homes needing renovation or sustainability upgrades. You do not need to repair, paint, or refurbish anything prior to selling.",
      },
    ] satisfies readonly FaqItem[],
  },
  nextSteps: {
    eyebrow: "After submitting your request",
    title: "What happens once you leave your details?",
    subtitle:
      "No call centers and no sales pressure — just a clear, personal, and confidential follow-up.",
    steps: [
      {
        badge: "Step 1 · Immediate",
        title: "Confidential receipt & response within 24 hours",
        description:
          "Your submission goes straight to our acquisition team and is kept strictly confidential. Within one business day, a dedicated advisor calls or emails you personally.",
      },
      {
        badge: "Step 2 · Within a few days",
        title: "Non-binding evaluation & concrete offer",
        description:
          "We briefly review your goals and lease details, schedule a discreet walkthrough if needed, and present a clear, substantiated offer.",
      },
      {
        badge: "Step 3 · On your timeline",
        title: "Certain transfer at the notary",
        description:
          "Take all the time you need to decide. Once you agree, we coordinate the complete notary transfer through to handover and tenant notification.",
      },
    ] satisfies readonly NextStepItem[],
  },
  finalCta: {
    eyebrow: "Non-binding consultation",
    title: "Curious what a direct offer for your rented property or building looks like?",
    description:
      "Submit your property details in minutes or contact our Amsterdam acquisition team directly for a free, confidential consultation.",
    primaryCta: "Sell Your Property",
    secondaryCta: "Get in Touch",
  },
} as const;
