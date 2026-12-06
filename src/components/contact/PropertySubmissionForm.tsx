"use client";

import { useEffect, useRef, useState, type ChangeEvent, type DragEvent, type FormEvent } from "react";
import Link from "next/link";
import {
  getContactContent,
  getFieldErrorMessage,
  PROPERTY_TYPE_LABELS,
} from "@/lib/content/contact";
import { useLanguage } from "@/lib/i18n/LanguageProvider";
import { SITE_ROUTES } from "@/lib/site";
import {
  ALLOWED_PHOTO_MIME_TYPES,
  MAX_PHOTO_SIZE_BYTES,
  MAX_PROPERTY_PHOTOS,
} from "@/lib/storage/s3";
import {
  PROPERTY_TYPE_VALUES,
  validatePropertySubmission,
  type PropertyFieldErrors,
  type PropertyFieldName,
  type PropertyTypeValue,
  type UploadedPhotoInput,
} from "@/lib/validation/property-submission";

interface LocalPhotoItem {
  id: string;
  file: File;
  previewUrl: string;
}

interface SubmissionSuccess {
  id: string;
  referenceCode: string;
  photoCount: number;
}

function formatFileSize(bytes: number): string {
  if (bytes < 1024 * 1024) {
    return `${Math.max(1, Math.round(bytes / 1024))} KB`;
  }
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

export function PropertySubmissionForm() {
  const { locale } = useLanguage();
  const content = getContactContent(locale);
  const typeLabels = PROPERTY_TYPE_LABELS[locale];

  // Form fields (preserved seamlessly across NL/EN toggles)
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [propertyAddress, setPropertyAddress] = useState("");
  const [propertyType, setPropertyType] = useState<PropertyTypeValue | "">("");
  const [numberOfUnits, setNumberOfUnits] = useState("");
  const [currentlyRented, setCurrentlyRented] = useState<boolean | null>(null);
  const [additionalInfo, setAdditionalInfo] = useState("");
  const [privacyConsent, setPrivacyConsent] = useState(false);
  const [websiteHoneypot, setWebsiteHoneypot] = useState("");

  // Local photo queue (max 10)
  const [localPhotos, setLocalPhotos] = useState<LocalPhotoItem[]>([]);
  const [isDragging, setIsDragging] = useState(false);

  // Validation & submission state
  const [fieldErrors, setFieldErrors] = useState<PropertyFieldErrors>({});
  const [bannerState, setBannerState] = useState<{
    type: "error" | "warning";
    key: "duplicate" | "rate_limit" | "upload" | "validation" | "generic";
  } | null>(null);
  const [submitPhase, setSubmitPhase] = useState<
    | { status: "idle" }
    | { status: "uploading"; done: number; total: number }
    | { status: "submitting" }
  >({ status: "idle" });
  const [success, setSuccess] = useState<SubmissionSuccess | null>(null);

  const formStartedAtRef = useRef<number>(0);
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const localPhotosRef = useRef<LocalPhotoItem[]>([]);

  useEffect(() => {
    formStartedAtRef.current = Date.now();
  }, []);

  useEffect(() => {
    localPhotosRef.current = localPhotos;
  }, [localPhotos]);

  useEffect(() => {
    return () => {
      for (const item of localPhotosRef.current) {
        URL.revokeObjectURL(item.previewUrl);
      }
    };
  }, []);

  const isBusy = submitPhase.status !== "idle";

  function clearFieldError(field: PropertyFieldName) {
    setFieldErrors((prev) => {
      if (!prev[field]) return prev;
      const next = { ...prev };
      delete next[field];
      return next;
    });
  }

  function addSelectedFiles(fileList: FileList | File[]) {
    const incoming = Array.from(fileList);
    if (incoming.length === 0) return;

    clearFieldError("photos");
    setBannerState(null);

    if (localPhotos.length + incoming.length > MAX_PROPERTY_PHOTOS) {
      setFieldErrors((prev) => ({ ...prev, photos: "too_many_photos" }));
      return;
    }

    const accepted: LocalPhotoItem[] = [];
    for (const file of incoming) {
      const mime = file.type.toLowerCase();
      const validType = (ALLOWED_PHOTO_MIME_TYPES as readonly string[]).includes(mime);
      const validSize = file.size > 0 && file.size <= MAX_PHOTO_SIZE_BYTES;

      if (!validType || !validSize) {
        setFieldErrors((prev) => ({ ...prev, photos: "invalid_photo" }));
        for (const item of accepted) URL.revokeObjectURL(item.previewUrl);
        return;
      }

      accepted.push({
        id: `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`,
        file,
        previewUrl: URL.createObjectURL(file),
      });
    }

    setLocalPhotos((prev) => [...prev, ...accepted]);
  }

  function handleFileChange(event: ChangeEvent<HTMLInputElement>) {
    if (event.target.files) {
      addSelectedFiles(event.target.files);
      event.target.value = "";
    }
  }

  function handleDrop(event: DragEvent<HTMLDivElement>) {
    event.preventDefault();
    setIsDragging(false);
    if (!isBusy && event.dataTransfer.files) {
      addSelectedFiles(event.dataTransfer.files);
    }
  }

  function handleRemovePhoto(id: string) {
    setLocalPhotos((prev) => {
      const target = prev.find((p) => p.id === id);
      if (target) URL.revokeObjectURL(target.previewUrl);
      return prev.filter((p) => p.id !== id);
    });
    clearFieldError("photos");
  }

  function resetForm() {
    for (const item of localPhotos) {
      URL.revokeObjectURL(item.previewUrl);
    }
    setFullName("");
    setEmail("");
    setPhone("");
    setPropertyAddress("");
    setPropertyType("");
    setNumberOfUnits("");
    setCurrentlyRented(null);
    setAdditionalInfo("");
    setPrivacyConsent(false);
    setWebsiteHoneypot("");
    setLocalPhotos([]);
    setFieldErrors({});
    setBannerState(null);
    setSuccess(null);
    formStartedAtRef.current = Date.now();
  }

  async function uploadPhotosToMinio(): Promise<UploadedPhotoInput[]> {
    if (localPhotos.length === 0) return [];

    setSubmitPhase({ status: "uploading", done: 0, total: localPhotos.length });

    const presignRes = await fetch("/api/uploads/presign", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        files: localPhotos.map((item) => ({
          fileName: item.file.name,
          mimeType: item.file.type.toLowerCase(),
          sizeBytes: item.file.size,
        })),
      }),
    });

    if (!presignRes.ok) {
      throw new Error("PRESIGN_FAILED");
    }

    const { uploads } = (await presignRes.json()) as {
      uploads: Array<{
        fileName: string;
        mimeType: string;
        sizeBytes: number;
        storageKey: string;
        uploadUrl: string;
        url: string;
      }>;
    };

    const uploaded: UploadedPhotoInput[] = [];

    for (let i = 0; i < uploads.length; i += 1) {
      const target = uploads[i];
      const localItem = localPhotos[i];

      const putRes = await fetch(target.uploadUrl, {
        method: "PUT",
        headers: {
          "Content-Type": target.mimeType,
        },
        body: localItem.file,
      });

      if (!putRes.ok) {
        throw new Error("S3_PUT_FAILED");
      }

      uploaded.push({
        url: target.url,
        storageKey: target.storageKey,
        fileName: target.fileName,
        mimeType: target.mimeType,
        sizeBytes: target.sizeBytes,
        sortOrder: i,
      });

      setSubmitPhase({ status: "uploading", done: i + 1, total: uploads.length });
    }

    return uploaded;
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (isBusy) return;

    setBannerState(null);

    const parsedUnits =
      numberOfUnits.trim() === "" ? null : Number(numberOfUnits.trim());

    const clientCheck = validatePropertySubmission({
      fullName,
      email,
      phone,
      propertyAddress,
      propertyType,
      numberOfUnits: parsedUnits,
      currentlyRented,
      additionalInfo,
      privacyConsent,
      locale,
      photos: [],
    });

    const combinedErrors: PropertyFieldErrors = { ...clientCheck.errors };
    if (localPhotos.length > MAX_PROPERTY_PHOTOS) {
      combinedErrors.photos = "too_many_photos";
    }

    if (Object.keys(combinedErrors).length > 0) {
      setFieldErrors(combinedErrors);
      setBannerState({ type: "error", key: "validation" });
      return;
    }

    setFieldErrors({});

    let uploadedPhotos: UploadedPhotoInput[] = [];
    try {
      uploadedPhotos = await uploadPhotosToMinio();
    } catch {
      setSubmitPhase({ status: "idle" });
      setBannerState({ type: "error", key: "upload" });
      return;
    }

    setSubmitPhase({ status: "submitting" });

    try {
      const response = await fetch("/api/properties", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName,
          email,
          phone,
          propertyAddress,
          propertyType,
          numberOfUnits: parsedUnits,
          currentlyRented,
          additionalInfo,
          privacyConsent,
          locale,
          photos: uploadedPhotos,
          website: websiteHoneypot,
          formStartedAt: formStartedAtRef.current,
        }),
      });

      const payload = (await response.json().catch(() => ({}))) as {
        id?: string;
        referenceCode?: string;
        photoCount?: number;
        code?: string;
        fieldErrors?: PropertyFieldErrors;
      };

      if (!response.ok) {
        if (response.status === 409 || payload.code === "DUPLICATE_SUBMISSION") {
          setBannerState({ type: "warning", key: "duplicate" });
        } else if (response.status === 429 || payload.code === "RATE_LIMITED") {
          setBannerState({ type: "error", key: "rate_limit" });
        } else if (response.status === 400 && payload.fieldErrors) {
          setFieldErrors(payload.fieldErrors);
          setBannerState({ type: "error", key: "validation" });
        } else {
          setBannerState({ type: "error", key: "generic" });
        }
        return;
      }

      setSuccess({
        id: payload.id ?? "",
        referenceCode: payload.referenceCode ?? "HB-OK",
        photoCount: payload.photoCount ?? uploadedPhotos.length,
      });
    } catch {
      setBannerState({ type: "error", key: "generic" });
    } finally {
      setSubmitPhase({ status: "idle" });
    }
  }

  function getBannerText(): string | null {
    if (!bannerState) return null;
    switch (bannerState.key) {
      case "duplicate":
        return content.form.duplicateWarning;
      case "rate_limit":
        return content.form.rateLimitError;
      case "upload":
        return content.form.uploadError;
      case "validation":
        return content.form.fixFieldsError;
      default:
        return content.form.genericError;
    }
  }

  if (success) {
    return (
      <div className="rounded-2xl border border-success-border bg-surface p-8 shadow-(--shadow-card) sm:p-10">
        <span className="inline-flex items-center gap-2 rounded-full border border-success-border bg-success-bg px-3.5 py-1 text-xs font-semibold text-success">
          <svg
            className="h-3.5 w-3.5"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M20 6 9 17l-5-5" />
          </svg>
          {content.success.badge}
        </span>

        <h2 className="mt-4 font-display text-2xl font-bold text-ink-900 sm:text-3xl">
          {content.success.title}
        </h2>
        <p className="mt-3 text-sm leading-relaxed text-ink-600 sm:text-base">
          {content.success.description}
        </p>

        <dl className="mt-6 grid gap-4 rounded-xl border border-border bg-canvas p-5 sm:grid-cols-2">
          <div>
            <dt className="text-xs font-semibold tracking-wider text-ink-500 uppercase">
              {content.success.referenceLabel}
            </dt>
            <dd className="mt-1 font-mono text-lg font-bold text-forest-900">
              {success.referenceCode}
            </dd>
          </div>
          <div>
            <dt className="text-xs font-semibold tracking-wider text-ink-500 uppercase">
              {content.success.photosUploadedLabel}
            </dt>
            <dd className="mt-1 font-display text-lg font-bold text-forest-900">
              {success.photoCount} / {MAX_PROPERTY_PHOTOS}
            </dd>
          </div>
        </dl>

        <div className="mt-8 flex flex-wrap gap-3">
          <button
            type="button"
            onClick={resetForm}
            className="cursor-pointer rounded-lg bg-forest-900 px-5 py-3 text-sm font-semibold text-canvas transition-colors hover:bg-forest-950"
          >
            {content.success.anotherButton}
          </button>
          <Link
            href={SITE_ROUTES.home}
            className="rounded-lg border border-border bg-canvas px-5 py-3 text-sm font-semibold text-forest-900 transition-colors hover:border-forest-900"
          >
            {content.success.backHomeButton}
          </Link>
        </div>
      </div>
    );
  }

  const bannerMessage = getBannerText();

  return (
    <div className="rounded-2xl border border-border bg-surface p-7 shadow-(--shadow-card) sm:p-10">
      <div className="border-b border-border pb-6">
        <h2 className="font-display text-2xl font-bold text-ink-900">
          {content.form.sectionTitle}
        </h2>
        <p className="mt-1.5 text-sm text-ink-600">{content.form.sectionSubtitle}</p>
      </div>

      {bannerMessage && (
        <div
          role="alert"
          className={`mt-6 rounded-xl border px-4 py-3.5 text-sm font-medium ${
            bannerState?.type === "warning"
              ? "border-warning-border bg-warning-bg text-warning"
              : "border-error-border bg-error-bg text-error"
          }`}
        >
          {bannerMessage}
        </div>
      )}

      <form onSubmit={handleSubmit} noValidate className="mt-7 flex flex-col gap-6">
        {/* Hidden Honeypot Anti-Spam Input */}
        <div className="hidden" aria-hidden="true">
          <label htmlFor="hb-website">Website</label>
          <input
            id="hb-website"
            name="website"
            type="text"
            tabIndex={-1}
            autoComplete="off"
            value={websiteHoneypot}
            onChange={(e) => setWebsiteHoneypot(e.target.value)}
          />
        </div>

        {/* 1. Full Name */}
        <div>
          <label htmlFor="hb-full-name" className="mb-1.5 block text-sm font-medium text-ink-900">
            {content.form.fullNameLabel} <span className="text-error">*</span>
          </label>
          <input
            id="hb-full-name"
            name="fullName"
            type="text"
            autoComplete="name"
            required
            disabled={isBusy}
            value={fullName}
            onChange={(e) => {
              setFullName(e.target.value);
              clearFieldError("fullName");
            }}
            placeholder={content.form.fullNamePlaceholder}
            aria-invalid={Boolean(fieldErrors.fullName)}
            className={`w-full rounded-lg border bg-canvas px-4 py-3 text-sm text-ink-900 placeholder:text-ink-500 transition-colors focus:bg-surface focus:outline-none disabled:opacity-60 ${
              fieldErrors.fullName
                ? "border-error focus:border-error"
                : "border-border focus:border-forest-900"
            }`}
          />
          {fieldErrors.fullName && (
            <p className="mt-1.5 text-xs font-medium text-error">
              {getFieldErrorMessage(locale, "fullName", fieldErrors.fullName)}
            </p>
          )}
        </div>

        {/* 2 & 3. Email + Phone */}
        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="hb-email" className="mb-1.5 block text-sm font-medium text-ink-900">
              {content.form.emailLabel} <span className="text-error">*</span>
            </label>
            <input
              id="hb-email"
              name="email"
              type="email"
              autoComplete="email"
              required
              disabled={isBusy}
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                clearFieldError("email");
              }}
              placeholder={content.form.emailPlaceholder}
              aria-invalid={Boolean(fieldErrors.email)}
              className={`w-full rounded-lg border bg-canvas px-4 py-3 text-sm text-ink-900 placeholder:text-ink-500 transition-colors focus:bg-surface focus:outline-none disabled:opacity-60 ${
                fieldErrors.email
                  ? "border-error focus:border-error"
                  : "border-border focus:border-forest-900"
              }`}
            />
            {fieldErrors.email && (
              <p className="mt-1.5 text-xs font-medium text-error">
                {getFieldErrorMessage(locale, "email", fieldErrors.email)}
              </p>
            )}
          </div>

          <div>
            <label htmlFor="hb-phone" className="mb-1.5 block text-sm font-medium text-ink-900">
              {content.form.phoneLabel} <span className="text-error">*</span>
            </label>
            <input
              id="hb-phone"
              name="phone"
              type="tel"
              autoComplete="tel"
              required
              disabled={isBusy}
              value={phone}
              onChange={(e) => {
                setPhone(e.target.value);
                clearFieldError("phone");
              }}
              placeholder={content.form.phonePlaceholder}
              aria-invalid={Boolean(fieldErrors.phone)}
              className={`w-full rounded-lg border bg-canvas px-4 py-3 text-sm text-ink-900 placeholder:text-ink-500 transition-colors focus:bg-surface focus:outline-none disabled:opacity-60 ${
                fieldErrors.phone
                  ? "border-error focus:border-error"
                  : "border-border focus:border-forest-900"
              }`}
            />
            {fieldErrors.phone && (
              <p className="mt-1.5 text-xs font-medium text-error">
                {getFieldErrorMessage(locale, "phone", fieldErrors.phone)}
              </p>
            )}
          </div>
        </div>

        {/* 4. Property Address */}
        <div>
          <label
            htmlFor="hb-property-address"
            className="mb-1.5 block text-sm font-medium text-ink-900"
          >
            {content.form.propertyAddressLabel} <span className="text-error">*</span>
          </label>
          <input
            id="hb-property-address"
            name="propertyAddress"
            type="text"
            autoComplete="street-address"
            required
            disabled={isBusy}
            value={propertyAddress}
            onChange={(e) => {
              setPropertyAddress(e.target.value);
              clearFieldError("propertyAddress");
            }}
            placeholder={content.form.propertyAddressPlaceholder}
            aria-invalid={Boolean(fieldErrors.propertyAddress)}
            className={`w-full rounded-lg border bg-canvas px-4 py-3 text-sm text-ink-900 placeholder:text-ink-500 transition-colors focus:bg-surface focus:outline-none disabled:opacity-60 ${
              fieldErrors.propertyAddress
                ? "border-error focus:border-error"
                : "border-border focus:border-forest-900"
            }`}
          />
          {fieldErrors.propertyAddress && (
            <p className="mt-1.5 text-xs font-medium text-error">
              {getFieldErrorMessage(locale, "propertyAddress", fieldErrors.propertyAddress)}
            </p>
          )}
        </div>

        {/* 5 & 6. Property Type + Number of Units */}
        <div className="grid gap-5 sm:grid-cols-12">
          <div className="sm:col-span-8">
            <label
              htmlFor="hb-property-type"
              className="mb-1.5 block text-sm font-medium text-ink-900"
            >
              {content.form.propertyTypeLabel} <span className="text-error">*</span>
            </label>
            <select
              id="hb-property-type"
              name="propertyType"
              required
              disabled={isBusy}
              value={propertyType}
              onChange={(e) => {
                setPropertyType(e.target.value as PropertyTypeValue | "");
                clearFieldError("propertyType");
              }}
              aria-invalid={Boolean(fieldErrors.propertyType)}
              className={`w-full rounded-lg border bg-canvas px-4 py-3 text-sm text-ink-900 transition-colors focus:bg-surface focus:outline-none disabled:opacity-60 ${
                fieldErrors.propertyType
                  ? "border-error focus:border-error"
                  : "border-border focus:border-forest-900"
              }`}
            >
              <option value="">{content.form.propertyTypePlaceholder}</option>
              {PROPERTY_TYPE_VALUES.map((typeKey) => (
                <option key={typeKey} value={typeKey}>
                  {typeLabels[typeKey]}
                </option>
              ))}
            </select>
            {fieldErrors.propertyType && (
              <p className="mt-1.5 text-xs font-medium text-error">
                {getFieldErrorMessage(locale, "propertyType", fieldErrors.propertyType)}
              </p>
            )}
          </div>

          <div className="sm:col-span-4">
            <label htmlFor="hb-units" className="mb-1.5 block text-sm font-medium text-ink-900">
              {content.form.numberOfUnitsLabel}{" "}
              <span className="text-xs font-normal text-ink-500">
                {content.form.numberOfUnitsOptional}
              </span>
            </label>
            <input
              id="hb-units"
              name="numberOfUnits"
              type="number"
              min={1}
              max={1000}
              step={1}
              inputMode="numeric"
              disabled={isBusy}
              value={numberOfUnits}
              onChange={(e) => {
                setNumberOfUnits(e.target.value);
                clearFieldError("numberOfUnits");
              }}
              placeholder={content.form.numberOfUnitsPlaceholder}
              aria-invalid={Boolean(fieldErrors.numberOfUnits)}
              className={`w-full rounded-lg border bg-canvas px-4 py-3 text-sm text-ink-900 placeholder:text-ink-500 transition-colors focus:bg-surface focus:outline-none disabled:opacity-60 ${
                fieldErrors.numberOfUnits
                  ? "border-error focus:border-error"
                  : "border-border focus:border-forest-900"
              }`}
            />
            {fieldErrors.numberOfUnits && (
              <p className="mt-1.5 text-xs font-medium text-error">
                {getFieldErrorMessage(locale, "numberOfUnits", fieldErrors.numberOfUnits)}
              </p>
            )}
          </div>
        </div>

        {/* 7. Currently Rented? (Radio Group) */}
        <fieldset>
          <legend className="mb-2 block text-sm font-medium text-ink-900">
            {content.form.currentlyRentedLabel} <span className="text-error">*</span>
          </legend>
          <div className="grid gap-3 sm:grid-cols-2">
            {[
              { value: true, label: content.form.currentlyRentedYes },
              { value: false, label: content.form.currentlyRentedNo },
            ].map((option) => {
              const selected = currentlyRented === option.value;
              return (
                <label
                  key={String(option.value)}
                  className={`flex cursor-pointer items-center gap-3 rounded-xl border px-4 py-3 text-sm font-medium transition-colors ${
                    selected
                      ? "border-forest-900 bg-forest-50 text-forest-900"
                      : fieldErrors.currentlyRented
                        ? "border-error bg-canvas text-ink-900"
                        : "border-border bg-canvas text-ink-900 hover:border-forest-700/50"
                  }`}
                >
                  <input
                    type="radio"
                    name="currentlyRented"
                    disabled={isBusy}
                    checked={selected}
                    onChange={() => {
                      setCurrentlyRented(option.value);
                      clearFieldError("currentlyRented");
                    }}
                    className="h-4 w-4 accent-forest-900"
                  />
                  <span>{option.label}</span>
                </label>
              );
            })}
          </div>
          {fieldErrors.currentlyRented && (
            <p className="mt-1.5 text-xs font-medium text-error">
              {getFieldErrorMessage(locale, "currentlyRented", fieldErrors.currentlyRented)}
            </p>
          )}
        </fieldset>

        {/* Property Photos (Max 10 via MinIO S3 Presigned URLs) */}
        <div>
          <div className="mb-1.5 flex items-baseline justify-between gap-2">
            <label htmlFor="hb-photos" className="block text-sm font-medium text-ink-900">
              {content.form.photosLabel}{" "}
              <span className="text-xs font-normal text-ink-500">
                {content.form.photosOptional}
              </span>
            </label>
            <span className="text-xs font-semibold text-forest-700">
              {localPhotos.length} {content.form.photosCountSuffix}
            </span>
          </div>

          <div
            onDragOver={(e) => {
              e.preventDefault();
              if (!isBusy) setIsDragging(true);
            }}
            onDragLeave={() => setIsDragging(false)}
            onDrop={handleDrop}
            onClick={() => !isBusy && localPhotos.length < MAX_PROPERTY_PHOTOS && fileInputRef.current?.click()}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if ((e.key === "Enter" || e.key === " ") && !isBusy && localPhotos.length < MAX_PROPERTY_PHOTOS) {
                e.preventDefault();
                fileInputRef.current?.click();
              }
            }}
            className={`flex cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed px-6 py-7 text-center transition-colors ${
              isDragging
                ? "border-gold-500 bg-sand-100"
                : fieldErrors.photos
                  ? "border-error bg-error-bg/40"
                  : "border-border bg-canvas hover:border-forest-700/50 hover:bg-forest-50/40"
            } ${localPhotos.length >= MAX_PROPERTY_PHOTOS || isBusy ? "cursor-not-allowed opacity-60" : ""}`}
          >
            <input
              ref={fileInputRef}
              id="hb-photos"
              type="file"
              accept={ALLOWED_PHOTO_MIME_TYPES.join(",")}
              multiple
              disabled={isBusy || localPhotos.length >= MAX_PROPERTY_PHOTOS}
              onChange={handleFileChange}
              className="hidden"
            />
            <svg
              className="h-7 w-7 text-forest-700"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.75"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
              <polyline points="17 8 12 3 7 8" />
              <line x1="12" x2="12" y1="3" y2="15" />
            </svg>
            <p className="mt-2.5 text-sm font-semibold text-forest-900">
              {content.form.photosDropPrompt}
            </p>
            <p className="mt-1 text-xs text-ink-500">{content.form.photosHelper}</p>
          </div>

          {fieldErrors.photos && (
            <p className="mt-1.5 text-xs font-medium text-error">
              {getFieldErrorMessage(locale, "photos", fieldErrors.photos)}
            </p>
          )}

          {localPhotos.length > 0 && (
            <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-5">
              {localPhotos.map((item, idx) => (
                <div
                  key={item.id}
                  className="group relative overflow-hidden rounded-xl border border-border bg-canvas"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={item.previewUrl}
                    alt={item.file.name}
                    className="aspect-[4/3] w-full object-cover"
                  />
                  <div className="flex items-center justify-between gap-1 px-2 py-1.5 text-[10px] text-ink-600">
                    <span className="truncate font-medium">#{idx + 1}</span>
                    <span className="shrink-0">{formatFileSize(item.file.size)}</span>
                  </div>
                  <button
                    type="button"
                    disabled={isBusy}
                    onClick={(e) => {
                      e.stopPropagation();
                      handleRemovePhoto(item.id);
                    }}
                    aria-label={`${content.form.removePhotoLabel} ${item.file.name}`}
                    className="absolute right-1.5 top-1.5 inline-flex h-6 w-6 cursor-pointer items-center justify-center rounded-full bg-forest-950/80 text-canvas transition-colors hover:bg-error disabled:opacity-50"
                  >
                    <svg
                      className="h-3.5 w-3.5"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M18 6 6 18" />
                      <path d="m6 6 12 12" />
                    </svg>
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* 8. Additional Information */}
        <div>
          <label
            htmlFor="hb-additional-info"
            className="mb-1.5 block text-sm font-medium text-ink-900"
          >
            {content.form.additionalInfoLabel}{" "}
            <span className="text-xs font-normal text-ink-500">
              {content.form.numberOfUnitsOptional}
            </span>
          </label>
          <textarea
            id="hb-additional-info"
            name="additionalInfo"
            rows={4}
            disabled={isBusy}
            value={additionalInfo}
            onChange={(e) => {
              setAdditionalInfo(e.target.value);
              clearFieldError("additionalInfo");
            }}
            placeholder={content.form.additionalInfoPlaceholder}
            aria-invalid={Boolean(fieldErrors.additionalInfo)}
            className={`w-full rounded-lg border bg-canvas px-4 py-3 text-sm text-ink-900 placeholder:text-ink-500 transition-colors focus:bg-surface focus:outline-none disabled:opacity-60 ${
              fieldErrors.additionalInfo
                ? "border-error focus:border-error"
                : "border-border focus:border-forest-900"
            }`}
          />
          {fieldErrors.additionalInfo && (
            <p className="mt-1.5 text-xs font-medium text-error">
              {getFieldErrorMessage(locale, "additionalInfo", fieldErrors.additionalInfo)}
            </p>
          )}
        </div>

        {/* 9. Privacy Policy Consent */}
        <div>
          <label
            className={`flex cursor-pointer items-start gap-3 rounded-xl border p-4 text-xs leading-relaxed sm:text-sm ${
              fieldErrors.privacyConsent
                ? "border-error bg-error-bg/40 text-ink-900"
                : "border-border bg-canvas text-ink-600"
            }`}
          >
            <input
              type="checkbox"
              name="privacyConsent"
              disabled={isBusy}
              checked={privacyConsent}
              onChange={(e) => {
                setPrivacyConsent(e.target.checked);
                clearFieldError("privacyConsent");
              }}
              className="mt-1 h-4 w-4 shrink-0 accent-forest-900"
            />
            <span>
              {content.form.privacyPrefix}
              <Link
                href={SITE_ROUTES.privacyPolicy}
                target="_blank"
                className="font-semibold text-forest-900 underline decoration-gold-500 underline-offset-2 hover:text-forest-700"
              >
                {content.form.privacyLinkLabel}
              </Link>
              {content.form.privacySuffix} <span className="text-error">*</span>
            </span>
          </label>
          {fieldErrors.privacyConsent && (
            <p className="mt-1.5 text-xs font-medium text-error">
              {getFieldErrorMessage(locale, "privacyConsent", fieldErrors.privacyConsent)}
            </p>
          )}
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          disabled={isBusy}
          className="inline-flex w-full cursor-pointer items-center justify-center gap-2.5 rounded-lg bg-forest-900 px-6 py-4 text-sm font-semibold text-canvas shadow-sm transition-colors hover:bg-forest-950 disabled:cursor-not-allowed disabled:opacity-65 sm:text-base"
        >
          {isBusy && (
            <span className="h-4 w-4 animate-spin rounded-full border-2 border-canvas/40 border-t-canvas" />
          )}
          <span>
            {submitPhase.status === "uploading"
              ? content.form.uploadingPhotosStatus(submitPhase.done, submitPhase.total)
              : submitPhase.status === "submitting"
                ? content.form.submittingStatus
                : content.form.submitButton}
          </span>
        </button>
      </form>
    </div>
  );
}
