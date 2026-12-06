import type { PrivacySection } from "@/lib/content/privacy-policy.nl";

export const PRIVACY_POLICY_EN = {
  meta: {
    title: "Privacy Policy",
    description:
      "Learn how Huurbaken B.V. handles your personal information and submitted property details securely in compliance with GDPR (AVG).",
  },
  hero: {
    breadcrumb: "Privacy Policy",
    eyebrow: "GDPR / AVG Privacy Statement",
    title: "Huurbaken Privacy Policy",
    description:
      "Discretion and responsible data protection sit at the heart of our service. This policy explains clearly what personal data we collect, why we process it, and how you can exercise your privacy rights.",
  },
  lastUpdatedLabel: "Last updated",
  lastUpdatedValue: "December 1, 2026",
  tocTitle: "Table of Contents",
  tocAriaLabel: "Privacy policy table of contents",
  contactFormCta: "Go to contact form",
  sections: [
    {
      id: "verwerkingsverantwoordelijke",
      number: "1",
      title: "Who we are",
      paragraphs: [
        "Huurbaken B.V., located at Herengracht 420, 1017 BZ Amsterdam, Netherlands (KvK 89421035), is the data controller responsible for processing personal data as described in this Privacy Policy.",
        "We process all personal data strictly in compliance with the General Data Protection Regulation (GDPR / EU 2016/679) and the Dutch GDPR Implementation Act (Uitvoeringswet AVG).",
      ],
    },
    {
      id: "welke-gegevens",
      number: "2",
      title: "What personal data we collect",
      paragraphs: [
        "When you complete our property submission or contact form, call us, or email our team, we may process the following information:",
      ],
      bullets: [
        "Identification & contact details: full name, email address, and telephone number.",
        "Property details: property address, property type, number of units, current rental status, and any additional information you choose to share.",
        "Consent record: confirmation and timestamp of your consent to this Privacy Policy.",
        "Security & technical metadata: minimal technical request checks used solely to prevent automated spam, abuse, and accidental duplicate submissions.",
      ],
    },
    {
      id: "doeleinden-rechtsgrond",
      number: "3",
      title: "Purposes and legal bases for processing",
      paragraphs: [
        "We process your personal information strictly for clear, specified purposes and never for unsolicited commercial resale:",
      ],
      bullets: [
        "Reviewing your property inquiry and contacting you personally (legal basis: pre-contractual steps taken at your request and your explicit consent).",
        "Preparing a non-binding valuation, purchase offer, and — upon mutual agreement — executing a purchase contract (legal basis: performance of a contract).",
        "Protecting our website and forms against automated spam, malicious payloads, and duplicate submissions (legal basis: legitimate interest).",
        "Complying with legal obligations, including statutory fiscal retention and notarial identification duties (legal basis: legal obligation).",
      ],
    },
    {
      id: "bewaartermijnen",
      number: "4",
      title: "Data retention periods",
      paragraphs: [
        "Huurbaken does not retain your personal data longer than strictly necessary to fulfill the purposes for which it was collected.",
      ],
      bullets: [
        "Inquiries that do not result in a transaction are deleted or anonymized no later than 12 months after our last contact, or sooner upon your request.",
        "Files relating to completed real estate transactions are retained in line with statutory Dutch tax and civil retention periods (typically 7 years).",
      ],
    },
    {
      id: "delen-met-derden",
      number: "5",
      title: "Sharing data with third parties",
      paragraphs: [
        "Your details remain strictly confidential with Huurbaken. We never sell or pass your data to real estate brokers, lead aggregators, or marketing third parties.",
        "We only share information with third parties when strictly required for our service or by law:",
      ],
      bullets: [
        "Vetted IT and hosting infrastructure providers bound by formal data processing agreements.",
        "A licensed Dutch civil-law notary, appraiser, or building inspector — strictly when you have agreed to proceed with an inspection or transaction.",
      ],
    },
    {
      id: "beveiliging",
      number: "6",
      title: "Security of your personal data",
      paragraphs: [
        "Huurbaken applies appropriate technical and organizational safeguards to protect your data against misuse, loss, unauthorized access, or disclosure:",
      ],
      bullets: [
        "All traffic and form submissions are encrypted in transit via HTTPS/TLS.",
        "Submitted payloads undergo strict server-side validation, secure storage, and role-restricted access limited to authorized acquisition staff.",
        "Active technical protections against spam, automated bots, and abusive request patterns.",
      ],
    },
    {
      id: "uw-rechten",
      number: "7",
      title: "Your rights under the GDPR",
      paragraphs: [
        "You remain in full control of your personal information. Under the GDPR, you have the right to:",
      ],
      bullets: [
        "Access: request an overview of the personal data we hold about you.",
        "Rectification: have inaccurate or incomplete data corrected.",
        "Erasure ('right to be forgotten'): request deletion of your personal data where no statutory retention duty applies.",
        "Restriction of processing, objection to processing, and data portability.",
        "Withdraw your consent at any time.",
        "Lodge a complaint with the Dutch Data Protection Authority (Autoriteit Persoonsgegevens, autoriteitpersoonsgegevens.nl).",
      ],
    },
    {
      id: "contact-privacy",
      number: "8",
      title: "Privacy questions and requests",
      paragraphs: [
        "To exercise any of your rights or ask questions regarding this Privacy Policy, please email info@huurbaken.nl or call +31 (0)20 808 4210. We respond within 14 days.",
        "Huurbaken may update this Privacy Policy as our services or applicable laws evolve. The latest version is always published on this page.",
      ],
    },
  ] satisfies readonly PrivacySection[],
} as const;
