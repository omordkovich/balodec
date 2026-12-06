export const LOCALES = ["de", "en"] as const;

export type Locale = (typeof LOCALES)[number];

export const DEFAULT_LOCALE: Locale = "de";

export function isLocale(value: string): value is Locale {
  return (LOCALES as readonly string[]).includes(value);
}

/** Ein Wert pro Sprache. */
export type Localized<T> = Record<Locale, T>;

export function otherLocale(locale: Locale): Locale {
  return locale === "de" ? "en" : "de";
}

/** BCP-47-Tag, z. B. für hreflang und inLanguage. */
export const LANGUAGE_TAGS: Localized<string> = { de: "de-DE", en: "en-US" };

/** OpenGraph-Locale. */
export const OG_LOCALES: Localized<string> = { de: "de_DE", en: "en_US" };
