import type { Locale } from "./services";

export const DEFAULT_LOCALE: Locale = "vi";
export const LOCALE_PARAM = "lang";
export const LOCALE_STORAGE_KEY = "kaylee.locale";

export function isLocale(value: unknown): value is Locale {
  return value === "vi" || value === "en";
}

export function resolveLocale(
  urlLocale: string | null,
  savedLocale: string | null,
): Locale {
  if (isLocale(urlLocale)) return urlLocale;
  if (isLocale(savedLocale)) return savedLocale;
  return DEFAULT_LOCALE;
}

export function isLocalizedPathname(pathname: string): boolean {
  const path = pathname.replace(/\/$/, "") || "/";
  return (
    path === "/" ||
    path === "/dat-lich" ||
    path === "/dich-vu" ||
    /^\/dich-vu\/[^/]+$/.test(path)
  );
}

export function withLocale(href: string, locale: Locale): string {
  if (!href.startsWith("/") || href.startsWith("//") || href.includes("\\")) {
    return href;
  }

  const hashIndex = href.indexOf("#");
  const hash = hashIndex === -1 ? "" : href.slice(hashIndex);
  const destination = hashIndex === -1 ? href : href.slice(0, hashIndex);
  const queryIndex = destination.indexOf("?");
  const pathname = queryIndex === -1 ? destination : destination.slice(0, queryIndex);
  if (!isLocalizedPathname(pathname)) return href;

  const params = new URLSearchParams(queryIndex === -1 ? "" : destination.slice(queryIndex + 1));
  params.set(LOCALE_PARAM, locale);
  return `${pathname}?${params.toString()}${hash}`;
}
