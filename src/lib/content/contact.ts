import type { Locale } from "@/lib/i18n/types";
import type {
  FieldErrorCode,
  PropertyFieldName,
  PropertyTypeValue,
} from "@/lib/validation/property-submission";

export const PROPERTY_TYPE_LABELS: Record<Locale, Record<PropertyTypeValue, string>> = {
  nl: {
    APARTMENT: "Appartement / Boven- of benedenwoning",
    SINGLE_FAMILY_HOME: "Eengezinswoning (tussen-, hoek- of vrijstaand)",
    MULTI_UNIT_BUILDING: "Woonpand / Meergezinswoning",
    ROOM_RENTAL: "Kamerverhuurpand / Studentenhuis",
    MIXED_USE: "Gemengd woon-winkelpand",
    PORTFOLIO: "Meerdere panden / Vastgoedportefeuille",
    OTHER: "Overig residentieel vastgoed",
  },
  en: {
    APARTMENT: "Apartment / Upper or ground-floor flat",
    SINGLE_FAMILY_HOME: "Single-family home (terraced, corner, or detached)",
    MULTI_UNIT_BUILDING: "Multi-unit residential building",
    ROOM_RENTAL: "Room-rental / Student housing property",
    MIXED_USE: "Mixed residential-commercial building",
    PORTFOLIO: "Multiple properties / Residential portfolio",
    OTHER: "Other residential property",
  },
};

const FIELD_ERROR_MESSAGES: Record<
  Locale,
  Record<PropertyFieldName, Partial<Record<FieldErrorCode, string>>>
> = {
  nl: {
    fullName: {
      required: "Vul uw volledige naam in.",
      min_length: "Uw naam moet minimaal 2 tekens bevatten.",
      max_length: "Uw naam mag maximaal 120 tekens bevatten.",
    },
    email: {
      required: "Vul uw e-mailadres in.",
      invalid_email: "Vul een geldig e-mailadres in (bijv. naam@voorbeeld.nl).",
    },
    phone: {
      required: "Vul uw telefoonnummer in.",
      invalid_phone: "Vul een geldig Nederlands of internationaal telefoonnummer in.",
    },
    propertyAddress: {
      required: "Vul het adres van de woning of het pand in.",
      min_length: "Vul een volledig adres in (straat, huisnummer en plaats).",
      max_length: "Het adres mag maximaal 250 tekens bevatten.",
    },
    propertyType: {
      required: "Selecteer het type woning of pand.",
      invalid_property_type: "Kies een geldig woningtype uit de lijst.",
    },
    numberOfUnits: {
      invalid_units: "Vul een geldig geheel aantal eenheden in tussen 1 en 1000.",
    },
    currentlyRented: {
      required: "Geef aan of het pand momenteel is verhuurd.",
    },
    additionalInfo: {
      max_length: "Aanvullende informatie mag maximaal 3000 tekens bevatten.",
    },
    privacyConsent: {
      consent_required: "Ga akkoord met het privacybeleid om uw aanvraag te versturen.",
    },
    photos: {
      too_many_photos: "U kunt maximaal 10 foto's per woning uploaden.",
      invalid_photo: "Een of meer geselecteerde foto's zijn ongeldig (max. 10 MB, JPG/PNG/WebP/HEIC).",
    },
  },
  en: {
    fullName: {
      required: "Please enter your full name.",
      min_length: "Name must be at least 2 characters long.",
      max_length: "Name cannot exceed 120 characters.",
    },
    email: {
      required: "Please enter your email address.",
      invalid_email: "Please enter a valid email address (e.g. name@example.com).",
    },
    phone: {
      required: "Please enter your phone number.",
      invalid_phone: "Please enter a valid Dutch or international phone number.",
    },
    propertyAddress: {
      required: "Please enter the property address.",
      min_length: "Please provide a complete address (street, number, and city).",
      max_length: "Address cannot exceed 250 characters.",
    },
    propertyType: {
      required: "Please select the property type.",
      invalid_property_type: "Please choose a valid property type from the list.",
    },
    numberOfUnits: {
      invalid_units: "Please enter a whole number of units between 1 and 1000.",
    },
    currentlyRented: {
      required: "Please indicate whether the property is currently rented.",
    },
    additionalInfo: {
      max_length: "Additional information cannot exceed 3000 characters.",
    },
    privacyConsent: {
      consent_required: "Please agree to the Privacy Policy to submit your request.",
    },
    photos: {
      too_many_photos: "You can upload a maximum of 10 photos per property.",
      invalid_photo: "One or more selected photos are invalid (max 10 MB, JPG/PNG/WebP/HEIC).",
    },
  },
};

export function getFieldErrorMessage(
  locale: Locale,
  field: PropertyFieldName,
  code?: FieldErrorCode
): string | undefined {
  if (!code) return undefined;
  return FIELD_ERROR_MESSAGES[locale][field]?.[code];
}

export const CONTACT_CONTENT = {
  nl: {
    meta: {
      title: "Contact / Verkoop uw woning",
      description:
        "Meld uw verhuurde woning of woonpand vrijblijvend aan bij Huurbaken. Ontvang binnen 24 uur persoonlijk contact voor een direct en discreet voorstel.",
    },
    hero: {
      breadcrumb: "Contact / Verkoop uw woning",
      eyebrow: "Vrijblijvend voorstel aanvragen",
      title: "Meld uw verhuurde woning of woonpand vertrouwelijk aan",
      description:
        "Vul het onderstaande formulier in — binnen 24 uur op werkdagen neemt een vaste vastgoedspecialist persoonlijk contact met u op. Volledig kosteloos en vrijblijvend.",
    },
    form: {
      sectionTitle: "Uw woning- en contactgegevens",
      sectionSubtitle: "Velden met * zijn verplicht. Foto's toevoegen is optioneel (max. 10).",
      fullNameLabel: "Volledige naam",
      fullNamePlaceholder: "Bijv. Jan van der Berg",
      emailLabel: "E-mailadres",
      emailPlaceholder: "naam@voorbeeld.nl",
      phoneLabel: "Telefoonnummer",
      phonePlaceholder: "+31 6 1234 5678",
      propertyAddressLabel: "Adres van het pand",
      propertyAddressPlaceholder: "Straatnaam, huisnummer, postcode en plaats",
      propertyTypeLabel: "Type woning / pand",
      propertyTypePlaceholder: "Selecteer type woning of pand",
      numberOfUnitsLabel: "Aantal wooneenheden",
      numberOfUnitsOptional: "(optioneel)",
      numberOfUnitsPlaceholder: "Bijv. 1 of 6",
      currentlyRentedLabel: "Momenteel verhuurd?",
      currentlyRentedYes: "Ja, momenteel verhuurd",
      currentlyRentedNo: "Nee, momenteel niet verhuurd",
      photosLabel: "Foto's van het pand",
      photosOptional: "(optioneel, max. 10)",
      photosDropPrompt: "Sleep foto's hierheen of klik om bestanden te kiezen",
      photosHelper: "JPG, PNG, WebP of HEIC · Maximaal 10 MB per foto · Rechtstreeks versleuteld geüpload",
      photosCountSuffix: "van 10 foto's geselecteerd",
      removePhotoLabel: "Verwijder foto",
      additionalInfoLabel: "Aanvullende informatie",
      additionalInfoPlaceholder:
        "Bijv. globale kale huur, aantal huurders, gewenste leveringsdatum of bijzonderheden over het pand...",
      privacyPrefix: "Ik ga akkoord met het ",
      privacyLinkLabel: "privacybeleid",
      privacySuffix:
        " van Huurbaken en geef toestemming om mijn gegevens vertrouwelijk te verwerken voor de beoordeling van mijn aanvraag.",
      submitButton: "Aanvraag vrijblijvend versturen",
      uploadingPhotosStatus: (done: number, total: number) =>
        `Foto's veilig uploaden (${done}/${total})...`,
      submittingStatus: "Aanvraag versturen...",
      duplicateWarning:
        "Wij hebben kort geleden al een identieke aanvraag voor dit pand ontvangen. Controleer uw inbox of neem direct telefonisch contact op als u iets wilt aanvullen.",
      rateLimitError:
        "U heeft tijdelijk het maximum aantal aanvragen bereikt. Probeer het over enkele minuten opnieuw of bel ons direct.",
      uploadError:
        "Het uploaden van een of meer foto's naar onze opslag is mislukt. Controleer uw verbinding of probeer het zonder foto's opnieuw.",
      genericError:
        "Er ging iets mis bij het versturen van uw aanvraag. Probeer het opnieuw of neem telefonisch contact met ons op.",
      fixFieldsError: "Controleer de gemarkeerde velden en probeer het opnieuw.",
    },
    success: {
      badge: "Aanvraag veilig ontvangen",
      title: "Bedankt voor uw woningaanvraag",
      description:
        "Uw gegevens en eventuele foto's zijn vertrouwelijk bij ons aankoopteam binnengekomen. Een vaste vastgoedspecialist neemt binnen 24 uur op werkdagen contact met u op.",
      referenceLabel: "Referentienummer",
      photosUploadedLabel: "Geüploade foto's",
      anotherButton: "Nog een woning aanmelden",
      backHomeButton: "Terug naar Home",
    },
    sidebar: {
      directEyebrow: "Liever direct persoonlijk contact?",
      directTitle: "Spreek rechtstreeks met ons aankoopteam",
      directDescription:
        "Wilt u eerst oriënterend sparren of meerdere panden tegelijk bespreken? Bel of mail ons vrijblijvend.",
      addressHeading: "Kantoor Amsterdam",
      nextStepsEyebrow: "Wat gebeurt er hierna?",
      nextSteps: [
        {
          title: "Reactie binnen 24 uur",
          description: "Een vaste specialist belt of mailt u persoonlijk — geen callcenter.",
        },
        {
          title: "Vrijblijvend aankoopvoorstel",
          description: "Na korte afstemming en eventuele discrete opname ontvangt u een helder bod.",
        },
        {
          title: "100% discretie & zekerheid",
          description: "Geen makelaarskosten, geen financieringsvoorbehoud en behoud van huurders.",
        },
      ],
    },
  },
  en: {
    meta: {
      title: "Contact / Sell Your Property",
      description:
        "Submit your rented residential property or multi-unit building to Huurbaken with zero obligation. Receive personal follow-up within 24 hours.",
    },
    hero: {
      breadcrumb: "Contact / Sell Your Property",
      eyebrow: "Request a non-binding offer",
      title: "Submit your rented property or building confidentially",
      description:
        "Complete the form below — a dedicated property acquisition specialist will contact you personally within 24 hours on business days. Always free and non-binding.",
    },
    form: {
      sectionTitle: "Your property & contact details",
      sectionSubtitle: "Fields marked with * are required. Adding photos is optional (max 10).",
      fullNameLabel: "Full Name",
      fullNamePlaceholder: "e.g. Jan van der Berg",
      emailLabel: "Email Address",
      emailPlaceholder: "name@example.com",
      phoneLabel: "Phone Number",
      phonePlaceholder: "+31 6 1234 5678",
      propertyAddressLabel: "Property Address",
      propertyAddressPlaceholder: "Street, house number, postal code, and city",
      propertyTypeLabel: "Property Type",
      propertyTypePlaceholder: "Select property type",
      numberOfUnitsLabel: "Number of Units",
      numberOfUnitsOptional: "(optional)",
      numberOfUnitsPlaceholder: "e.g. 1 or 6",
      currentlyRentedLabel: "Currently Rented?",
      currentlyRentedYes: "Yes, currently rented",
      currentlyRentedNo: "No, currently vacant",
      photosLabel: "Property Photos",
      photosOptional: "(optional, max 10)",
      photosDropPrompt: "Drag & drop photos here, or click to browse files",
      photosHelper: "JPG, PNG, WebP, or HEIC · Up to 10 MB per photo · Uploaded securely via presigned URL",
      photosCountSuffix: "of 10 photos selected",
      removePhotoLabel: "Remove photo",
      additionalInfoLabel: "Additional Information",
      additionalInfoPlaceholder:
        "e.g. approximate rental income, lease details, preferred closing timeline, or notable property features...",
      privacyPrefix: "I agree to Huurbaken's ",
      privacyLinkLabel: "Privacy Policy",
      privacySuffix:
        " and consent to the confidential processing of my submitted information to evaluate my property inquiry.",
      submitButton: "Submit Non-Binding Inquiry",
      uploadingPhotosStatus: (done: number, total: number) =>
        `Uploading photos securely (${done}/${total})...`,
      submittingStatus: "Submitting inquiry...",
      duplicateWarning:
        "We already received an identical submission for this property recently. Please check your inbox or call us directly if you would like to add details.",
      rateLimitError:
        "You have temporarily reached the maximum number of submissions. Please try again in a few minutes or call us directly.",
      uploadError:
        "One or more photos failed to upload to secure storage. Please check your connection or try submitting without photos.",
      genericError:
        "Something went wrong while submitting your inquiry. Please try again or contact us by phone.",
      fixFieldsError: "Please review the highlighted fields and try again.",
    },
    success: {
      badge: "Inquiry received securely",
      title: "Thank you for your property submission",
      description:
        "Your details and any uploaded photos have been received confidentially by our acquisition team. A dedicated specialist will reach out within 24 hours on business days.",
      referenceLabel: "Reference Number",
      photosUploadedLabel: "Photos Uploaded",
      anotherButton: "Submit another property",
      backHomeButton: "Back to Home",
    },
    sidebar: {
      directEyebrow: "Prefer direct personal contact?",
      directTitle: "Speak directly with our acquisition team",
      directDescription:
        "Want to discuss your options confidentially first or talk through multiple properties? Call or email us anytime.",
      addressHeading: "Amsterdam Office",
      nextStepsEyebrow: "What happens next?",
      nextSteps: [
        {
          title: "Response within 24 hours",
          description: "A dedicated advisor calls or emails you personally — never a call center.",
        },
        {
          title: "Non-binding purchase offer",
          description: "After a brief review and discreet walkthrough if needed, you receive a clear offer.",
        },
        {
          title: "100% discretion & certainty",
          description: "Zero brokerage fees, no financing contingencies, and tenants stay protected.",
        },
      ],
    },
  },
} as const;

export function getContactContent(locale: Locale) {
  return CONTACT_CONTENT[locale];
}
