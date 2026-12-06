"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { AdminShell } from "@/components/admin/AdminShell";
import { PROPERTY_TYPE_LABELS } from "@/lib/content/contact";
import { useDocumentTitle, useLanguage } from "@/lib/i18n/LanguageProvider";
import type { PropertyTypeValue } from "@/lib/validation/property-submission";

interface PropertyPhotoDetail {
  id: string;
  url: string;
  viewUrl: string;
  storageKey: string | null;
  fileName: string;
  mimeType: string;
  sizeBytes: number;
  sortOrder: number;
}

interface PropertyDetail {
  id: string;
  referenceCode: string;
  fullName: string;
  email: string;
  phone: string;
  propertyAddress: string;
  propertyType: PropertyTypeValue;
  numberOfUnits: number | null;
  currentlyRented: boolean;
  additionalInfo: string | null;
  privacyConsent: boolean;
  privacyConsentAt: string;
  locale: string;
  createdAt: string;
  photos: PropertyPhotoDetail[];
}

interface AdminPropertyDetailViewProps {
  propertyId: string;
  username: string;
  expiresAt: number;
}

function formatFileSize(bytes: number): string {
  if (bytes < 1024 * 1024) return `${Math.max(1, Math.round(bytes / 1024))} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

export function AdminPropertyDetailView({
  propertyId,
  username,
  expiresAt,
}: AdminPropertyDetailViewProps) {
  const router = useRouter();
  const { locale } = useLanguage();
  const isEn = locale === "en";
  const typeLabels = PROPERTY_TYPE_LABELS[locale];

  const [property, setProperty] = useState<PropertyDetail | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [deleting, setDeleting] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  useDocumentTitle(
    property
      ? `${property.referenceCode} — ${property.propertyAddress} | Huurbaken`
      : isEn
        ? "Property Details | Huurbaken Admin"
        : "Panddetails | Huurbaken Beheer"
  );

  useEffect(() => {
    let cancelled = false;

    async function loadProperty() {
      try {
        let res = await fetch(`/api/admin/properties/${propertyId}`, {
          credentials: "same-origin",
        });
        if (res.status === 401) {
          const refreshRes = await fetch("/api/admin/refresh", {
            method: "POST",
            credentials: "same-origin",
          });
          if (!refreshRes.ok) {
            if (!cancelled) router.replace("/admin/login");
            return;
          }
          res = await fetch(`/api/admin/properties/${propertyId}`, {
            credentials: "same-origin",
          });
        }

        if (res.status === 404) {
          if (!cancelled) {
            setError(isEn ? "Property submission not found." : "Woningaanvraag niet gevonden.");
          }
          return;
        }

        if (!res.ok) {
          throw new Error("Failed to load property details");
        }

        const json = (await res.json()) as { property: PropertyDetail };
        if (!cancelled) {
          setProperty(json.property);
          setError(null);
        }
      } catch {
        if (!cancelled) {
          setError(
            isEn
              ? "Unable to load this property submission."
              : "Kan de gegevens van deze woningaanvraag niet laden."
          );
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }

    loadProperty();

    return () => {
      cancelled = true;
    };
  }, [isEn, propertyId, router]);

  useEffect(() => {
    if (lightboxIndex === null || !property) return;
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") setLightboxIndex(null);
      if (e.key === "ArrowRight") {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % property!.photos.length
        );
      }
      if (e.key === "ArrowLeft") {
        setLightboxIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + property!.photos.length) % property!.photos.length
        );
      }
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [lightboxIndex, property]);

  async function handleDelete() {
    if (!property) return;
    const confirmed = window.confirm(
      isEn
        ? `Permanently delete submission ${property.referenceCode} and all ${property.photos.length} photo(s) from database and MinIO S3?`
        : `Aanvraag ${property.referenceCode} en alle ${property.photos.length} foto('s) definitief verwijderen uit de database en MinIO S3?`
    );
    if (!confirmed) return;

    setDeleting(true);
    try {
      const res = await fetch(`/api/admin/properties/${property.id}`, {
        method: "DELETE",
        credentials: "same-origin",
      });
      if (!res.ok) throw new Error("Delete failed");
      router.replace("/admin/properties");
      router.refresh();
    } catch {
      setError(isEn ? "Failed to delete submission." : "Verwijderen is mislukt.");
      setDeleting(false);
    }
  }

  return (
    <AdminShell
      username={username}
      expiresAt={expiresAt}
      title={property ? `${property.referenceCode} · ${property.propertyAddress}` : isEn ? "Property Details" : "Panddetails"}
      subtitle={
        isEn
          ? "Full owner submission & uploaded MinIO S3 gallery"
          : "Volledige woningaanvraag & geüploade MinIO S3-fotogalerij"
      }
    >
      {/* Back Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Link
          href="/admin/properties"
          className="inline-flex items-center gap-2 text-sm font-semibold text-forest-900 hover:text-gold-600"
        >
          <span>&larr;</span>
          <span>{isEn ? "Back to Listed Properties" : "Terug naar ingediende panden"}</span>
        </Link>

        {property && (
          <button
            type="button"
            disabled={deleting}
            onClick={handleDelete}
            className="cursor-pointer rounded-lg border border-error-border bg-error-bg px-4 py-2 text-xs font-semibold text-error transition-colors hover:bg-error hover:text-canvas disabled:opacity-50"
          >
            {deleting
              ? isEn
                ? "Deleting..."
                : "Verwijderen..."
              : isEn
                ? "Delete Submission & S3 Photos"
                : "Verwijder aanvraag & S3-foto's"}
          </button>
        )}
      </div>

      {loading ? (
        <div className="flex flex-col items-center justify-center gap-3 rounded-2xl border border-border bg-surface py-20">
          <div className="h-6 w-6 animate-spin rounded-full border-2 border-forest-900 border-t-gold-500" />
          <p className="text-sm text-ink-600">
            {isEn ? "Loading property details..." : "Panddetails laden..."}
          </p>
        </div>
      ) : error || !property ? (
        <div className="rounded-2xl border border-error-border bg-error-bg p-8 text-center text-sm font-medium text-error">
          {error ?? (isEn ? "Property not found." : "Pand niet gevonden.")}
        </div>
      ) : (
        <>
          <div className="grid gap-6 lg:grid-cols-12">
            {/* Property Details Card */}
            <section className="rounded-2xl border border-border bg-surface p-7 shadow-(--shadow-card) lg:col-span-7">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border pb-5">
                <div>
                  <span className="font-mono text-xs font-semibold text-gold-600">
                    {property.referenceCode}
                  </span>
                  <h2 className="mt-1 font-display text-2xl font-bold text-ink-900">
                    {property.propertyAddress}
                  </h2>
                </div>
                <span
                  className={`rounded-full px-3 py-1 text-xs font-semibold ${
                    property.currentlyRented
                      ? "bg-success-bg text-success"
                      : "bg-sand-100 text-ink-600"
                  }`}
                >
                  {property.currentlyRented
                    ? isEn
                      ? "Currently Rented"
                      : "Momenteel verhuurd"
                    : isEn
                      ? "Not Rented"
                      : "Niet verhuurd"}
                </span>
              </div>

              <dl className="mt-6 grid gap-5 sm:grid-cols-2">
                <div>
                  <dt className="text-xs font-semibold tracking-wider text-ink-500 uppercase">
                    {isEn ? "Property Type" : "Type pand"}
                  </dt>
                  <dd className="mt-1 font-medium text-ink-900">
                    {typeLabels[property.propertyType]}
                  </dd>
                </div>

                <div>
                  <dt className="text-xs font-semibold tracking-wider text-ink-500 uppercase">
                    {isEn ? "Number of Units" : "Aantal wooneenheden"}
                  </dt>
                  <dd className="mt-1 font-medium text-ink-900">
                    {property.numberOfUnits !== null
                      ? property.numberOfUnits
                      : isEn
                        ? "Not specified"
                        : "Niet opgegeven"}
                  </dd>
                </div>

                <div>
                  <dt className="text-xs font-semibold tracking-wider text-ink-500 uppercase">
                    {isEn ? "Submitted On" : "Ingediend op"}
                  </dt>
                  <dd className="mt-1 text-sm text-ink-900">
                    {new Date(property.createdAt).toLocaleString(isEn ? "en-GB" : "nl-NL")}
                  </dd>
                </div>

                <div>
                  <dt className="text-xs font-semibold tracking-wider text-ink-500 uppercase">
                    {isEn ? "Form Language & GDPR Consent" : "Taal & AVG-toestemming"}
                  </dt>
                  <dd className="mt-1 text-sm text-ink-900">
                    <span className="rounded bg-sand-100 px-1.5 py-0.5 text-xs font-semibold text-forest-900 uppercase">
                      {property.locale}
                    </span>
                    <span className="ml-2 text-xs text-success">
                      ✓ {isEn ? "Consented" : "Akkoord"}
                    </span>
                  </dd>
                </div>
              </dl>

              <div className="mt-6 border-t border-border pt-6">
                <h3 className="text-xs font-semibold tracking-wider text-ink-500 uppercase">
                  {isEn ? "Additional Information" : "Aanvullende informatie"}
                </h3>
                <p className="mt-2 whitespace-pre-wrap text-sm leading-relaxed text-ink-600">
                  {property.additionalInfo ||
                    (isEn
                      ? "No additional notes provided by the owner."
                      : "Geen aanvullende toelichting opgegeven door de eigenaar.")}
                </p>
              </div>
            </section>

            {/* Owner Contact Card */}
            <aside className="rounded-2xl bg-forest-900 p-7 text-canvas shadow-(--shadow-card) lg:col-span-5">
              <p className="text-xs font-semibold tracking-[0.16em] text-gold-400 uppercase">
                {isEn ? "Property Owner Contact" : "Contactgegevens eigenaar"}
              </p>
              <h2 className="mt-2 font-display text-2xl font-bold text-canvas">
                {property.fullName}
              </h2>

              <div className="mt-6 flex flex-col gap-4 border-t border-canvas/15 pt-6 text-sm">
                <div>
                  <p className="text-xs text-canvas/60">{isEn ? "Email" : "E-mailadres"}</p>
                  <a
                    href={`mailto:${property.email}`}
                    className="mt-0.5 inline-block font-semibold text-canvas hover:text-gold-400"
                  >
                    {property.email}
                  </a>
                </div>

                <div>
                  <p className="text-xs text-canvas/60">{isEn ? "Telephone" : "Telefoonnummer"}</p>
                  <a
                    href={`tel:${property.phone}`}
                    className="mt-0.5 inline-block font-semibold text-canvas hover:text-gold-400"
                  >
                    {property.phone}
                  </a>
                </div>
              </div>

              <div className="mt-7 flex flex-wrap gap-3">
                <a
                  href={`tel:${property.phone}`}
                  className="inline-flex flex-1 items-center justify-center rounded-lg bg-gold-500 px-4 py-2.5 text-xs font-semibold text-forest-950 transition-colors hover:bg-gold-400"
                >
                  {isEn ? "Call Owner" : "Bel eigenaar"}
                </a>
                <a
                  href={`mailto:${property.email}?subject=${encodeURIComponent(`Huurbaken — ${property.propertyAddress} (${property.referenceCode})`)}`}
                  className="inline-flex flex-1 items-center justify-center rounded-lg border border-canvas/25 px-4 py-2.5 text-xs font-semibold text-canvas transition-colors hover:bg-canvas/10"
                >
                  {isEn ? "Send Email" : "Stuur e-mail"}
                </a>
              </div>
            </aside>
          </div>

          {/* Photo Gallery (MinIO S3 Presigned GET URLs) */}
          <section className="rounded-2xl border border-border bg-surface p-7 shadow-(--shadow-card)">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border pb-4">
              <div>
                <h2 className="font-display text-lg font-bold text-ink-900">
                  {isEn ? "Uploaded Property Photos" : "Geüploade pandfoto's"}
                </h2>
                <p className="text-xs text-ink-500">
                  {property.photos.length} / 10{" "}
                  {isEn
                    ? "photos stored in MinIO S3 (served via presigned URL)"
                    : "foto's opgeslagen in MinIO S3 (geladen via presigned URL)"}
                </p>
              </div>
            </div>

            {property.photos.length === 0 ? (
              <p className="py-10 text-center text-sm text-ink-500">
                {isEn
                  ? "No photos were uploaded with this submission."
                  : "Er zijn geen foto's meegestuurd bij deze aanvraag."}
              </p>
            ) : (
              <div className="mt-6 grid gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5">
                {property.photos.map((photo, index) => (
                  <button
                    key={photo.id}
                    type="button"
                    onClick={() => setLightboxIndex(index)}
                    className="group cursor-pointer overflow-hidden rounded-xl border border-border bg-canvas text-left transition-colors hover:border-forest-900"
                  >
                    <div className="relative aspect-[4/3] overflow-hidden bg-sand-100">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={photo.viewUrl}
                        alt={photo.fileName}
                        className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                      />
                    </div>
                    <div className="p-2.5">
                      <p className="truncate text-xs font-medium text-ink-900">{photo.fileName}</p>
                      <p className="mt-0.5 text-[11px] text-ink-500">
                        #{index + 1} · {formatFileSize(photo.sizeBytes)}
                      </p>
                    </div>
                  </button>
                ))}
              </div>
            )}
          </section>

          {/* Lightbox Modal */}
          {lightboxIndex !== null && property.photos[lightboxIndex] && (
            <div
              role="dialog"
              aria-modal="true"
              className="fixed inset-0 z-50 flex items-center justify-center bg-forest-950/90 p-4 backdrop-blur-xs"
              onClick={() => setLightboxIndex(null)}
            >
              <div
                className="relative flex max-h-[90vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl bg-forest-950 shadow-2xl"
                onClick={(e) => e.stopPropagation()}
              >
                <div className="flex items-center justify-between border-b border-canvas/15 px-5 py-3 text-xs text-canvas">
                  <span className="truncate font-medium">
                    {lightboxIndex + 1} / {property.photos.length} —{" "}
                    {property.photos[lightboxIndex].fileName}
                  </span>
                  <div className="flex items-center gap-3">
                    <a
                      href={property.photos[lightboxIndex].viewUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-semibold text-gold-400 hover:underline"
                    >
                      {isEn ? "Open original" : "Open origineel"}
                    </a>
                    <button
                      type="button"
                      onClick={() => setLightboxIndex(null)}
                      className="cursor-pointer rounded-md border border-canvas/20 px-2.5 py-1 font-semibold hover:border-gold-400"
                    >
                      ✕
                    </button>
                  </div>
                </div>

                <div className="relative flex flex-1 items-center justify-center bg-black/50 p-4">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={property.photos[lightboxIndex].viewUrl}
                    alt={property.photos[lightboxIndex].fileName}
                    className="max-h-[75vh] max-w-full rounded-lg object-contain"
                  />

                  {property.photos.length > 1 && (
                    <>
                      <button
                        type="button"
                        onClick={() =>
                          setLightboxIndex(
                            (lightboxIndex - 1 + property.photos.length) % property.photos.length
                          )
                        }
                        aria-label="Previous photo"
                        className="absolute left-3 top-1/2 -translate-y-1/2 cursor-pointer rounded-full bg-forest-900/85 px-3.5 py-2 text-lg font-bold text-canvas hover:bg-gold-500 hover:text-forest-950"
                      >
                        ‹
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          setLightboxIndex((lightboxIndex + 1) % property.photos.length)
                        }
                        aria-label="Next photo"
                        className="absolute right-3 top-1/2 -translate-y-1/2 cursor-pointer rounded-full bg-forest-900/85 px-3.5 py-2 text-lg font-bold text-canvas hover:bg-gold-500 hover:text-forest-950"
                      >
                        ›
                      </button>
                    </>
                  )}
                </div>
              </div>
            </div>
          )}
        </>
      )}
    </AdminShell>
  );
}
