import { defaultLocale, type Locale } from "./config";

/**
 * URL publik: bahasa default (id) tanpa prefiks, bahasa lain berprefiks.
 *   localizePath("id", "/")                  -> "/"
 *   localizePath("en", "/")                  -> "/en"
 *   localizePath("en", "/projects/nesaba")   -> "/en/projects/nesaba"
 */
export function localizePath(locale: Locale, path: string): string {
  const clean = path.startsWith("/") ? path : `/${path}`;
  if (locale === defaultLocale) return clean;
  return clean === "/" ? `/${locale}` : `/${locale}${clean}`;
}
