export interface PrivacySection {
  id: string;
  number: string;
  title: string;
  paragraphs: readonly string[];
  bullets?: readonly string[];
}

export const PRIVACY_POLICY_NL = {
  meta: {
    title: "Privacybeleid",
    description:
      "Lees hoe Huurbaken B.V. zorgvuldig en conform de AVG (GDPR) omgaat met uw persoonsgegevens en ingediende woninginformatie.",
  },
  hero: {
    breadcrumb: "Privacybeleid",
    eyebrow: "AVG / GDPR Privacyverklaring",
    title: "Privacybeleid van Huurbaken",
    description:
      "Discretie en zorgvuldige gegevensbescherming vormen de basis van onze dienstverlening. Op deze pagina leggen wij helder uit welke gegevens wij verzamelen, waarom wij dat doen en welke rechten u heeft.",
  },
  lastUpdatedLabel: "Laatst bijgewerkt",
  lastUpdatedValue: "1 december 2026",
  tocTitle: "Inhoudsopgave",
  sections: [
    {
      id: "verwerkingsverantwoordelijke",
      number: "1",
      title: "Wie wij zijn",
      paragraphs: [
        "Huurbaken B.V., gevestigd aan de Herengracht 420, 1017 BZ Amsterdam (KvK 89421035), is de verwerkingsverantwoordelijke voor de verwerking van persoonsgegevens zoals beschreven in dit privacybeleid.",
        "Wij verwerken alle persoonsgegevens strikt in overeenstemming met de Algemene Verordening Gegevensbescherming (AVG / GDPR) en de Nederlandse Uitvoeringswet AVG.",
      ],
    },
    {
      id: "welke-gegevens",
      number: "2",
      title: "Welke persoonsgegevens wij verzamelen",
      paragraphs: [
        "Wanneer u ons woning- of contactformulier invult, telefonisch contact opneemt of ons een e-mail stuurt, kunnen wij de volgende gegevens verwerken:",
      ],
      bullets: [
        "Identificatie- en contactgegevens: volledige naam, e-mailadres en telefoonnummer.",
        "Pandgegevens: woningadres, type woning/pand, aantal wooneenheden, huidige verhuurstatus en eventuele aanvullende informatie die u vrijwillig invult.",
        "Toestemmingsregistratie: bevestiging en tijdstip van uw akkoord met dit privacybeleid.",
        "Beveiligings- en technische gegevens: beperkte technische aanvraaggegevens (zoals een geanonimiseerde controle ter voorkoming van spam en dubbele inzendingen).",
      ],
    },
    {
      id: "doeleinden-rechtsgrond",
      number: "3",
      title: "Doeleinden en rechtsgrondslag",
      paragraphs: [
        "Wij gebruiken uw gegevens uitsluitend voor duidelijke, vooraf bepaalde doeleinden en nooit voor ongevraagde commerciële doorverkoop:",
      ],
      bullets: [
        "Het beoordelen van uw woningaanvraag en het persoonlijk contact met u opnemen (grondslag: uitvoering van precontractuele maatregelen op uw verzoek en uw uitdrukkelijke toestemming).",
        "Het opstellen van een vrijblijvende waardebepaling, aankoopvoorstel en — bij akkoord — een koopovereenkomst (grondslag: uitvoering van een overeenkomst).",
        "Het beschermen van onze website en formulieren tegen geautomatiseerde spam, misbruik en dubbele inzendingen (grondslag: gerechtvaardigd belang).",
        "Het voldoen aan wettelijke verplichtingen, waaronder fiscale bewaarplichten en identificatieverplichtingen bij notariële transacties (grondslag: wettelijke verplichting).",
      ],
    },
    {
      id: "bewaartermijnen",
      number: "4",
      title: "Hoe lang wij gegevens bewaren",
      paragraphs: [
        "Huurbaken bewaart uw persoonsgegevens niet langer dan strikt nodig is om de doelen te realiseren waarvoor uw gegevens zijn verzameld.",
      ],
      bullets: [
        "Aanvragen die niet leiden tot een overeenkomst worden uiterlijk binnen 12 maanden na het laatste contact verwijderd of geanonimiseerd, tenzij u ons eerder verzoekt uw gegevens te wissen.",
        "Dossiers rondom afgeronde vastgoedtransacties worden bewaard conform de wettelijke fiscale en civielrechtelijke bewaartermijnen (doorgaans 7 jaar).",
      ],
    },
    {
      id: "delen-met-derden",
      number: "5",
      title: "Delen van gegevens met derden",
      paragraphs: [
        "Uw gegevens zijn bij Huurbaken in veilige handen. Wij verkopen uw gegevens nooit aan makelaars, leadbrokers of andere commerciële partijen.",
        "Wij delen gegevens uitsluitend met derden wanneer dat noodzakelijk is voor onze dienstverlening of om te voldoen aan een wettelijke verplichting:",
      ],
      bullets: [
        "Beveiligde IT- en hostingpartners die onze website en opslag faciliteren onder een strikte verwerkersovereenkomst.",
        "Een erkende notaris, taxateur of bouwkundig adviseur — uitsluitend wanneer u akkoord bent gegaan met een vervolgtraject of transactie.",
      ],
    },
    {
      id: "beveiliging",
      number: "6",
      title: "Beveiliging van uw persoonsgegevens",
      paragraphs: [
        "Huurbaken neemt passende technische en organisatorische maatregelen om misbruik, verlies, onbevoegde toegang en ongewenste openbaarmaking tegen te gaan:",
      ],
      bullets: [
        "Alle gegevensoverdracht verloopt via versleutelde HTTPS/TLS-verbindingen.",
        "Ingezonden formuliergegevens worden server-side gevalideerd, veilig opgeslagen en uitsluitend toegankelijk gemaakt voor geautoriseerde medewerkers van ons aankoopteam.",
        "Actieve maatregelen tegen spam, geautomatiseerde bots en misbruik van formulieren.",
      ],
    },
    {
      id: "uw-rechten",
      number: "7",
      title: "Uw privacyrechten onder de AVG",
      paragraphs: [
        "U behoudt altijd de regie over uw persoonsgegevens. Onder de AVG heeft u de volgende rechten:",
      ],
      bullets: [
        "Recht op inzage: u mag opvragen welke persoonsgegevens wij van u verwerken.",
        "Recht op rectificatie: u kunt onjuiste of onvolledige gegevens laten aanpassen.",
        "Recht op verwijdering ('recht om vergeten te worden'): u kunt verzoeken uw gegevens te laten wissen, voor zover geen wettelijke bewaarplicht geldt.",
        "Recht op beperking van verwerking, bezwaar en dataportabiliteit.",
        "Recht om uw toestemming op ieder moment in te trekken.",
        "Recht om een klacht in te dienen bij de Nederlandse toezichthouder: de Autoriteit Persoonsgegevens (autoriteitpersoonsgegevens.nl).",
      ],
    },
    {
      id: "contact-privacy",
      number: "8",
      title: "Vragen of verzoeken over privacy",
      paragraphs: [
        "Wilt u gebruikmaken van een van uw rechten of heeft u een vraag over dit privacybeleid? Neem dan gerust contact met ons op via info@huurbaken.nl of telefonisch via +31 (0)20 808 4210. Wij reageren uiterlijk binnen 14 dagen op uw verzoek.",
        "Huurbaken kan dit privacybeleid aanpassen wanneer onze dienstverlening of wetgeving daartoe aanleiding geeft. De meest actuele versie is altijd beschikbaar op deze pagina.",
      ],
    },
  ] satisfies readonly PrivacySection[],
} as const;
