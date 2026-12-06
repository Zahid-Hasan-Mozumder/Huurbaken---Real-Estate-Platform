"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { HuurbakenLogo } from "@/components/brand/HuurbakenLogo";
import { LanguageSwitcher } from "@/components/layout/LanguageSwitcher";
import { useDocumentTitle, useLanguage } from "@/lib/i18n/LanguageProvider";
import { SITE_ROUTES } from "@/lib/site";

export function AdminLoginForm() {
  const router = useRouter();
  const { locale } = useLanguage();
  const isEn = locale === "en";

  useDocumentTitle(isEn ? "Admin Sign In | Huurbaken" : "Beheerder inloggen | Huurbaken");

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);

    const trimmedUsername = username.trim();
    if (!trimmedUsername || !password) {
      setError(
        isEn
          ? "Please enter both your username and password."
          : "Vul zowel uw gebruikersnaam als wachtwoord in."
      );
      return;
    }

    setIsSubmitting(true);

    try {
      const response = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "same-origin",
        body: JSON.stringify({
          username: trimmedUsername,
          password,
        }),
      });

      const data = (await response.json().catch(() => ({}))) as {
        error?: string;
        retryAfterSeconds?: number;
      };

      if (!response.ok) {
        if (response.status === 429) {
          const mins = Math.max(1, Math.ceil((data.retryAfterSeconds ?? 60) / 60));
          setError(
            isEn
              ? `Too many failed attempts. Please try again in ~${mins} minute(s).`
              : `Te veel mislukte pogingen. Probeer het over circa ${mins} minuut/minuten opnieuw.`
          );
        } else if (response.status === 401) {
          setError(
            isEn
              ? "Invalid username or password."
              : "Ongeldige gebruikersnaam of onjuist wachtwoord."
          );
        } else {
          setError(
            data.error ||
              (isEn
                ? "Unable to sign in right now. Please try again."
                : "Inloggen is momenteel niet mogelijk. Probeer het opnieuw.")
          );
        }
        return;
      }

      router.replace("/admin");
      router.refresh();
    } catch {
      setError(
        isEn
          ? "Network error while signing in. Please try again."
          : "Netwerkfout tijdens het inloggen. Probeer het opnieuw."
      );
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <div className="grid min-h-screen bg-canvas lg:grid-cols-12">
      {/* Left Brand Panel */}
      <aside className="hidden flex-col justify-between bg-forest-900 p-12 text-canvas lg:col-span-5 lg:flex">
        <div>
          <Link href={SITE_ROUTES.home} className="inline-block rounded-md">
            <HuurbakenLogo variant="light" size="md" />
          </Link>
          <p className="mt-12 text-xs font-semibold tracking-[0.18em] text-gold-400 uppercase">
            {isEn ? "Admin Portal" : "Beheerportaal"}
          </p>
          <h1 className="mt-3 font-display text-3xl font-bold leading-tight text-canvas">
            {isEn
              ? "Property acquisition analytics and lead oversight."
              : "Inzicht in woningaanvragen en directe vastgoedaankoop."}
          </h1>
          <p className="mt-4 max-w-md text-sm leading-relaxed text-canvas/75">
            {isEn
              ? "Authorized Huurbaken personnel only. Sessions are protected with HttpOnly JWT cookies (15-minute access token and 7-day rotating refresh token)."
              : "Uitsluitend voor geautoriseerde medewerkers van Huurbaken. Sessies zijn beveiligd met HttpOnly JWT-cookies (15 min toegangstoken en 7 dagen vernieuwingstoken)."}
          </p>
        </div>

        <div className="flex flex-col gap-3 border-t border-canvas/15 pt-6 text-xs text-canvas/65">
          <div className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-gold-400" aria-hidden="true" />
            <span>HttpOnly · SameSite=Lax · HS256 JWT</span>
          </div>
          <p>&copy; 2026 Huurbaken B.V. · Amsterdam</p>
        </div>
      </aside>

      {/* Right Login Card */}
      <main className="flex flex-col justify-between px-6 py-8 sm:px-10 lg:col-span-7">
        <div className="flex items-center justify-between">
          <Link href={SITE_ROUTES.home} className="lg:hidden">
            <HuurbakenLogo size="sm" />
          </Link>
          <Link
            href={SITE_ROUTES.home}
            className="hidden text-xs font-semibold text-ink-600 transition-colors hover:text-forest-900 lg:inline-flex lg:items-center lg:gap-1.5"
          >
            <svg
              className="h-3.5 w-3.5"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="m12 19-7-7 7-7" />
              <path d="M19 12H5" />
            </svg>
            <span>{isEn ? "Back to website" : "Terug naar website"}</span>
          </Link>
          <LanguageSwitcher />
        </div>

        <div className="mx-auto my-12 w-full max-w-md">
          <div className="rounded-2xl border border-border bg-surface p-8 shadow-(--shadow-elevated) sm:p-10">
            <div className="mb-7">
              <span className="inline-block rounded-full bg-forest-50 px-3 py-1 text-xs font-semibold text-forest-700">
                {isEn ? "Restricted Access" : "Beveiligde toegang"}
              </span>
              <h2 className="mt-3 font-display text-2xl font-bold text-ink-900">
                {isEn ? "Sign in to Admin" : "Inloggen beheerder"}
              </h2>
              <p className="mt-1.5 text-sm text-ink-600">
                {isEn
                  ? "Enter your Huurbaken administrator credentials to continue."
                  : "Vul uw Huurbaken beheerdersgegevens in om door te gaan."}
              </p>
            </div>

            {error && (
              <div
                role="alert"
                className="mb-6 rounded-xl border border-error-border bg-error-bg px-4 py-3 text-sm font-medium text-error"
              >
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-5">
              <div>
                <label
                  htmlFor="admin-username"
                  className="mb-1.5 block text-sm font-medium text-ink-900"
                >
                  {isEn ? "Username" : "Gebruikersnaam"}
                </label>
                <input
                  id="admin-username"
                  name="username"
                  type="text"
                  autoComplete="username"
                  required
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  disabled={isSubmitting}
                  placeholder="admin"
                  className="w-full rounded-lg border border-border bg-canvas px-4 py-3 text-sm text-ink-900 placeholder:text-ink-500 transition-colors focus:border-forest-900 focus:bg-surface focus:outline-none disabled:opacity-60"
                />
              </div>

              <div>
                <label
                  htmlFor="admin-password"
                  className="mb-1.5 block text-sm font-medium text-ink-900"
                >
                  {isEn ? "Password" : "Wachtwoord"}
                </label>
                <div className="relative">
                  <input
                    id="admin-password"
                    name="password"
                    type={showPassword ? "text" : "password"}
                    autoComplete="current-password"
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    disabled={isSubmitting}
                    placeholder="••••••••••••"
                    className="w-full rounded-lg border border-border bg-canvas py-3 pl-4 pr-16 text-sm text-ink-900 placeholder:text-ink-500 transition-colors focus:border-forest-900 focus:bg-surface focus:outline-none disabled:opacity-60"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((prev) => !prev)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 cursor-pointer rounded px-2 py-1 text-xs font-semibold text-ink-600 transition-colors hover:text-forest-900"
                  >
                    {showPassword
                      ? isEn
                        ? "Hide"
                        : "Verberg"
                      : isEn
                        ? "Show"
                        : "Toon"}
                  </button>
                </div>
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="mt-2 inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-lg bg-forest-900 px-5 py-3.5 text-sm font-semibold text-canvas shadow-xs transition-colors hover:bg-forest-950 disabled:cursor-not-allowed disabled:opacity-65"
              >
                {isSubmitting && (
                  <span className="h-4 w-4 animate-spin rounded-full border-2 border-canvas/40 border-t-canvas" />
                )}
                <span>
                  {isSubmitting
                    ? isEn
                      ? "Signing in..."
                      : "Bezig met inloggen..."
                    : isEn
                      ? "Sign In"
                      : "Inloggen"}
                </span>
              </button>
            </form>
          </div>
        </div>

        <div className="text-center text-xs text-ink-500 lg:text-left">
          <Link href={SITE_ROUTES.home} className="hover:text-forest-900 lg:hidden">
            &larr; {isEn ? "Back to Huurbaken website" : "Terug naar Huurbaken website"}
          </Link>
        </div>
      </main>
    </div>
  );
}
