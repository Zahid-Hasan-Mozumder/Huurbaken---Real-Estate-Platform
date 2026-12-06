export interface TrustMetric {
  value: string;
  label: string;
  detail: string;
}

export interface PillarItem {
  title: string;
  description: string;
}

export interface BenefitItem {
  id: string;
  title: string;
  description: string;
}

export interface ProcessStep {
  step: string;
  title: string;
  description: string;
}

export interface PropertyTypeCard {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  highlights: readonly string[];
  image: string;
  imageAlt: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface NextStepItem {
  badge: string;
  title: string;
  description: string;
}

export const HOME_CONTENT_NL = {
  hero: {
    eyebrow: "Directe vastgoedaankoop in heel Nederland",
    headline: "Verkoop uw verhuurde woning direct, discreet en met volledige zekerheid.",
    subheadline:
      "Huurbaken koopt verhuurde woningen, appartementen en complete woonpanden rechtstreeks van eigenaren. Zonder makelaarskosten, met behoud van uw huurders en een overdracht op uw voorwaarden.",
    primaryCta: "Verkoop uw woning",
    secondaryCta: "Vraag gratis advies aan",
    directContactLabel: "Liever direct spreken met een specialist?",
    floatingBadgeTitle: "Directe aankoop in verhuurde staat",
    floatingBadgeCopy: "Eigen kapitaal · Geen makelaarscourtage · Huurders blijven beschermd",
    heroImage: "/images/hero-dutch-residence.jpg",
    heroImageAlt:
      "Nederlandse woonpanden en appartementen in warm avondlicht, representatief voor door Huurbaken aangekocht verhuurd vastgoed",
  },
  trustBar: [
    {
      value: "100%",
      label: "Directe koper",
      detail: "Aankoop uit eigen vermogen, zonder tussenkomst van derden",
    },
    {
      value: "< 24 uur",
      label: "Persoonlijke reactie",
      detail: "Snel en discreet contact met een vaste vastgoedspecialist",
    },
    {
      value: "€ 0",
      label: "Makelaarskosten",
      detail: "Geen courtage, opstartkosten of verborgen bemiddelingsfee",
    },
    {
      value: "Landelijk",
      label: "Huurders blijven",
      detail: "Bestaande huurovereenkomsten worden volledig gerespecteerd",
    },
  ] satisfies readonly TrustMetric[],
  howWeBuy: {
    eyebrow: "Hoe wij aankopen",
    title: "Hoe Huurbaken verhuurde woningen rechtstreeks aankoopt",
    lead: "Een verhuurde woning verkopen via de reguliere markt duurt vaak lang, veroorzaakt onrust bij huurders en brengt onzekerheid over financiering met zich mee. Huurbaken neemt dit proces uit handen door zelf direct op te treden als professionele koper.",
    body: "Wij richten ons specifiek op verhuurd residentieel vastgoed in Nederland — van een enkel verhuurd appartement tot complete meergezinspanden en portefeuilles. U ontvangt een transparant voorstel op basis van de actuele huurstroom, locatie en staat van onderhoud.",
    ctaLabel: "Lees meer over onze werkwijze",
    pillars: [
      {
        title: "Rechtstreeks van eigenaar naar koper",
        description:
          "U schakelt direct met onze aankoopdirectie. Geen verkoopmakelaar, geen publieke plaatsing en geen onzekere biedingsrondes.",
      },
      {
        title: "Overname met behoud van huurders",
        description:
          "Lopende huurcontracten en huurrechten worden één-op-één overgenomen. Zo blijft de rust voor uw huurders volledig gewaarborgd.",
      },
      {
        title: "Zekere overdracht zonder voorbehoud",
        description:
          "Doordat wij uit eigen middelen financieren, bieden wij maximale transactiezekerheid en een vlotte notariële afwikkeling.",
      },
    ] satisfies readonly PillarItem[],
  },
  benefits: {
    eyebrow: "Uw voordelen",
    title: "Waarom eigenaren direct aan Huurbaken verkopen",
    subtitle:
      "Geen gedoe, geen verborgen kosten en geen onzekerheid. Wij combineren zakelijke slagkracht met een persoonlijke, zorgvuldige afhandeling.",
    items: [
      {
        id: "no-fees",
        title: "Geen makelaars- of verkoopkosten",
        description:
          "U bespaart duizenden euro's aan courtage, fotografie- en advertentiekosten. Ons voorstel is netto en transparant.",
      },
      {
        id: "discretion",
        title: "Volledige discretie",
        description:
          "Geen verkoopbord aan de gevel, geen advertenties op huizensites en geen reeks bezichtigingen met vreemden over de vloer.",
      },
      {
        id: "certainty",
        title: "Zekerheid uit eigen vermogen",
        description:
          "Wij kopen rechtstreeks zonder financieringsvoorbehoud van externe banken. Een akkoord betekent ook echt verkocht.",
      },
      {
        id: "tenants",
        title: "Zorgvuldige omgang met huurders",
        description:
          "Bestaande huurders blijven gewoon wonen onder hun huidige overeenkomst. Na de overdracht regelen wij een nette kennismaking.",
      },
      {
        id: "flexible-date",
        title: "Flexibele overdrachtsdatum",
        description:
          "Snel beschikken over uw kapitaal of liever over enkele maanden leveren? Wij passen de passeerdatum aan op uw planning.",
      },
      {
        id: "full-service",
        title: "Volledige notariële ontzorging",
        description:
          "Van het opstellen van de koopovereenkomst tot het aanleveren van stukken bij de notaris: één vast aanspreekpunt regelt alles.",
      },
    ] satisfies readonly BenefitItem[],
  },
  process: {
    eyebrow: "Stapsgewijs aankoopproces",
    title: "In vier overzichtelijke stappen naar een zekere verkoop",
    subtitle:
      "Heldere communicatie en korte lijnen. U weet op ieder moment precies waar u aan toe bent.",
    ctaLabel: "Bekijk alle details van het proces",
    steps: [
      {
        step: "01",
        title: "Woninggegevens aanmelden",
        description:
          "Vul binnen twee minuten het formulier in met uw pand- en contactgegevens, of neem direct telefonisch contact op.",
      },
      {
        step: "02",
        title: "Persoonlijke intake binnen 24 uur",
        description:
          "Een vaste aankoopadviseur bespreekt met u de huursituatie, uw wensen en eventuele vragen — volledig vrijblijvend.",
      },
      {
        step: "03",
        title: "Discrete opname & voorstel",
        description:
          "Na een korte, rustige bezichtiging en controle van de stukken ontvangt u een helder, onderbouwd aankoopbod.",
      },
      {
        step: "04",
        title: "Notariële overdracht",
        description:
          "Bent u akkoord? Dan leggen wij alles zorgvuldig vast bij een erkende notaris en vindt de overdracht plaats op uw datum.",
      },
    ] satisfies readonly ProcessStep[],
  },
  propertyTypes: {
    eyebrow: "Welke panden wij aankopen",
    title: "Verhuurde woningen en woonpanden die wij accepteren",
    subtitle:
      "Van één verhuurd appartement tot een omvangrijke portefeuille: Huurbaken beoordeelt ieder verhuurd residentieel object in Nederland.",
    cards: [
      {
        id: "apartments",
        title: "Verhuurde appartementen",
        subtitle: "Stedelijk & regionaal",
        description:
          "Zelfstandige appartementen, boven- en benedenwoningen en studio's — zowel met als zonder actieve VvE.",
        highlights: [
          "Met lopende huurcontracten (onbepaalde of bepaalde tijd)",
          "Ook bij achterstallig onderhoud of lager energielabel",
          "Gehele Randstad en overige Nederlandse steden",
        ],
        image: "/images/property-apartment.jpg",
        imageAlt: "Modern Nederlands appartementencomplex in warm zonlicht",
      },
      {
        id: "family-homes",
        title: "Verhuurde eengezinswoningen",
        subtitle: "Woonwijken & dorpskernen",
        description:
          "Tussenwoningen, hoekwoningen, twee-onder-een-kappers en vrijstaande woningen die momenteel zijn verhuurd.",
        highlights: [
          "Individuele woningen of meerdere panden tegelijk",
          "Geen bezwaar tegen langdurige huurrelaties",
          "Snelle duidelijkheid over marktconforme waarde",
        ],
        image: "/images/property-family-home.jpg",
        imageAlt: "Klassieke Nederlandse rijtjeshuizen aan een rustige groene straat",
      },
      {
        id: "multi-unit",
        title: "Woonpanden & portefeuilles",
        subtitle: "Meergezins & beleggingsobjecten",
        description:
          "Complete woongebouwen, gesplitste en ongesplitste panden, kamerverhuurpanden en gemengde woon-winkelpanden.",
        highlights: [
          "Vanaf 2 tot 50+ wooneenheden in één transactie",
          "Discrete overname zonder onrust binnen het pand",
          "Professionele afwikkeling met uw adviseur of fiscalist",
        ],
        image: "/images/property-multi-unit.jpg",
        imageAlt: "Statig Nederlands meergezinswoonpand in warme baksteenarchitectuur",
      },
    ] satisfies readonly PropertyTypeCard[],
    footnoteLabel: "Twijfelt u of uw pand past?",
    footnoteText:
      "Wij beoordelen ook woningen met erfpacht, verduurzamingsopgave of gecombineerde woon-winkelbestemming. Neem vrijblijvend contact op voor een snelle inschatting.",
    footnoteCta: "Vraag gratis advies aan",
  },
  faq: {
    eyebrow: "Veelgestelde vragen",
    title: "Antwoorden op de belangrijkste vragen van eigenaren",
    subtitle:
      "Heeft u specifieke vragen over uw verhuurde woning, fiscale timing of de rechten van uw huurders? Hieronder vindt u de meest gestelde vragen.",
    allFaqCta: "Bekijk alle veelgestelde vragen",
    contactPrompt: "Staat uw vraag er niet tussen?",
    contactCta: "Neem contact op",
    items: [
      {
        id: "tenants",
        question: "Wat gebeurt er met mijn huidige huurders als ik aan Huurbaken verkoop?",
        answer:
          "Uw huurders blijven gewoon in de woning wonen. In Nederland geldt 'koop breekt geen huur': wij nemen alle bestaande huurovereenkomsten met bijbehorende rechten en plichten volledig over en zorgen voor een zorgvuldige, persoonlijke kennismaking na de overdracht.",
      },
      {
        id: "obligation",
        question: "Zit ik ergens aan vast wanneer ik mijn woninggegevens verstuur?",
        answer:
          "Nee, het aanmelden van uw woning en het ontvangen van een eerste inschatting of voorstel is altijd 100% vrijblijvend en kosteloos. U beslist in alle rust of het bod en de voorwaarden bij uw situatie passen.",
      },
      {
        id: "valuation",
        question: "Hoe bepaalt Huurbaken de aankoopprijs van een verhuurde woning?",
        answer:
          "Wij baseren ons voorstel op een transparante analyse van de locatie, het type woning, het woonoppervlak, het energielabel, de staat van onderhoud en de actuele huursituatie (inclusief contractvorm en kale huurprijs). Zo ontvangt u altijd een realistisch en goed onderbouwd bod.",
      },
      {
        id: "costs",
        question: "Betaal ik makelaarskosten of bemiddelingskosten aan Huurbaken?",
        answer:
          "Nee. Omdat Huurbaken zelf de directe koper is en niet optreedt als bemiddelaar, betaalt u geen makelaarscourtage, opstartkosten of advertentiekosten. Eventuele gebruikelijke verkoperskosten worden vooraf helder met u besproken.",
      },
      {
        id: "timeline",
        question: "Hoe snel kan de verkoop en overdracht bij de notaris plaatsvinden?",
        answer:
          "Na uw aanvraag nemen wij binnen 24 uur contact met u op. Indien gewenst kunnen wij al binnen enkele weken passeren bij de notaris, maar een ruimere leveringstermijn van enkele maanden is net zo goed mogelijk — u bepaalt het tempo.",
      },
      {
        id: "maintenance",
        question: "Kopen jullie ook verhuurde panden met achterstallig onderhoud of een laag energielabel?",
        answer:
          "Ja. Wij kopen woningen en panden in de huidige staat ('as-is'), inclusief objecten met achterstallig onderhoud of verduurzamingsopgave. U hoeft dus niets te verbouwen, schilderen of op te knappen vóór de verkoop.",
      },
    ] satisfies readonly FaqItem[],
  },
  nextSteps: {
    eyebrow: "Na uw aanvraag",
    title: "Wat gebeurt er zodra u uw gegevens achterlaat?",
    subtitle:
      "Geen callcenters en geen agressieve verkoopdruk. U krijgt direct een transparant en persoonlijk vervolg.",
    steps: [
      {
        badge: "Stap 1 · Direct",
        title: "Vertrouwelijke ontvangst & reactie binnen 24 uur",
        description:
          "Uw aanvraag komt rechtstreeks bij ons aankoopteam terecht en wordt strikt vertrouwelijk behandeld. Binnen één werkdag bellen of mailen wij u persoonlijk.",
      },
      {
        badge: "Stap 2 · Binnen enkele dagen",
        title: "Vrijblijvende beoordeling & concreet voorstel",
        description:
          "We bespreken kort uw wensen en de huursituatie, plannen indien nodig een discrete opname en bezorgen u een helder, onderbouwd aankoopvoorstel.",
      },
      {
        badge: "Stap 3 · Op uw tempo",
        title: "Zekere overdracht bij de notaris",
        description:
          "U neemt rustig de tijd om te beslissen. Bij akkoord begeleiden wij het volledige notariële traject tot en met de sleutel- en huurdersoverdracht.",
      },
    ] satisfies readonly NextStepItem[],
  },
  finalCta: {
    eyebrow: "Vrijblijvend kennismaken",
    title: "Benieuwd naar een direct voorstel voor uw verhuurde woning of pand?",
    description:
      "Meld uw woning eenvoudig aan via ons formulier of neem rechtstreeks contact op met ons team in Amsterdam voor een gratis en discreet adviesgesprek.",
    primaryCta: "Verkoop uw woning",
    secondaryCta: "Neem contact op",
  },
} as const;
