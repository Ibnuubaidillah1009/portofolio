import { defaultLocale, isLocale, type Locale } from "./config";
import type { Dictionary } from "./types";
import id from "./dictionaries/id";
import en from "./dictionaries/en";

const dictionaries: Record<Locale, Dictionary> = { id, en };

/** Ambil kamus untuk locale tertentu; locale tak dikenal jatuh ke bahasa default. */
export function getDictionary(locale: string): Dictionary {
  return dictionaries[isLocale(locale) ? locale : defaultLocale];
}

/** Normalisasi segmen URL menjadi Locale yang valid (selain itu -> default). */
export function toLocale(value: string | undefined | null): Locale {
  return value && isLocale(value) ? value : defaultLocale;
}
