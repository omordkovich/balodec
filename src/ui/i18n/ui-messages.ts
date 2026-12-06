import type { Localized } from "@/domain/i18n";

// Feste Oberflächentexte (keine Inhalte) je Sprache.
export type UiMessages = {
  footerNavLabel: string;
  homeLinkLabel: string;
  languageNavLabel: string;
  languageNames: Localized<string>;
  notFoundTitle: string;
  notFoundText: string;
  backHome: string;
};

export const UI_MESSAGES: Localized<UiMessages> = {
  de: {
    footerNavLabel: "Rechtliches und Informationen",
    homeLinkLabel: "BALODEC – zur Startseite",
    languageNavLabel: "Sprache",
    languageNames: { de: "Deutsch", en: "English" },
    notFoundTitle: "Seite nicht gefunden",
    notFoundText: "Die gesuchte Seite gibt es leider nicht.",
    backHome: "Zur Startseite",
  },
  en: {
    footerNavLabel: "Legal and information",
    homeLinkLabel: "BALODEC – home",
    languageNavLabel: "Language",
    languageNames: { de: "Deutsch", en: "English" },
    notFoundTitle: "Page not found",
    notFoundText: "Sorry, the page you are looking for does not exist.",
    backHome: "Back to home",
  },
};
