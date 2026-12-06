"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { AdminShell } from "@/components/admin/AdminShell";
import { PROPERTY_TYPE_LABELS } from "@/lib/content/contact";
import { useDocumentTitle, useLanguage } from "@/lib/i18n/LanguageProvider";
import {
  PROPERTY_TYPE_VALUES,
  type PropertyTypeValue,
} from "@/lib/validation/property-submission";

interface AdminPropertyPhoto {
  id: string;
  url: string;
  viewUrl: string;
  fileName: string;
  mimeType: string;
  sizeBytes: number;
  sortOrder: number;
}

interface AdminPropertyItem {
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
  locale: string;
  createdAt: string;
  photos: AdminPropertyPhoto[];
}

interface AdminPropertiesResponse {
  items: AdminPropertyItem[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
  summary: {
    total: number;
    rentedCount: number;
    multiUnitCount: number;
    totalUnits: number;
    totalPhotos: number;
  };
}

interface AdminPropertiesViewProps {
  username: string;
  expiresAt: number;
}

export function AdminPropertiesView({ username, expiresAt }: AdminPropertiesViewProps) {
  const router = useRouter();
  const { locale } = useLanguage();
  const isEn = locale === "en";
  const typeLabels = PROPERTY_TYPE_LABELS[locale];

  useDocumentTitle(isEn ? "Listed Properties | Huurbaken Admin" : "Ingediende panden | Huurbaken Beheer");

  const [search, setSearch] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [propertyTypeFilter, setPropertyTypeFilter] = useState<string>("");
  const [rentedFilter, setRentedFilter] = useState<string>("");
  const [page, setPage] = useState(1);

  const [data, setData] = useState<AdminPropertiesResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [reloadNonce, setReloadNonce] = useState(0);

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(search.trim());
      setPage(1);
    }, 280);
    return () => clearTimeout(timer);
  }, [search]);

  const triggerReload = useCallback(() => {
    setLoading(true);
    setError(null);
    setReloadNonce((n) => n + 1);
  }, []);

  useEffect(() => {
    let cancelled = false;

    async function loadProperties() {
      const params = new URLSearchParams();
      params.set("page", String(page));
      params.set("limit", "10");
      if (debouncedSearch) params.set("search", debouncedSearch);
      if (propertyTypeFilter) params.set("propertyType", propertyTypeFilter);
      if (rentedFilter) params.set("currentlyRented", rentedFilter);

      try {
        let res = await fetch(`/api/admin/properties?${params.toString()}`, {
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
          res = await fetch(`/api/admin/properties?${params.toString()}`, {
            credentials: "same-origin",
          });
        }

        if (!res.ok) {
          const errBody = (await res.json().catch(() => ({}))) as { error?: string };
          throw new Error(errBody.error || "Failed to load properties.");
        }

        const json = (await res.json()) as AdminPropertiesResponse;
        if (!cancelled) {
          setData(json);
          setError(null);
        }
      } catch (err) {
        if (!cancelled) {
          setError(
            err instanceof Error
              ? err.message
              : isEn
                ? "Unable to load submitted properties."
                : "Kan ingediende panden niet laden."
          );
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }

    loadProperties();

    return () => {
      cancelled = true;
    };
  }, [debouncedSearch, isEn, page, propertyTypeFilter, rentedFilter, reloadNonce, router]);

  async function handleDelete(item: AdminPropertyItem) {
    const confirmed = window.confirm(
      isEn
        ? `Delete submission ${item.referenceCode} (${item.propertyAddress}) and its ${item.photos.length} uploaded photo(s)?`
        : `Aanvraag ${item.referenceCode} (${item.propertyAddress}) en ${item.photos.length} geüploade foto('s) definitief verwijderen?`
    );
    if (!confirmed) return;

    setDeletingId(item.id);
    try {
      const res = await fetch(`/api/admin/properties/${item.id}`, {
        method: "DELETE",
        credentials: "same-origin",
      });
      if (res.status === 401) {
        router.replace("/admin/login");
        return;
      }
      if (!res.ok) {
        throw new Error("Delete failed");
      }
      triggerReload();
    } catch {
      setError(
        isEn
          ? "Could not delete this property submission."
          : "Verwijderen van deze woningaanvraag is mislukt."
      );
    } finally {
      setDeletingId(null);
    }
  }

  function resetFilters() {
    setSearch("");
    setDebouncedSearch("");
    setPropertyTypeFilter("");
    setRentedFilter("");
    setPage(1);
  }

  const summary = data?.summary;
  const items = data?.items ?? [];
  const pagination = data?.pagination;

  return (
    <AdminShell
      username={username}
      expiresAt={expiresAt}
      title={isEn ? "Listed Properties" : "Ingediende panden"}
      subtitle={
        isEn
          ? "Live property owner submissions from PostgreSQL & MinIO S3"
          : "Live woningaanvragen vanuit PostgreSQL & MinIO S3"
      }
    >
      {/* Live Summary KPI Strip */}
      <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[
          {
            label: isEn ? "Total Submissions" : "Totaal aanvragen",
            value: summary ? String(summary.total) : "—",
          },
          {
            label: isEn ? "Currently Rented" : "Momenteel verhuurd",
            value: summary ? String(summary.rentedCount) : "—",
          },
          {
            label: isEn ? "Reported Units" : "Opgegeven eenheden",
            value: summary ? String(summary.totalUnits) : "—",
          },
          {
            label: isEn ? "Uploaded Photos (S3)" : "Geüploade foto's (S3)",
            value: summary ? String(summary.totalPhotos) : "—",
          },
        ].map((card) => (
          <div
            key={card.label}
            className="rounded-2xl border border-border bg-surface p-5 shadow-(--shadow-card)"
          >
            <p className="text-xs font-semibold tracking-wider text-ink-500 uppercase">
              {card.label}
            </p>
            <p className="mt-2 font-display text-3xl font-extrabold text-forest-900">
              {card.value}
            </p>
          </div>
        ))}
      </section>

      {/* Filter & Search Bar */}
      <section className="rounded-2xl border border-border bg-surface p-5 shadow-(--shadow-card)">
        <div className="grid gap-4 md:grid-cols-12">
          <div className="md:col-span-5">
            <label htmlFor="admin-prop-search" className="sr-only">
              {isEn ? "Search submissions" : "Zoek aanvragen"}
            </label>
            <input
              id="admin-prop-search"
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder={
                isEn
                  ? "Search by owner, email, phone, or address..."
                  : "Zoek op eigenaar, e-mail, telefoon of adres..."
              }
              className="w-full rounded-lg border border-border bg-canvas px-4 py-2.5 text-sm text-ink-900 placeholder:text-ink-500 focus:border-forest-900 focus:bg-surface focus:outline-none"
            />
          </div>

          <div className="md:col-span-3">
            <select
              aria-label={isEn ? "Filter by property type" : "Filter op woningtype"}
              value={propertyTypeFilter}
              onChange={(e) => {
                setPropertyTypeFilter(e.target.value);
                setPage(1);
              }}
              className="w-full rounded-lg border border-border bg-canvas px-3.5 py-2.5 text-sm text-ink-900 focus:border-forest-900 focus:bg-surface focus:outline-none"
            >
              <option value="">{isEn ? "All property types" : "Alle woningtypes"}</option>
              {PROPERTY_TYPE_VALUES.map((typeKey) => (
                <option key={typeKey} value={typeKey}>
                  {typeLabels[typeKey]}
                </option>
              ))}
            </select>
          </div>

          <div className="md:col-span-2">
            <select
              aria-label={isEn ? "Filter by rental status" : "Filter op verhuurstatus"}
              value={rentedFilter}
              onChange={(e) => {
                setRentedFilter(e.target.value);
                setPage(1);
              }}
              className="w-full rounded-lg border border-border bg-canvas px-3.5 py-2.5 text-sm text-ink-900 focus:border-forest-900 focus:bg-surface focus:outline-none"
            >
              <option value="">{isEn ? "All statuses" : "Alle statussen"}</option>
              <option value="true">{isEn ? "Rented" : "Verhuurd"}</option>
              <option value="false">{isEn ? "Vacant" : "Niet verhuurd"}</option>
            </select>
          </div>

          <div className="flex items-center gap-2 md:col-span-2">
            <button
              type="button"
              onClick={resetFilters}
              className="w-full cursor-pointer rounded-lg border border-border bg-canvas px-3.5 py-2.5 text-xs font-semibold text-forest-900 transition-colors hover:border-forest-900 hover:bg-forest-50"
            >
              {isEn ? "Reset" : "Reset"}
            </button>
            <button
              type="button"
              onClick={triggerReload}
              className="w-full cursor-pointer rounded-lg bg-forest-900 px-3.5 py-2.5 text-xs font-semibold text-canvas transition-colors hover:bg-forest-950"
            >
              {isEn ? "Refresh" : "Ververs"}
            </button>
          </div>
        </div>
      </section>

      {error && (
        <div
          role="alert"
          className="rounded-xl border border-error-border bg-error-bg px-4 py-3.5 text-sm font-medium text-error"
        >
          {error}
        </div>
      )}

      {/* Property Submissions List */}
      <section className="overflow-hidden rounded-2xl border border-border bg-surface shadow-(--shadow-card)">
        {loading ? (
          <div className="flex flex-col items-center justify-center gap-3 py-20">
            <div className="h-6 w-6 animate-spin rounded-full border-2 border-forest-900 border-t-gold-500" />
            <p className="text-sm text-ink-600">
              {isEn ? "Loading submitted properties..." : "Ingediende panden laden..."}
            </p>
          </div>
        ) : items.length === 0 ? (
          <div className="px-6 py-20 text-center">
            <p className="font-display text-lg font-bold text-ink-900">
              {isEn ? "No property submissions found" : "Geen woningaanvragen gevonden"}
            </p>
            <p className="mx-auto mt-2 max-w-md text-sm text-ink-600">
              {debouncedSearch || propertyTypeFilter || rentedFilter
                ? isEn
                  ? "No submissions match your active filters."
                  : "Geen enkele aanvraag voldoet aan uw huidige filters."
                : isEn
                  ? "Once property owners submit their details on /contact, they will appear here automatically."
                  : "Zodra eigenaren een pand aanmelden via /contact, verschijnen de aanvragen hier automatisch."}
            </p>
            {(debouncedSearch || propertyTypeFilter || rentedFilter) && (
              <button
                type="button"
                onClick={resetFilters}
                className="mt-5 cursor-pointer rounded-lg bg-forest-900 px-5 py-2.5 text-xs font-semibold text-canvas"
              >
                {isEn ? "Clear filters" : "Filters wissen"}
              </button>
            )}
          </div>
        ) : (
          <>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[920px] text-left text-sm">
                <thead>
                  <tr className="border-b border-border bg-canvas text-xs font-semibold tracking-wider text-ink-500 uppercase">
                    <th className="px-5 py-3.5">{isEn ? "Photo" : "Foto"}</th>
                    <th className="px-5 py-3.5">{isEn ? "Property" : "Pand"}</th>
                    <th className="px-5 py-3.5">{isEn ? "Owner & Contact" : "Eigenaar & Contact"}</th>
                    <th className="px-5 py-3.5">{isEn ? "Status & Units" : "Status & Eenheden"}</th>
                    <th className="px-5 py-3.5">{isEn ? "Received" : "Ontvangen"}</th>
                    <th className="px-5 py-3.5 text-right">{isEn ? "Actions" : "Acties"}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {items.map((item) => {
                    const coverPhoto = item.photos[0];
                    const formattedDate = new Date(item.createdAt).toLocaleString(
                      isEn ? "en-GB" : "nl-NL",
                      {
                        day: "2-digit",
                        month: "short",
                        year: "numeric",
                        hour: "2-digit",
                        minute: "2-digit",
                      }
                    );

                    return (
                      <tr key={item.id} className="transition-colors hover:bg-canvas/70">
                        <td className="px-5 py-4">
                          <Link
                            href={`/admin/properties/${item.id}`}
                            className="relative block h-14 w-20 overflow-hidden rounded-lg border border-border bg-sand-100"
                          >
                            {coverPhoto ? (
                              /* eslint-disable-next-line @next/next/no-img-element */
                              <img
                                src={coverPhoto.viewUrl}
                                alt={item.propertyAddress}
                                className="h-full w-full object-cover"
                              />
                            ) : (
                              <div className="flex h-full w-full items-center justify-center text-[10px] font-medium text-ink-500">
                                {isEn ? "No photo" : "Geen foto"}
                              </div>
                            )}
                            {item.photos.length > 0 && (
                              <span className="absolute bottom-1 right-1 rounded bg-forest-950/85 px-1.5 py-0.5 text-[10px] font-semibold text-canvas">
                                {item.photos.length}/10
                              </span>
                            )}
                          </Link>
                        </td>

                        <td className="px-5 py-4">
                          <Link
                            href={`/admin/properties/${item.id}`}
                            className="font-display font-bold text-forest-900 hover:text-gold-600"
                          >
                            {item.propertyAddress}
                          </Link>
                          <div className="mt-1 flex flex-wrap items-center gap-2 text-xs text-ink-500">
                            <span className="font-mono font-semibold text-forest-700">
                              {item.referenceCode}
                            </span>
                            <span>·</span>
                            <span>{typeLabels[item.propertyType]}</span>
                          </div>
                        </td>

                        <td className="px-5 py-4">
                          <p className="font-medium text-ink-900">
                            {item.fullName}
                            <span className="ml-2 rounded bg-sand-100 px-1.5 py-0.5 text-[10px] font-semibold text-forest-900 uppercase">
                              {item.locale}
                            </span>
                          </p>
                          <div className="mt-0.5 flex flex-col text-xs text-ink-600">
                            <a href={`mailto:${item.email}`} className="hover:text-forest-900">
                              {item.email}
                            </a>
                            <a href={`tel:${item.phone}`} className="hover:text-forest-900">
                              {item.phone}
                            </a>
                          </div>
                        </td>

                        <td className="px-5 py-4">
                          <span
                            className={`inline-flex rounded-full px-2.5 py-1 text-xs font-semibold ${
                              item.currentlyRented
                                ? "bg-success-bg text-success"
                                : "bg-sand-100 text-ink-600"
                            }`}
                          >
                            {item.currentlyRented
                              ? isEn
                                ? "Rented"
                                : "Verhuurd"
                              : isEn
                                ? "Not rented"
                                : "Niet verhuurd"}
                          </span>
                          <p className="mt-1.5 text-xs text-ink-500">
                            {item.numberOfUnits !== null
                              ? `${item.numberOfUnits} ${
                                  item.numberOfUnits === 1
                                    ? isEn
                                      ? "unit"
                                      : "eenheid"
                                    : isEn
                                      ? "units"
                                      : "eenheden"
                                }`
                              : isEn
                                ? "Units not specified"
                                : "Eenheden niet opgegeven"}
                          </p>
                        </td>

                        <td className="px-5 py-4 text-xs text-ink-500">{formattedDate}</td>

                        <td className="px-5 py-4 text-right">
                          <div className="inline-flex items-center gap-2">
                            <Link
                              href={`/admin/properties/${item.id}`}
                              className="rounded-lg bg-forest-900 px-3 py-1.5 text-xs font-semibold text-canvas transition-colors hover:bg-forest-950"
                            >
                              {isEn ? "View" : "Bekijk"}
                            </Link>
                            <button
                              type="button"
                              disabled={deletingId === item.id}
                              onClick={() => handleDelete(item)}
                              className="cursor-pointer rounded-lg border border-error-border bg-error-bg px-3 py-1.5 text-xs font-semibold text-error transition-colors hover:bg-error hover:text-canvas disabled:opacity-50"
                            >
                              {deletingId === item.id
                                ? "..."
                                : isEn
                                  ? "Delete"
                                  : "Verwijder"}
                            </button>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            {/* Pagination */}
            {pagination && pagination.totalPages > 1 && (
              <div className="flex items-center justify-between border-t border-border bg-canvas px-6 py-4 text-xs text-ink-600">
                <span>
                  {isEn
                    ? `Page ${pagination.page} of ${pagination.totalPages} (${pagination.total} total)`
                    : `Pagina ${pagination.page} van ${pagination.totalPages} (${pagination.total} totaal)`}
                </span>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    disabled={pagination.page <= 1}
                    onClick={() => setPage((p) => Math.max(1, p - 1))}
                    className="cursor-pointer rounded-lg border border-border bg-surface px-3 py-1.5 font-semibold text-forest-900 disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    {isEn ? "Previous" : "Vorige"}
                  </button>
                  <button
                    type="button"
                    disabled={pagination.page >= pagination.totalPages}
                    onClick={() => setPage((p) => Math.min(pagination.totalPages, p + 1))}
                    className="cursor-pointer rounded-lg border border-border bg-surface px-3 py-1.5 font-semibold text-forest-900 disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    {isEn ? "Next" : "Volgende"}
                  </button>
                </div>
              </div>
            )}
          </>
        )}
      </section>
    </AdminShell>
  );
}
