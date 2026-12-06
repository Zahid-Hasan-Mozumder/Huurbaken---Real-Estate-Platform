import type { CategorizedFaqItem, FaqCategory } from "@/lib/content/faq.nl";

export const FAQ_EN = {
  meta: {
    title: "Frequently Asked Questions",
    description:
      "Find clear answers to common questions about selling your rented residential property or multi-unit building directly to Huurbaken.",
  },
  hero: {
    breadcrumb: "FAQ",
    eyebrow: "Help Center & FAQ",
    title: "Frequently asked questions from property owners",
    description:
      "Search by keyword or filter by topic for clear answers on our purchasing process, tenant rights, valuation, fees, and notary closing.",
    searchPlaceholder: "Search by keyword, e.g. tenants, fees, notary, energy label...",
    clearSearchLabel: "Clear search",
  },
  ui: {
    searchLabel: "Search frequently asked questions",
    clearButton: "Clear",
    topicsHeading: "Topics",
    categoriesAriaLabel: "FAQ categories",
    resultSingular: "result found",
    resultPlural: "results found",
    resultFor: "for",
    getInTouch: "Get in Touch",
  },
  categories: [
    {
      id: "all",
      label: "All Questions",
      description: "Complete overview of all frequently asked questions",
    },
    {
      id: "process",
      label: "Selling Process",
      description: "Submitting details, response times, inspection, and closing",
    },
    {
      id: "tenants",
      label: "Tenants & Leases",
      description: "Tenant protections and ongoing rental agreements",
    },
    {
      id: "valuation",
      label: "Valuation & Costs",
      description: "Offer calculation, brokerage fees, and transfer costs",
    },
    {
      id: "legal",
      label: "Legal & Notary",
      description: "Purchase contracts, financing certainty, privacy, and transfer",
    },
    {
      id: "properties",
      label: "Property Types & Condition",
      description: "Accepted residential assets, maintenance state, and regions",
    },
  ] satisfies readonly FaqCategory[],
  items: [
    // Process
    {
      id: "proc-obligation",
      category: "process",
      question: "Am I obligated to anything when I submit my property through the form?",
      answer:
        "No. Submitting your property details, having an initial consultation, and receiving an offer are always 100% free and non-binding. A sale only takes place if you explicitly accept and sign a formal written purchase agreement.",
    },
    {
      id: "proc-response",
      category: "process",
      question: "How quickly will you contact me after I submit a request?",
      answer:
        "On business days, a dedicated real estate specialist contacts you personally within 24 hours by phone or email, depending on your preference.",
    },
    {
      id: "proc-speed",
      category: "process",
      question: "How fast can the sale and notary closing be completed?",
      answer:
        "Once documents are complete, we can close at the notary in as little as 2 to 4 weeks. If you prefer a longer timeline of several months — for instance for tax planning — we gladly align the closing date with your schedule.",
    },
    {
      id: "proc-viewing",
      category: "process",
      question: "Does my property need to be inspected before I receive a final offer?",
      answer:
        "Based on your submitted details we can usually provide an initial valuation range quickly. Before issuing a final unconditional offer, we typically schedule one brief, discreet inspection arranged thoughtfully around you and your tenant.",
    },
    // Tenants
    {
      id: "ten-rights",
      category: "tenants",
      question: "What happens to my current tenants when I sell to Huurbaken?",
      answer:
        "Your tenants remain comfortably in their home. Under Dutch tenancy law ('koop breekt geen huur'), all rights, obligations, and terms of the existing rental agreement transfer automatically to Huurbaken.",
    },
    {
      id: "ten-inform",
      category: "tenants",
      question: "When and how are my tenants informed about the sale?",
      answer:
        "During initial exploratory discussions, your tenants do not need to be informed, avoiding unnecessary worry. Only when scheduling an inspection or after signing the purchase agreement do we coordinate a courteous, reassuring notice together with you.",
    },
    {
      id: "ten-deposit",
      category: "tenants",
      question: "What happens to the tenant's security deposit at closing?",
      answer:
        "Any tenant security deposit you hold is cleanly settled via the notary completion statement and transferred to Huurbaken, preserving the tenant's full legal claim to their deposit.",
    },
    {
      id: "ten-contract-types",
      category: "tenants",
      question: "Do you buy homes with both indefinite and fixed-term rental contracts?",
      answer:
        "Yes. We acquire properties with indefinite leases, fixed-term contracts, regulated social rent, mid-market rent, and free-sector leases — as well as licensed room-rental and student housing.",
    },
    // Valuation & Costs
    {
      id: "val-price",
      category: "valuation",
      question: "How does Huurbaken determine the purchase price of a rented property?",
      answer:
        "We conduct a transparent calculation factoring in location, property type, floor area, maintenance state, energy rating, homeowners' association (VvE) health, and current rent and lease terms. We gladly walk you through our rationale.",
    },
    {
      id: "val-fees",
      category: "valuation",
      question: "Do I pay brokerage commissions, agency fees, or advisory fees?",
      answer:
        "No. Huurbaken is the direct buyer, not a broker. You pay € 0 in commission, startup fees, photography, or listing charges.",
    },
    {
      id: "val-notary-costs",
      category: "valuation",
      question: "Who pays the notary fees and real estate transfer tax?",
      answer:
        "In the Netherlands, rented properties are sold 'kosten koper' (buyer pays transfer costs). Huurbaken covers transfer tax, land registry fees, and the deed of transfer at the notary. Only standard costs to release an existing seller mortgage remain with the seller.",
    },
    // Legal & Notary
    {
      id: "leg-financing",
      category: "legal",
      question: "Does Huurbaken purchase without a financing contingency?",
      answer:
        "Yes. Because we purchase directly from our own equity, we do not include standard external bank financing contingencies — giving you maximum certainty once the purchase contract is signed.",
    },
    {
      id: "leg-notary",
      category: "legal",
      question: "Does the transfer always take place through a licensed Dutch notary?",
      answer:
        "Always. Every transaction is formally documented in a purchase contract and notarial deed of transfer through a licensed Dutch civil-law notary, with purchase funds routed securely through the notary's escrow account.",
    },
    {
      id: "leg-privacy",
      category: "legal",
      question: "How does Huurbaken protect my personal data and property details?",
      answer:
        "All personal and property details are handled strictly confidentially in compliance with GDPR (AVG). We never share or sell your data to brokers or commercial third parties. See our Privacy Policy page for full details.",
    },
    // Properties & Maintenance
    {
      id: "prop-types",
      category: "properties",
      question: "What types of residential properties and buildings do you acquire?",
      answer:
        "We purchase rented apartments, upper/lower flats, single-family homes, subdivided and unsubdivided residential blocks, multi-family buildings, room-rental houses, and mixed residential-retail buildings — from 1 unit to entire portfolios.",
    },
    {
      id: "prop-maintenance",
      category: "properties",
      question: "Do you also buy properties with deferred maintenance or a low energy rating?",
      answer:
        "Yes. We buy properties in their current ('as-is') condition, including homes with deferred upkeep, older installations, or energy labels D through G. No renovation or touch-up work is needed before selling.",
    },
    {
      id: "prop-regions",
      category: "properties",
      question: "Which regions in the Netherlands does Huurbaken cover?",
      answer:
        "Huurbaken acquires nationwide across the Netherlands — covering the entire Randstad (Amsterdam, Utrecht, Rotterdam, The Hague, Haarlem) as well as mid-sized and major regional cities and surrounding municipalities.",
    },
    {
      id: "prop-partly-vacant",
      category: "properties",
      question: "Do you buy buildings that are partly rented and partly vacant?",
      answer:
        "Yes. Partially rented multi-unit properties or homes whose lease is ending soon are also welcome. Simply note this in your submission or during our intake call.",
    },
  ] satisfies readonly CategorizedFaqItem[],
  emptyState: {
    title: "No questions matched your search",
    description:
      "Try a different keyword, switch categories, or ask your question directly to one of our property specialists.",
    resetLabel: "Show all questions",
  },
  supportCard: {
    eyebrow: "Personal advice",
    title: "Didn't find your answer?",
    description:
      "Our acquisition team is available on business days to review your specific situation in full confidence.",
    ctaPrimary: "Sell Your Property / Ask a Question",
  },
} as const;
