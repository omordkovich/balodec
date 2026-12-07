import type { Localized } from "@/domain/i18n";
import type {
  AboutContent,
  Project,
  SiteContentSource,
  SitePage,
  SiteProfile,
} from "@/domain/site";

// Eine Domain pro Sprache: balodec.de = Deutsch, balodec.com = Englisch.
// Für Tests oder eine Übergangszeit per Umgebungsvariable überschreibbar.
const SITE_URLS: Localized<string> = {
  de: process.env.NEXT_PUBLIC_SITE_URL_DE ?? "https://balodec.de",
  en: process.env.NEXT_PUBLIC_SITE_URL_EN ?? "https://balodec.com",
};

const SITE_PROFILES: Localized<SiteProfile> = {
  de: {
    name: "BALODEC",
    slogan: "Ideen, die Flügel bekommen.",
    description:
      "BALODEC aus Köln entwickelt Webanwendungen und digitale Produkte – zum Beispiel GASTZILLA, die Online-Einladung mit Zusagen und Gästeliste.",
    url: SITE_URLS.de,
    keywords: [
      "Webanwendungen",
      "Webentwicklung",
      "digitale Produkte",
      "Online-Einladungen",
      "Event-Planung",
      "Köln",
    ],
  },
  en: {
    name: "BALODEC",
    slogan: "Ideas that take flight.",
    description:
      "BALODEC is a Cologne-based studio building web applications and digital products – such as GASTZILLA, online invitations with RSVPs and a guest list.",
    url: SITE_URLS.en,
    keywords: [
      "web applications",
      "web development",
      "digital products",
      "online invitations",
      "event planning",
      "Cologne",
      "Germany",
    ],
  },
};

const ABOUT_CONTENT: Localized<AboutContent> = {
  de: {
    intro:
      "Balodec ist ein kleines Einzelunternehmen aus Köln. Wir bauen digitale Produkte, die Menschen zusammenbringen und den Alltag ein Stück leichter machen.",
    sections: [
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
  },
  en: {
    intro:
      "Balodec is a small, owner-run business based in Cologne, Germany. We build digital products that bring people together and make everyday life a little easier.",
    sections: [
      {
        heading: "What we do",
        paragraphs: [
          "We design and develop web applications – from the first idea to running them in production. We care about privacy, accessibility and interfaces that explain themselves.",
        ],
      },
      {
        heading: "Contact",
        paragraphs: [
          "Have a question or an idea? Get in touch – you will find our contact details in the legal notice.",
        ],
      },
    ],
  },
};

const GASTZILLA_BASE = {
  id: "gastzilla",
  name: "GASTZILLA",
  logoSrc: "/projects/gastzilla-logo.svg",
  logoAspectRatio: 1088 / 363,
};

const GASTZILLA_INSTAGRAM = "https://www.instagram.com/gastzilla/";

const PROJECTS: Localized<Project[]> = {
  de: [
    {
      ...GASTZILLA_BASE,
      logoAlt: "GASTZILLA-Logo – Online-Einladungen mit Zusagen und Gästeliste",
      tagline: "Schluss mit Zusagen-Chaos im Gruppenchat.",
      category: "Online-Einladungen, Zusagen und Gästeliste",
      description:
        "Mit GASTZILLA erstellst du Online-Einladungen für Geburtstag, Hochzeit oder Grillabend, teilst sie per Link und behältst Zusagen und Gästeliste an einem Ort im Blick.",
      url: "https://gastzilla.de",
      linkLabel: "Zu GASTZILLA",
      socialLinks: [{ label: "Zu GASTZILLA auf Instagram", url: GASTZILLA_INSTAGRAM }],
    },
  ],
  en: [
    {
      ...GASTZILLA_BASE,
      logoAlt: "GASTZILLA logo – online invitations with RSVPs and guest list",
      tagline: "No more RSVP chaos in the group chat.",
      category: "Online invitations, RSVPs and guest list",
      description:
        "With GASTZILLA you create online invitations for birthdays, weddings or barbecues, share them via link and keep track of RSVPs and your guest list in one place.",
      url: "https://gastzilla.de/en",
      linkLabel: "Visit GASTZILLA",
      socialLinks: [{ label: "Visit GASTZILLA on Instagram", url: GASTZILLA_INSTAGRAM }],
    },
  ],
};

const PAGES: Localized<SitePage[]> = {
  de: [
    {
      key: "home",
      path: "/",
      title: "BALODEC – Webanwendungen und digitale Produkte aus Köln",
      navLabel: null,
      description: SITE_PROFILES.de.description,
      sitemapPriority: 1,
      changeFrequency: "monthly",
    },
    {
      key: "projekte",
      path: "/projekte",
      title: "Projekte",
      navLabel: "Projekte",
      description:
        "Projekte von BALODEC: GASTZILLA – Online-Einladungen erstellen, per Link teilen und Zusagen und Gästeliste an einem Ort verwalten.",
      sitemapPriority: 0.9,
      changeFrequency: "monthly",
    },
    {
      key: "about",
      path: "/about",
      title: "Über uns",
      navLabel: "Über uns",
      description:
        "BALODEC ist ein Einzelunternehmen aus Köln, das Webanwendungen konzipiert, gestaltet und entwickelt – mit Fokus auf Datenschutz und einfache Bedienung.",
      sitemapPriority: 0.8,
      changeFrequency: "yearly",
    },
    {
      key: "impressum",
      path: "/impressum",
      title: "Impressum",
      navLabel: "Impressum",
      description: "Impressum und Anbieterkennzeichnung von BALODEC nach § 5 DDG.",
      sitemapPriority: 0.3,
      changeFrequency: "yearly",
    },
    {
      key: "datenschutz",
      path: "/datenschutz",
      title: "Datenschutz",
      navLabel: "Datenschutz",
      description:
        "Datenschutzerklärung von BALODEC: welche Daten beim Besuch dieser Website verarbeitet werden.",
      sitemapPriority: 0.3,
      changeFrequency: "yearly",
    },
  ],
  en: [
    {
      key: "home",
      path: "/",
      title: "BALODEC – Web applications and digital products from Cologne",
      navLabel: null,
      description: SITE_PROFILES.en.description,
      sitemapPriority: 1,
      changeFrequency: "monthly",
    },
    {
      key: "projekte",
      path: "/projects",
      title: "Projects",
      navLabel: "Projects",
      description:
        "Projects by BALODEC: GASTZILLA – create online invitations, share them via link and manage RSVPs and your guest list in one place.",
      sitemapPriority: 0.9,
      changeFrequency: "monthly",
    },
    {
      key: "about",
      path: "/about",
      title: "About us",
      navLabel: "About us",
      description:
        "BALODEC is an owner-run business in Cologne, Germany, that designs and develops web applications with a focus on privacy and ease of use.",
      sitemapPriority: 0.8,
      changeFrequency: "yearly",
    },
    {
      key: "impressum",
      path: "/imprint",
      title: "Legal notice",
      navLabel: "Legal notice",
      description: "Legal notice (Impressum) of BALODEC pursuant to § 5 DDG.",
      sitemapPriority: 0.3,
      changeFrequency: "yearly",
    },
    {
      key: "datenschutz",
      path: "/privacy",
      title: "Privacy policy",
      navLabel: "Privacy",
      description: "Privacy policy of BALODEC: which data is processed when you visit this website.",
      sitemapPriority: 0.3,
      changeFrequency: "yearly",
    },
  ],
};

export const staticSiteContentSource: SiteContentSource = {
  getSiteProfile: (locale) => SITE_PROFILES[locale],
  getAboutContent: (locale) => ABOUT_CONTENT[locale],
  getProjects: (locale) => PROJECTS[locale],
  getPages: (locale) => PAGES[locale],
};
