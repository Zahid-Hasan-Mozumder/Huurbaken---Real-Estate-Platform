export interface ProcessStage {
  number: string;
  timing: string;
  title: string;
  summary: string;
  details: readonly string[];
}

export interface ComparisonRow {
  topic: string;
  huurbaken: string;
  traditional: string;
}

export const HOW_IT_WORKS_NL = {
  meta: {
    title: "Hoe het werkt",
    description:
      "Ontdek stap voor stap hoe Huurbaken verhuurde woningen en woonpanden rechtstreeks, discreet en zonder makelaarskosten aankoopt.",
  },
  hero: {
    breadcrumb: "Hoe het werkt",
    eyebrow: "Transparant aankoopproces",
    title: "Van eerste aanvraag tot notariële overdracht — helder en zonder verrassingen.",
    description:
      "Huurbaken koopt verhuurde woningen en woonpanden direct uit eigen vermogen. Zo vermijdt u maandenlange verkooptrajecten, publieke bezichtigingen en onzekere financieringsvoorbehouden.",
  },
  stagesHeader: {
    eyebrow: "Het traject in vier stappen",
    title: "Zo verloopt een directe verkoop aan Huurbaken",
    subtitle:
      "U heeft gedurende het gehele proces één vaste contactpersoon en beslist op ieder moment in volledige vrijheid.",
  },
  stages: [
    {
      number: "01",
      timing: "Dag 1 · 2 minuten",
      title: "Deel uw pand- en contactgegevens",
      summary:
        "U meldt uw verhuurde woning, appartement of woonpand eenvoudig aan via het formulier of belt rechtstreeks met ons team.",
      details: [
        "Basisgegevens zoals adres, type woning en aantal eenheden zijn voldoende om te starten.",
        "U hoeft nog geen uitgebreid dossier of foto's aan te leveren.",
        "Uw aanvraag wordt strikt vertrouwelijk behandeld en nooit gedeeld met derden.",
      ],
    },
    {
      number: "02",
      timing: "Binnen 24 uur",
      title: "Persoonlijke intake & eerste indicatie",
      summary:
        "Binnen één werkdag neemt een ervaren vastgoedspecialist contact op om de huursituatie en uw verkoopwensen door te nemen.",
      details: [
        "We bespreken de actuele huurinkomsten, contractvorm en gewenste leveringstermijn.",
        "U ontvangt direct eerlijk inzicht in de haalbaarheid en een eerste bandbreedte.",
        "Volledig kosteloos en zonder enige verplichting.",
      ],
    },
    {
      number: "03",
      timing: "Binnen 3 – 5 werkdagen",
      title: "Discrete opname & onderbouwd aankoopbod",
      summary:
        "Indien gewenst plannen wij één korte, rustige bezichtiging (met volledig respect voor uw huurders) en analyseren wij de relevante stukken.",
      details: [
        "Geen massale bezichtigingsdagen of onrust voor uw huurders.",
        "Wij toetsen locatie, staat van onderhoud, energielabel, VvE en huurovereenkomst.",
        "U ontvangt een schriftelijk, transparant en vrijblijvend bod zonder kleine lettertjes.",
      ],
    },
    {
      number: "04",
      timing: "Op uw gekozen datum",
      title: "Koopakte & zekere overdracht bij de notaris",
      summary:
        "Bent u akkoord met prijs en voorwaarden? Dan leggen wij de afspraken vast en verzorgen wij de complete overdracht via een erkende Nederlandse notaris.",
      details: [
        "Geen financieringsvoorbehoud: wij kopen rechtstreeks uit eigen kapitaal.",
        "Flexibele passeerdatum — snel binnen enkele weken of op een later fiscaal gunstig moment.",
        "Na levering informeren wij uw huurders netjes en persoonlijk over het nieuwe beheer.",
      ],
    },
  ] satisfies readonly ProcessStage[],
  comparison: {
    eyebrow: "Vergelijking",
    title: "Direct verkopen aan Huurbaken vs. via een makelaar",
    subtitle:
      "Het verkopen van een verhuurde woning vraagt om een andere aanpak dan een lege eigen woning. Zie in één oogopslag het verschil.",
    columns: {
      topic: "Onderdeel",
      huurbaken: "Direct aan Huurbaken",
      traditional: "Reguliere makelaar",
    },
    rows: [
      {
        topic: "Makelaars- en opstartkosten",
        huurbaken: "€ 0 courtage of marketingkosten",
        traditional: "1% – 2% courtage plus opstart- en advertentiekosten",
      },
      {
        topic: "Discretie & privacy",
        huurbaken: "100% off-market, geen publieke foto's of borden",
        traditional: "Openbare plaatsing op huizensites en verkoopborden",
      },
      {
        topic: "Rust voor huurders",
        huurbaken: "Maximaal één korte, vooraf afgestemde opname",
        traditional: "Meerdere bezichtigingsrondes met diverse gegadigden",
      },
      {
        topic: "Zekerheid van financiering",
        huurbaken: "Directe aankoop uit eigen vermogen, geen voorbehoud",
        traditional: "Vaak 4 – 8 weken onzekerheid door financieringsvoorbehoud",
      },
      {
        topic: "Staat van onderhoud",
        huurbaken: "Overname in huidige staat ('as-is'), geen opknapwerk",
        traditional: "Vaak advies tot herstellen of verduurzamen voor verkoop",
      },
      {
        topic: "Doorlooptijd & timing",
        huurbaken: "Snel voorstel binnen enkele dagen, flexibele levering",
        traditional: "Gemiddeld 3 tot 6 maanden tot definitieve levering",
      },
    ] satisfies readonly ComparisonRow[],
  },
  valuationAndDocs: {
    valuationEyebrow: "Transparante waardebepaling",
    valuationTitle: "Waarop baseren wij ons aankoopvoorstel?",
    valuationIntro:
      "Ons bod komt tot stand via een heldere, realistische vastgoedberekening — zonder verrassingen achteraf.",
    valuationFactors: [
      {
        title: "Locatie & marktvraag",
        description: "De ligging, wijkkwaliteit, bereikbaarheid en lange-termijn waardeontwikkeling.",
      },
      {
        title: "Huursituatie & contracten",
        description:
          "Kale huurprijs, type huurovereenkomst, huurbescherming en eventuele puntenwaardering (WWS).",
      },
      {
        title: "Bouwkundige staat & energie",
        description:
          "Onderhoudstoestand, energielabel en toekomstige verduurzamingsinvesteringen (die wij overnemen).",
      },
      {
        title: "Juridische kenmerken",
        description:
          "Eigen grond of erfpacht, VvE-reserves en eventuele splitsings- of bestemmingsdetails.",
      },
    ],
    docsEyebrow: "Voorbereiding",
    docsTitle: "Welke stukken zijn later handig?",
    docsIntro:
      "Voor een eerste aanvraag heeft u niets nodig. Pas wanneer u verder wilt richting een definitief bod bekijken wij samen de basisdocumenten:",
    docsList: [
      "Kopie van de lopende huurovereenkomst(en) en actueel huuroverzicht",
      "Indien beschikbaar: energielabel en recente WOZ-beschikking",
      "Bij appartementen: relevante VvE-stukken (MJOP, jaarrekening, bijdrage)",
      "Eventuele bijzonderheden rond onderhoud, erfpacht of verbouwingen",
    ],
    docsReassurance:
      "Heeft u bepaalde documenten niet direct bij de hand? Geen probleem — ons team helpt u eenvoudig met het verzamelen of opvragen van ontbrekende gegevens.",
  },
} as const;
