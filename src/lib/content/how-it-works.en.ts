import type { ComparisonRow, ProcessStage } from "@/lib/content/how-it-works.nl";

export const HOW_IT_WORKS_EN = {
  meta: {
    title: "How It Works",
    description:
      "Discover step by step how Huurbaken purchases rented residential properties and buildings directly, discreetly, and with zero brokerage fees.",
  },
  hero: {
    breadcrumb: "How It Works",
    eyebrow: "Transparent acquisition process",
    title: "From initial inquiry to notary transfer — clear, calm, and without surprises.",
    description:
      "Huurbaken acquires rented residential properties and multi-unit buildings directly from our own equity. Avoid months on the open market, intrusive viewings, and uncertain financing contingencies.",
  },
  stagesHeader: {
    eyebrow: "Four clear stages",
    title: "How a direct sale to Huurbaken works",
    subtitle:
      "You work with one dedicated contact person throughout the entire journey and remain in complete control of every decision.",
  },
  stages: [
    {
      number: "01",
      timing: "Day 1 · 2 minutes",
      title: "Share your property and contact details",
      summary:
        "Submit your rented apartment, house, or residential building via our online form or call our team directly.",
      details: [
        "Basic details such as address, property type, and unit count are all we need to start.",
        "No formal dossier or property photography is required upfront.",
        "Your information is treated strictly confidentially and never shared with brokers or third parties.",
      ],
    },
    {
      number: "02",
      timing: "Within 24 hours",
      title: "Personal intake & initial indication",
      summary:
        "Within one business day, an experienced real estate specialist contacts you to discuss the rental setup and your timeline.",
      details: [
        "We discuss current rental income, lease types, and your preferred closing schedule.",
        "You receive honest feedback on feasibility and an initial valuation range right away.",
        "Completely free of charge and with zero obligation.",
      ],
    },
    {
      number: "03",
      timing: "Within 3 – 5 business days",
      title: "Discreet walkthrough & substantiated offer",
      summary:
        "When appropriate, we arrange a single brief, respectful inspection (mindful of your tenants) and review the core documents.",
      details: [
        "No crowded open houses or repeated disturbances for your tenants.",
        "We review location, maintenance condition, energy label, VvE status, and rental agreements.",
        "You receive a clear, written, non-binding purchase offer with no hidden clauses.",
      ],
    },
    {
      number: "04",
      timing: "On your chosen date",
      title: "Purchase agreement & secure notary closing",
      summary:
        "Happy with the price and terms? We formalize the agreement and coordinate the entire transfer through a licensed Dutch notary.",
      details: [
        "No bank financing contingency: we buy directly from our own capital.",
        "Flexible transfer date — close within weeks or align with a future fiscal date.",
        "After completion, we send a courteous, reassuring introduction to your tenants.",
      ],
    },
  ] satisfies readonly ProcessStage[],
  comparison: {
    eyebrow: "Comparison",
    title: "Selling directly to Huurbaken vs. via a traditional broker",
    subtitle:
      "Selling a tenanted residential property requires a fundamentally different approach than selling a vacant home. Compare the difference at a glance.",
    columns: {
      topic: "Aspect",
      huurbaken: "Direct to Huurbaken",
      traditional: "Traditional broker",
    },
    rows: [
      {
        topic: "Brokerage & marketing fees",
        huurbaken: "€ 0 commission or advertising fees",
        traditional: "1% – 2% commission plus startup & portal fees",
      },
      {
        topic: "Discretion & privacy",
        huurbaken: "100% off-market, no public listings or signage",
        traditional: "Public online listings and exterior signage",
      },
      {
        topic: "Peace of mind for tenants",
        huurbaken: "At most one brief, pre-arranged inspection",
        traditional: "Multiple viewing rounds with prospective buyers",
      },
      {
        topic: "Financing certainty",
        huurbaken: "Direct equity purchase, no financing contingency",
        traditional: "Typically 4 – 8 weeks of financing uncertainty",
      },
      {
        topic: "Property condition",
        huurbaken: "Purchased as-is — no repairs or refurbishing needed",
        traditional: "Often advised to repair or upgrade before listing",
      },
      {
        topic: "Timeline & flexibility",
        huurbaken: "Offer within days, closing aligned with your schedule",
        traditional: "Typically 3 to 6 months to final completion",
      },
    ] satisfies readonly ComparisonRow[],
  },
  valuationAndDocs: {
    valuationEyebrow: "Transparent valuation",
    valuationTitle: "How do we calculate our purchase offer?",
    valuationIntro:
      "Our offer is built on a transparent, realistic real estate valuation — with no unexpected adjustments later.",
    valuationFactors: [
      {
        title: "Location & market demand",
        description:
          "Neighborhood quality, accessibility, local housing demand, and long-term value resilience.",
      },
      {
        title: "Rental setup & contracts",
        description:
          "Base rent, lease type, Dutch tenant protections, and applicable points valuation (WWS).",
      },
      {
        title: "Structural condition & energy",
        description:
          "Current maintenance state, energy label, and future sustainability investments we absorb.",
      },
      {
        title: "Legal & ownership structure",
        description:
          "Freehold or leasehold (erfpacht), VvE reserves, and subdivision or zoning details.",
      },
    ],
    docsEyebrow: "Preparation",
    docsTitle: "Which documents help later on?",
    docsIntro:
      "You need nothing to submit an initial request. Only once you wish to move toward a final offer do we review a few standard items together:",
    docsList: [
      "Copy of current lease agreement(s) and rent roll overview",
      "If available: energy label and recent WOZ valuation notice",
      "For apartments: relevant VvE documents (maintenance plan, annual accounts, monthly fee)",
      "Any notable details regarding maintenance, leasehold, or renovations",
    ],
    docsReassurance:
      "Missing some paperwork right now? No problem at all — our team happily helps gather or retrieve any missing information.",
  },
} as const;
