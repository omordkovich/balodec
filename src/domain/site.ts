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

export interface SiteContentSource {
  getSiteProfile(): SiteProfile;
  getAboutContent(): AboutContent;
}
