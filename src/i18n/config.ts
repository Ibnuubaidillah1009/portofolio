export const locales = ["id", "en"] as const;

export type Locale = (typeof locales)[number];

/** Bahasa default portofolio: Bahasa Indonesia (tanpa prefiks di URL). */
export const defaultLocale: Locale = "id";

export function isLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value);
}
