import type { Locale } from "./i18n";

export type SiteProfile = {
  name: string;
  slogan: string;
  description: string;
  /** Absolute Basis-URL der Domain dieser Sprache, z. B. https://balodec.com. */
  url: string;
  /** Themen, für die BALODEC gefunden werden soll (Meta-Keywords, JSON-LD knowsAbout). */
  keywords: string[];
};

export type AboutSection = {
  heading: string;
  paragraphs: string[];
};

export type AboutContent = {
  intro: string;
  sections: AboutSection[];
};

/** Weiterer Link eines Projekts, z. B. ein Social-Media-Profil. */
export type ProjectLink = {
  label: string;
  url: string;
};

export type Project = {
  /** Stabile ID, z. B. als Anker (#gastzilla) und für JSON-LD. */
  id: string;
  name: string;
  /** Pfad zum Logo unter public/. */
  logoSrc: string;
  /** Alternativtext des Logos. */
  logoAlt: string;
  /** Seitenverhältnis des Logos (Breite / Höhe). */
  logoAspectRatio: number;
  tagline: string;
  description: string;
  /** Kategorie für strukturierte Daten. */
  category: string;
  url: string;
  linkLabel: string;
  /** Profile in sozialen Netzwerken – erscheinen unter dem Hauptlink und als sameAs im JSON-LD. */
  socialLinks: ProjectLink[];
};

/** Interne Seitenschlüssel – zugleich die Ordnernamen unter src/app/[locale]. */
export type PageKey = "home" | "projekte" | "about" | "impressum" | "datenschutz";

/** SEO- und Navigationsangaben einer Seite in einer Sprache. */
export type SitePage = {
  key: PageKey;
  /** Öffentlicher Pfad auf der Domain dieser Sprache, z. B. /imprint. */
  path: string;
  /** Seitentitel ohne Markenzusatz (der kommt per Template). */
  title: string;
  /** Beschriftung im Footer; null = nicht im Footer. */
  navLabel: string | null;
  description: string;
  sitemapPriority: number;
  changeFrequency: "weekly" | "monthly" | "yearly";
};

export interface SiteContentSource {
  getSiteProfile(locale: Locale): SiteProfile;
  getAboutContent(locale: Locale): AboutContent;
  getProjects(locale: Locale): Project[];
  getPages(locale: Locale): SitePage[];
}
