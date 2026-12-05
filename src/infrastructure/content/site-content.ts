import type {
  AboutContent,
  Project,
  SiteContentSource,
  SitePage,
  SiteProfile,
} from "@/domain/site";

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000");

const SITE_PROFILE: SiteProfile = {
  name: "BALODEC",
  slogan: "Ideen, die Flügel bekommen.",
  description:
    "BALODEC aus Köln entwickelt Webanwendungen und digitale Produkte – zum Beispiel GASTZILLA, die Online-Einladung mit Zusagen und Gästeliste.",
  url: SITE_URL,
  locale: "de_DE",
  keywords: [
    "Webanwendungen",
    "Webentwicklung",
    "digitale Produkte",
    "Online-Einladungen",
    "Event-Planung",
    "Köln",
  ],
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
    category: "Online-Einladungen, Zusagen und Gästeliste",
    description:
      "Mit GASTZILLA erstellst du Online-Einladungen für Geburtstag, Hochzeit oder Grillabend, teilst sie per Link und behältst Zusagen und Gästeliste an einem Ort im Blick.",
    url: "https://gastzilla.de",
    linkLabel: "Zu gastzilla.de",
  },
];

const PAGES: SitePage[] = [
  {
    key: "home",
    path: "/",
    title: "BALODEC – Webanwendungen und digitale Produkte aus Köln",
    description: SITE_PROFILE.description,
    sitemapPriority: 1,
    changeFrequency: "monthly",
  },
  {
    key: "projekte",
    path: "/projekte",
    title: "Projekte",
    description:
      "Projekte von BALODEC: GASTZILLA – Online-Einladungen erstellen, per Link teilen und Zusagen und Gästeliste an einem Ort verwalten.",
    sitemapPriority: 0.9,
    changeFrequency: "monthly",
  },
  {
    key: "about",
    path: "/about",
    title: "Über uns",
    description:
      "BALODEC ist ein Einzelunternehmen aus Köln, das Webanwendungen konzipiert, gestaltet und entwickelt – mit Fokus auf Datenschutz und einfache Bedienung.",
    sitemapPriority: 0.8,
    changeFrequency: "yearly",
  },
  {
    key: "impressum",
    path: "/impressum",
    title: "Impressum",
    description: "Impressum und Anbieterkennzeichnung von BALODEC nach § 5 DDG.",
    sitemapPriority: 0.3,
    changeFrequency: "yearly",
  },
  {
    key: "datenschutz",
    path: "/datenschutz",
    title: "Datenschutz",
    description: "Datenschutzerklärung von BALODEC: welche Daten beim Besuch dieser Website verarbeitet werden.",
    sitemapPriority: 0.3,
    changeFrequency: "yearly",
  },
];

export const staticSiteContentSource: SiteContentSource = {
  getSiteProfile: () => SITE_PROFILE,
  getAboutContent: () => ABOUT_CONTENT,
  getProjects: () => PROJECTS,
  getPages: () => PAGES,
};
