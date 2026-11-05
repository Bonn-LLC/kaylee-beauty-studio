"use client";

import {
  createContext,
  Suspense,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { usePathname, useSearchParams } from "next/navigation";
import type { Locale } from "../lib/services";
import {
  DEFAULT_LOCALE,
  LOCALE_PARAM,
  LOCALE_STORAGE_KEY,
  isLocalizedPathname,
  resolveLocale,
  withLocale,
} from "../lib/locale";
import { useInitialLoadTask } from "./SitePreloader";

type LocaleContextValue = {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  localeHref: (href: string) => string;
};

const LocaleContext = createContext<LocaleContextValue | null>(null);

function LocaleUrlSync({ onLocationChange }: { onLocationChange: () => void }) {
  const pathname = usePathname();
  const search = useSearchParams().toString();

  useEffect(() => {
    onLocationChange();
  }, [pathname, search, onLocationChange]);

  return null;
}

export default function LocaleProvider({ children }: { children: ReactNode }) {
  const [locale, updateLocale] = useState<Locale>(DEFAULT_LOCALE);
  const [initialized, setInitialized] = useState(false);
  const currentLocale = useRef<Locale>(DEFAULT_LOCALE);
  useInitialLoadTask(!initialized);

  const setLocale = useCallback((nextLocale: Locale) => {
    const { pathname, search, hash } = window.location;
    if (!isLocalizedPathname(pathname)) return;

    currentLocale.current = nextLocale;
    updateLocale(nextLocale);
    document.documentElement.lang = nextLocale;
    try {
      window.localStorage.setItem(LOCALE_STORAGE_KEY, nextLocale);
    } catch {
      // The URL and in-memory preference still work when storage is blocked.
    }

    const currentHref = `${pathname}${search}${hash}`;
    const nextHref = withLocale(currentHref, nextLocale);
    if (nextHref !== currentHref) {
      const historyState = { ...window.history.state };
      // Let Next synchronize the URL and restore its own router markers.
      delete historyState.__NA;
      delete historyState._N;
      window.history.replaceState(historyState, "", nextHref);
    }
    setInitialized(true);
  }, []);

  const syncLocale = useCallback(() => {
    const { pathname, search } = window.location;
    if (!isLocalizedPathname(pathname)) {
      document.documentElement.lang = DEFAULT_LOCALE;
      setInitialized(true);
      return;
    }

    let savedLocale: string | null;
    try {
      savedLocale = window.localStorage.getItem(LOCALE_STORAGE_KEY);
    } catch {
      savedLocale = currentLocale.current;
    }
    setLocale(resolveLocale(new URLSearchParams(search).get(LOCALE_PARAM), savedLocale));
  }, [setLocale]);

  const value = useMemo(
    () => ({ locale, setLocale, localeHref: (href: string) => withLocale(href, locale) }),
    [locale, setLocale],
  );

  return (
    <LocaleContext.Provider value={value}>
      <Suspense fallback={null}>
        <LocaleUrlSync onLocationChange={syncLocale} />
      </Suspense>
      {children}
    </LocaleContext.Provider>
  );
}

export function useLocale() {
  const context = useContext(LocaleContext);
  if (!context) throw new Error("useLocale must be used within LocaleProvider");
  return context;
}
