export type FaqCategoryId =
  | "all"
  | "process"
  | "tenants"
  | "valuation"
  | "legal"
  | "properties";

export interface FaqCategory {
  id: FaqCategoryId;
  label: string;
  description: string;
}

export interface CategorizedFaqItem {
  id: string;
  category: Exclude<FaqCategoryId, "all">;
  question: string;
  answer: string;
}

export const FAQ_NL = {
  meta: {
    title: "Veelgestelde vragen",
    description:
      "Vind direct antwoord op alle veelgestelde vragen over het rechtstreeks verkopen van uw verhuurde woning of woonpand aan Huurbaken.",
  },
  hero: {
    breadcrumb: "FAQ",
    eyebrow: "Kennisbank & FAQ",
    title: "Veelgestelde vragen van vastgoedeigenaren",
    description:
      "Zoek direct op trefwoord of filter per onderwerp voor heldere antwoorden over het aankoopproces, huurdersrechten, kosten en de notariële overdracht.",
    searchPlaceholder: "Zoek op trefwoord, bijv. huurders, kosten, notaris, energielabel...",
    clearSearchLabel: "Zoekopdracht wissen",
  },
  categories: [
    {
      id: "all",
      label: "Alle vragen",
      description: "Volledig overzicht van alle veelgestelde vragen",
    },
    {
      id: "process",
      label: "Verkoopproces",
      description: "Aanmelden, reactietijd, opname en levering",
    },
    {
      id: "tenants",
      label: "Huurders & Contracten",
      description: "Rechten van huurders en lopende huurovereenkomsten",
    },
    {
      id: "valuation",
      label: "Waardering & Kosten",
      description: "Prijsbepaling, makelaarskosten en voorwaarden",
    },
    {
      id: "legal",
      label: "Juridisch & Notaris",
      description: "Koopakte, financiering, privacy en overdracht",
    },
    {
      id: "properties",
      label: "Pandtypen & Onderhoud",
      description: "Welke woningen, onderhoudsstaat en regio's",
    },
  ] satisfies readonly FaqCategory[],
  items: [
    // Process
    {
      id: "proc-obligation",
      category: "process",
      question: "Zit ik ergens aan vast wanneer ik mijn woning via het formulier aanmeld?",
      answer:
        "Nee. Uw aanvraag, het eerste kennismakingsgesprek en het ontvangen van een aankoopvoorstel zijn altijd 100% vrijblijvend en kosteloos. Pas wanneer u expliciet akkoord gaat en een schriftelijke koopovereenkomst ondertekent, komt de verkoop tot stand.",
    },
    {
      id: "proc-response",
      category: "process",
      question: "Hoe snel nemen jullie contact op na mijn aanvraag?",
      answer:
        "Op werkdagen neemt een vaste vastgoedspecialist binnen 24 uur persoonlijk contact met u op via telefoon of e-mail — afhankelijk van uw voorkeur.",
    },
    {
      id: "proc-speed",
      category: "process",
      question: "Hoe snel kan de verkoop en overdracht bij de notaris plaatsvinden?",
      answer:
        "Indien alle stukken compleet zijn, kunnen wij al binnen 2 tot 4 weken passeren bij de notaris. Heeft u liever een langere overdrachtstermijn van enkele maanden, bijvoorbeeld om fiscale redenen? Dan passen wij de passeerdatum graag aan op uw planning.",
    },
    {
      id: "proc-viewing",
      category: "process",
      question: "Moet mijn woning eerst bezichtigd worden voordat ik een definitief bod ontvang?",
      answer:
        "Op basis van uw gegevens kunnen wij vaak al snel een eerste richtprijs afgeven. Voor een definitief, onvoorwaardelijk bod plannen wij doorgaans één korte en discrete opname ter plaatse in, volledig afgestemd op u en uw huurder.",
    },
    // Tenants
    {
      id: "ten-rights",
      category: "tenants",
      question: "Wat gebeurt er met mijn huidige huurders als ik aan Huurbaken verkoop?",
      answer:
        "Uw huurders kunnen gewoon in de woning blijven wonen. In het Nederlandse huurrecht geldt 'koop breekt geen huur': alle rechten, plichten en afspraken uit het bestaande huurcontract worden volledig door Huurbaken overgenomen.",
    },
    {
      id: "ten-inform",
      category: "tenants",
      question: "Wanneer en hoe worden mijn huurders geïnformeerd over de verkoop?",
      answer:
        "Tijdens de eerste orientatiefase hoeven uw huurders nog niet geïnformeerd te worden, zodat er geen onnodige onrust ontstaat. Pas bij een geplande opname of na het tekenen van de koopakte stemmen wij samen met u een nette, geruststellende kennisgeving af.",
    },
    {
      id: "ten-deposit",
      category: "tenants",
      question: "Wat gebeurt er met de waarborgsom van de huurder bij overdracht?",
      answer:
        "De eventuele waarborgsom die u van uw huurder onder u heeft, wordt via de nota van afrekening bij de notaris netjes verrekend en overgedragen aan Huurbaken. De huurder behoudt hierop volledig recht.",
    },
    {
      id: "ten-contract-types",
      category: "tenants",
      question: "Kopen jullie zowel woningen met huurcontracten voor onbepaalde als bepaalde tijd?",
      answer:
        "Ja. Wij kopen woningen met contracten voor onbepaalde tijd, bepaalde tijd, sociale huur, middenhuur en vrije sector huur — evenals kamerverhuur en studentenhuisvesting met geldige vergunning.",
    },
    // Valuation & Costs
    {
      id: "val-price",
      category: "valuation",
      question: "Hoe bepaalt Huurbaken de aankoopprijs van een verhuurde woning?",
      answer:
        "Wij maken een transparante berekening op basis van de locatie, het woningtype, woonoppervlak, onderhoudsstaat, energielabel, VvE-situatie (indien van toepassing) en de actuele huurstroom en contractvoorwaarden. Wij lichten onze onderbouwing graag persoonlijk toe.",
    },
    {
      id: "val-fees",
      category: "valuation",
      question: "Betaal ik makelaarskosten, courtage of advieskosten?",
      answer:
        "Nee. Huurbaken is geen makelaar maar de directe koper. U betaalt bij ons € 0 aan courtage, opstartkosten, fotografie- of advertentiekosten.",
    },
    {
      id: "val-notary-costs",
      category: "valuation",
      question: "Wie betaalt de notariskosten en overdrachtsbelasting?",
      answer:
        "In Nederland worden verhuurde woningen standaard 'kosten koper' (k.k.) verkocht. Dat betekent dat Huurbaken als koper de overdrachtsbelasting, kadastrale kosten en de kosten van de leveringsakte bij de notaris voldoet. Alleen kosten voor het eventueel doorhalen van uw bestaande hypotheek zijn gebruikelijk voor verkoper.",
    },
    // Legal & Notary
    {
      id: "leg-financing",
      category: "legal",
      question: "Koopt Huurbaken zonder financieringsvoorbehoud?",
      answer:
        "Ja. Omdat wij rechtstreeks aankopen uit eigen middelen, nemen wij geen standaard financieringsvoorbehoud op. Dat geeft u als verkoper maximale zekerheid zodra de koopovereenkomst getekend is.",
    },
    {
      id: "leg-notary",
      category: "legal",
      question: "Verloopt de overdracht altijd via een erkende Nederlandse notaris?",
      answer:
        "Uiteraard. Elke aankoop wordt volledig juridisch getoetst en vastgelegd in een officiële koopovereenkomst en notariële leveringsakte bij een aangesloten Nederlandse notaris. De koopsom loopt altijd veilig via de derdengeldenrekening van de notaris.",
    },
    {
      id: "leg-privacy",
      category: "legal",
      question: "Hoe gaat Huurbaken om met mijn persoonlijke gegevens en pandinformatie?",
      answer:
        "Uw gegevens worden strikt vertrouwelijk behandeld en verwerkt conform de Algemene Verordening Gegevensbescherming (AVG). Wij delen uw gegevens nooit met makelaars of commerciële derde partijen. Lees meer op onze Privacybeleid-pagina.",
    },
    // Properties & Maintenance
    {
      id: "prop-types",
      category: "properties",
      question: "Welke typen woningen en panden kopen jullie aan?",
      answer:
        "Wij kopen verhuurde appartementen, boven- en benedenwoningen, eengezinswoningen, gesplitste en ongesplitste woonpanden, meergezinsgebouwen, kamerverhuurpanden en gemengde woon-winkelpanden — vanaf 1 eenheid tot complete portefeuilles.",
    },
    {
      id: "prop-maintenance",
      category: "properties",
      question: "Kopen jullie ook woningen met achterstallig onderhoud of een laag energielabel?",
      answer:
        "Ja. Wij kopen panden in de huidige staat ('as-is'), inclusief woningen met achterstallig onderhoud, verouderde installaties of energielabel D t/m G. U hoeft vooraf niets te renoveren of op te knappen.",
    },
    {
      id: "prop-regions",
      category: "properties",
      question: "In welke regio's in Nederland is Huurbaken actief?",
      answer:
        "Huurbaken koopt landelijk aan in heel Nederland. Naast de Randstad (Amsterdam, Utrecht, Rotterdam, Den Haag, Haarlem) zijn wij ook actief in alle middelgrote en grote regionale steden en omliggende gemeenten.",
    },
    {
      id: "prop-partly-vacant",
      category: "properties",
      question: "Kopen jullie ook panden aan die gedeeltelijk verhuurd en gedeeltelijk leeg zijn?",
      answer:
        "Ja, ook gedeeltelijk verhuurde woonpanden of een woning waarvan het huurcontract binnenkort afloopt komen in aanmerking. Geef dit gerust aan in uw aanvraag of tijdens het intakegesprek.",
    },
  ] satisfies readonly CategorizedFaqItem[],
  emptyState: {
    title: "Geen vragen gevonden voor uw zoekopdracht",
    description:
      "Probeer een ander trefwoord, kies een andere categorie of stel uw vraag direct aan een van onze vastgoedspecialisten.",
    resetLabel: "Alle vragen tonen",
  },
  supportCard: {
    eyebrow: "Persoonlijk advies",
    title: "Staat uw vraag er niet tussen?",
    description:
      "Ons aankoopteam staat op werkdagen voor u klaar om uw specifieke situatie vertrouwelijk door te nemen.",
    ctaPrimary: "Verkoop uw woning / Stel uw vraag",
  },
} as const;
