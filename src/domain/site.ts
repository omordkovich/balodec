export type NavLink = {
  href: string;
  label: string;
};

export type SiteProfile = {
  name: string;
  slogan: string;
  description: string;
  /** Absolute Basis-URL, z. B. für OpenGraph. */
  url: string;
  locale: string;
  /** Themen, für die Balodec gefunden werden soll (Meta-Keywords, JSON-LD knowsAbout). */
  keywords: string[];
  footerLinks: NavLink[];
};

export type PageKey = "home" | "projekte" | "about" | "impressum" | "datenschutz";

/** SEO-Angaben einer Seite – Quelle für Metadaten, Sitemap und llms.txt. */
export type SitePage = {
  key: PageKey;
  path: string;
  /** Seitentitel ohne Markenzusatz (der kommt per Template). */
  title: string;
  description: string;
  sitemapPriority: number;
  changeFrequency: "weekly" | "monthly" | "yearly";
};

export type AboutSection = {
  heading: string;
  paragraphs: string[];
};

export type AboutContent = {
  title: string;
  intro: string;
  sections: AboutSection[];
};

export type Project = {
  name: string;
  /** Pfad zum Logo unter public/. */
  logoSrc: string;
  /** Seitenverhältnis des Logos (Breite / Höhe). */
  logoAspectRatio: number;
  tagline: string;
  description: string;
  /** Kategorie für strukturierte Daten, z. B. "Online-Einladungen & Gästeliste". */
  category: string;
  url: string;
  linkLabel: string;
};

export interface SiteContentSource {
  getSiteProfile(): SiteProfile;
  getAboutContent(): AboutContent;
  getProjects(): Project[];
  getPages(): SitePage[];
}
