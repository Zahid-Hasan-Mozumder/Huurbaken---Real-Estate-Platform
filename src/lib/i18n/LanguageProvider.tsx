"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import { DEFAULT_LOCALE, isLocale, type Locale } from "@/lib/i18n/types";

const STORAGE_KEY = "huurbaken_lang";
const COOKIE_NAME = "huurbaken_lang";

type Listener = () => void;

const listeners = new Set<Listener>();
let currentLocale: Locale = DEFAULT_LOCALE;
let initializedFromClient = false;

function readPersistedLocale(): Locale {
  if (typeof window === "undefined") {
    return DEFAULT_LOCALE;
  }

  try {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    if (isLocale(stored)) {
      return stored;
    }
  } catch {
    // Ignore storage access errors (e.g., restricted private browsing)
  }

  try {
    const cookieMatch = document.cookie
      .split(";")
      .map((part) => part.trim())
      .find((part) => part.startsWith(`${COOKIE_NAME}=`));
    if (cookieMatch) {
      const value = decodeURIComponent(cookieMatch.split("=")[1] ?? "");
      if (isLocale(value)) {
        return value;
      }
    }
  } catch {
    // Ignore cookie access errors
  }

  return DEFAULT_LOCALE;
}

function persistLocale(nextLocale: Locale) {
  if (typeof window === "undefined") return;

  try {
    window.localStorage.setItem(STORAGE_KEY, nextLocale);
  } catch {
    // Ignore storage access errors
  }

  try {
    document.cookie = `${COOKIE_NAME}=${encodeURIComponent(nextLocale)}; path=/; max-age=31536000; SameSite=Lax`;
  } catch {
    // Ignore cookie access errors
  }
}

function getClientSnapshot(): Locale {
  if (!initializedFromClient && typeof window !== "undefined") {
    initializedFromClient = true;
    currentLocale = readPersistedLocale();
  }
  return currentLocale;
}

function getServerSnapshot(): Locale {
  return DEFAULT_LOCALE;
}

function subscribe(listener: Listener): () => void {
  listeners.add(listener);

  const onStorage = (event: StorageEvent) => {
    if (event.key === STORAGE_KEY && isLocale(event.newValue)) {
      currentLocale = event.newValue;
      listeners.forEach((cb) => cb());
    }
  };

  if (typeof window !== "undefined") {
    window.addEventListener("storage", onStorage);
  }

  return () => {
    listeners.delete(listener);
    if (typeof window !== "undefined") {
      window.removeEventListener("storage", onStorage);
    }
  };
}

function updateLocaleStore(nextLocale: Locale) {
  if (nextLocale === currentLocale && initializedFromClient) return;
  initializedFromClient = true;
  currentLocale = nextLocale;
  persistLocale(nextLocale);
  listeners.forEach((cb) => cb());
}

interface LanguageContextValue {
  locale: Locale;
  setLocale: (next: Locale) => void;
  toggleLocale: () => void;
}

const LanguageContext = createContext<LanguageContextValue | null>(null);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const locale = useSyncExternalStore(subscribe, getClientSnapshot, getServerSnapshot);

  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

  const setLocale = useCallback((next: Locale) => {
    updateLocaleStore(next);
  }, []);

  const toggleLocale = useCallback(() => {
    updateLocaleStore(currentLocale === "nl" ? "en" : "nl");
  }, []);

  return (
    <LanguageContext.Provider value={{ locale, setLocale, toggleLocale }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage(): LanguageContextValue {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return ctx;
}

export function useDocumentTitle(title: string) {
  useEffect(() => {
    if (typeof document !== "undefined" && title) {
      document.title = title;
    }
  }, [title]);
}
