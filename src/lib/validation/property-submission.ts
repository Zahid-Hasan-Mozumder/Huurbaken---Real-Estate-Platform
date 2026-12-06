import type { Locale } from "@/lib/i18n/types";
import {
  ALLOWED_PHOTO_MIME_TYPES,
  MAX_PHOTO_SIZE_BYTES,
  MAX_PROPERTY_PHOTOS,
} from "@/lib/storage/s3";

export const PROPERTY_TYPE_VALUES = [
  "APARTMENT",
  "SINGLE_FAMILY_HOME",
  "MULTI_UNIT_BUILDING",
  "ROOM_RENTAL",
  "MIXED_USE",
  "PORTFOLIO",
  "OTHER",
] as const;

export type PropertyTypeValue = (typeof PROPERTY_TYPE_VALUES)[number];

export interface UploadedPhotoInput {
  url: string;
  storageKey: string;
  fileName: string;
  mimeType: string;
  sizeBytes: number;
  sortOrder: number;
}

export interface PropertySubmissionInput {
  fullName: string;
  email: string;
  phone: string;
  propertyAddress: string;
  propertyType: PropertyTypeValue | "";
  numberOfUnits: number | null;
  currentlyRented: boolean | null;
  additionalInfo: string;
  privacyConsent: boolean;
  locale: Locale;
  photos: UploadedPhotoInput[];
  /** Hidden honeypot field — must stay empty */
  website?: string;
  /** Client render timestamp for anti-bot speed check */
  formStartedAt?: number;
}

export interface ValidatedPropertySubmission {
  fullName: string;
  email: string;
  phone: string;
  propertyAddress: string;
  propertyType: PropertyTypeValue;
  numberOfUnits: number | null;
  currentlyRented: boolean;
  additionalInfo: string | null;
  privacyConsent: true;
  locale: Locale;
  photos: UploadedPhotoInput[];
}

export type PropertyFieldName =
  | "fullName"
  | "email"
  | "phone"
  | "propertyAddress"
  | "propertyType"
  | "numberOfUnits"
  | "currentlyRented"
  | "additionalInfo"
  | "privacyConsent"
  | "photos";

export type FieldErrorCode =
  | "required"
  | "min_length"
  | "max_length"
  | "invalid_email"
  | "invalid_phone"
  | "invalid_property_type"
  | "invalid_units"
  | "consent_required"
  | "too_many_photos"
  | "invalid_photo";

export type PropertyFieldErrors = Partial<Record<PropertyFieldName, FieldErrorCode>>;

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_ALLOWED_CHARS_REGEX = /^[+\d\s().-]+$/;

export function isValidPropertyType(value: unknown): value is PropertyTypeValue {
  return (
    typeof value === "string" &&
    (PROPERTY_TYPE_VALUES as readonly string[]).includes(value)
  );
}

export function isValidEmail(email: string): boolean {
  return email.length <= 254 && EMAIL_REGEX.test(email);
}

export function isValidPhone(phone: string): boolean {
  if (phone.length < 7 || phone.length > 40) return false;
  if (!PHONE_ALLOWED_CHARS_REGEX.test(phone)) return false;
  const digits = phone.replace(/\D/g, "");
  return digits.length >= 8 && digits.length <= 15;
}

export function validatePropertySubmission(
  raw: Partial<PropertySubmissionInput>
):
  | { valid: true; data: ValidatedPropertySubmission; errors: PropertyFieldErrors }
  | { valid: false; errors: PropertyFieldErrors } {
  const errors: PropertyFieldErrors = {};

  const fullName = typeof raw.fullName === "string" ? raw.fullName.trim() : "";
  if (!fullName) {
    errors.fullName = "required";
  } else if (fullName.length < 2) {
    errors.fullName = "min_length";
  } else if (fullName.length > 120) {
    errors.fullName = "max_length";
  }

  const email = typeof raw.email === "string" ? raw.email.trim().toLowerCase() : "";
  if (!email) {
    errors.email = "required";
  } else if (!isValidEmail(email)) {
    errors.email = "invalid_email";
  }

  const phone = typeof raw.phone === "string" ? raw.phone.trim() : "";
  if (!phone) {
    errors.phone = "required";
  } else if (!isValidPhone(phone)) {
    errors.phone = "invalid_phone";
  }

  const propertyAddress =
    typeof raw.propertyAddress === "string" ? raw.propertyAddress.trim() : "";
  if (!propertyAddress) {
    errors.propertyAddress = "required";
  } else if (propertyAddress.length < 5) {
    errors.propertyAddress = "min_length";
  } else if (propertyAddress.length > 250) {
    errors.propertyAddress = "max_length";
  }

  if (!raw.propertyType) {
    errors.propertyType = "required";
  } else if (!isValidPropertyType(raw.propertyType)) {
    errors.propertyType = "invalid_property_type";
  }

  let numberOfUnits: number | null = null;
  if (raw.numberOfUnits !== undefined && raw.numberOfUnits !== null && raw.numberOfUnits !== ("" as unknown)) {
    const parsed = Number(raw.numberOfUnits);
    if (!Number.isInteger(parsed) || parsed < 1 || parsed > 1000) {
      errors.numberOfUnits = "invalid_units";
    } else {
      numberOfUnits = parsed;
    }
  }

  if (typeof raw.currentlyRented !== "boolean") {
    errors.currentlyRented = "required";
  }

  const additionalInfoRaw =
    typeof raw.additionalInfo === "string" ? raw.additionalInfo.trim() : "";
  if (additionalInfoRaw.length > 3000) {
    errors.additionalInfo = "max_length";
  }

  if (raw.privacyConsent !== true) {
    errors.privacyConsent = "consent_required";
  }

  const photosInput = Array.isArray(raw.photos) ? raw.photos : [];
  const validatedPhotos: UploadedPhotoInput[] = [];

  if (photosInput.length > MAX_PROPERTY_PHOTOS) {
    errors.photos = "too_many_photos";
  } else {
    for (let i = 0; i < photosInput.length; i += 1) {
      const item = photosInput[i];
      if (
        !item ||
        typeof item.url !== "string" ||
        typeof item.storageKey !== "string" ||
        !item.storageKey.startsWith("properties/") ||
        item.storageKey.includes("..") ||
        typeof item.fileName !== "string" ||
        item.fileName.trim().length === 0 ||
        typeof item.mimeType !== "string" ||
        !(ALLOWED_PHOTO_MIME_TYPES as readonly string[]).includes(item.mimeType) ||
        typeof item.sizeBytes !== "number" ||
        !Number.isInteger(item.sizeBytes) ||
        item.sizeBytes <= 0 ||
        item.sizeBytes > MAX_PHOTO_SIZE_BYTES
      ) {
        errors.photos = "invalid_photo";
        break;
      }

      validatedPhotos.push({
        url: item.url.trim(),
        storageKey: item.storageKey.trim(),
        fileName: item.fileName.trim().slice(0, 255),
        mimeType: item.mimeType,
        sizeBytes: item.sizeBytes,
        sortOrder: i,
      });
    }
  }

  if (Object.keys(errors).length > 0) {
    return { valid: false, errors };
  }

  const locale: Locale = raw.locale === "en" ? "en" : "nl";

  return {
    valid: true,
    errors: {},
    data: {
      fullName,
      email,
      phone,
      propertyAddress,
      propertyType: raw.propertyType as PropertyTypeValue,
      numberOfUnits,
      currentlyRented: raw.currentlyRented as boolean,
      additionalInfo: additionalInfoRaw.length > 0 ? additionalInfoRaw : null,
      privacyConsent: true,
      locale,
      photos: validatedPhotos,
    },
  };
}
