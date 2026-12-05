import type { AboutContent, Project, SiteContentSource, SiteProfile } from "@/domain/site";

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000");

const SITE_PROFILE: SiteProfile = {
  name: "BALODEC",
  slogan: "Ideen, die Flügel bekommen.",
  description:
    "Balodec entwickelt digitale Produkte aus Köln – durchdacht, leicht und mit Liebe zum Detail.",
  url: SITE_URL,
  locale: "de_DE",
  footerLinks: [
    { href: "/projekte", label: "Projekte" },
    { href: "/about", label: "Über uns" },
    { href: "/impressum", label: "Impressum" },
    { href: "/datenschutz", label: "Datenschutz" },
  ],
};

const ABOUT_CONTENT: AboutContent = {
  title: "Über uns",
  intro:
    "Balodec ist ein kleines Einzelunternehmen aus Köln. Wir bauen digitale Produkte, die Menschen zusammenbringen und den Alltag ein Stück leichter machen.",
  sections: [
    {
      heading: "Wofür wir stehen",
      paragraphs: [
        "Die Taube im O steht für das, was uns wichtig ist: Verbindung, Vertrauen und Ideen, die frei fliegen dürfen. Wir mögen klare Lösungen ohne unnötigen Ballast.",
      ],
    },
    {
      heading: "Was wir machen",
      paragraphs: [
        "Wir konzipieren, gestalten und entwickeln Webanwendungen – von der ersten Idee bis zum laufenden Betrieb. Dabei achten wir auf Datenschutz, Barrierefreiheit und eine Bedienung, die sich selbst erklärt.",
      ],
    },
    {
      heading: "Kontakt",
      paragraphs: [
        "Du hast eine Frage oder eine Idee? Schreib uns – die Kontaktdaten findest du im Impressum.",
      ],
    },
  ],
};

const PROJECTS: Project[] = [
  {
    name: "GASTZILLA",
    logoSrc: "/projects/gastzilla-logo.svg",
    logoAspectRatio: 1088 / 363,
    tagline: "Schluss mit Zusagen-Chaos im Gruppenchat.",
    description:
      "Mit GASTZILLA erstellst du Online-Einladungen für Geburtstag, Hochzeit oder Grillabend, teilst sie per Link und behältst Zusagen und Gästeliste an einem Ort im Blick.",
    url: "https://gastzilla.de",
    linkLabel: "Zu gastzilla.de",
  },
];

export const staticSiteContentSource: SiteContentSource = {
  getSiteProfile: () => SITE_PROFILE,
  getAboutContent: () => ABOUT_CONTENT,
  getProjects: () => PROJECTS,
};
