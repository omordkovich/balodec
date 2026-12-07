import type { Localized } from "@/domain/i18n";

// Feste Oberflächentexte (keine Inhalte) je Sprache.
export type UiMessages = {
  footerNavLabel: string;
  homeLinkLabel: string;
  /** Alternativtext des Schriftzugs im Seitenkopf. */
  wordmarkAlt: string;
  languageNavLabel: string;
  languageNames: Localized<string>;
  notFoundTitle: string;
  notFoundText: string;
  backHome: string;
  /** Text der Ladeanzeige, ohne Punkte. */
  loading: string;
};

export const UI_MESSAGES: Localized<UiMessages> = {
  de: {
    footerNavLabel: "Rechtliches und Informationen",
    homeLinkLabel: "BALODEC - zur Startseite",
    wordmarkAlt: "BALODEC-Logo: Schriftzug, das O als Taube",
    languageNavLabel: "Sprache",
    languageNames: { de: "Deutsch", en: "English" },
    notFoundTitle: "Seite nicht gefunden",
    notFoundText: "Die gesuchte Seite gibt es leider nicht.",
    backHome: "Zur Startseite",
    loading: "Lädt",
  },
  en: {
    footerNavLabel: "Legal and information",
    homeLinkLabel: "BALODEC - home",
    wordmarkAlt: "BALODEC logo: wordmark with a dove forming the O",
    languageNavLabel: "Language",
    languageNames: { de: "Deutsch", en: "English" },
    notFoundTitle: "Page not found",
    notFoundText: "Sorry, the page you are looking for does not exist.",
    backHome: "Back to home",
    loading: "Loading",
  },
};
