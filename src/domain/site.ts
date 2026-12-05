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
  footerLinks: NavLink[];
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
  url: string;
  linkLabel: string;
};

export interface SiteContentSource {
  getSiteProfile(): SiteProfile;
  getAboutContent(): AboutContent;
  getProjects(): Project[];
}
