import "server-only";

import { DEFAULT_LOCALE, LANGUAGE_TAGS, type Locale } from "@/domain/i18n";
import type { PageKey } from "@/domain/site";
import { absoluteUrl, siteUrl } from "./routing";
import { getPage, getProjects, getProviderInfo, getSiteProfile } from "./site";

// Use Cases für strukturierte Daten (schema.org / JSON-LD). Suchmaschinen und
// KI-Assistenten lesen daraus, wer BALODEC ist, wo es sitzt und welche
// Produkte dazugehören. Organisation und Person haben sprachunabhängige IDs
// (auf der deutschen Hauptdomain), damit beide Sprachversionen dieselbe
// Entität beschreiben.

type JsonLd = Record<string, unknown>;

const onDomain = (locale: Locale, path: string) => new URL(path, siteUrl(locale)).toString();

const ids = {
  organization: () => onDomain(DEFAULT_LOCALE, "/#organization"),
  founder: () => onDomain(DEFAULT_LOCALE, "/#founder"),
  website: (locale: Locale) => onDomain(locale, "/#website"),
  project: (locale: Locale, id: string) => `${absoluteUrl(locale, "projekte")}#${id}`,
};

function organizationNode(locale: Locale): JsonLd {
  const site = getSiteProfile(locale);
  const provider = getProviderInfo();

  return {
    "@type": "Organization",
    "@id": ids.organization(),
    name: site.name,
    url: onDomain(DEFAULT_LOCALE, "/"),
    sameAs: [onDomain("en", "/")],
    logo: {
      "@type": "ImageObject",
      url: onDomain(DEFAULT_LOCALE, "/logo.png"),
      width: 512,
      height: 512,
    },
    image: onDomain(locale, `/og/${locale}`),
    slogan: site.slogan,
    description: site.description,
    email: provider.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: provider.street,
      postalCode: provider.postalCode,
      addressLocality: provider.city,
      addressCountry: provider.countryCode,
    },
    areaServed: ["DE", "Worldwide"],
    knowsAbout: site.keywords,
    knowsLanguage: ["de", "en"],
    founder: { "@id": ids.founder() },
    owns: getProjects(locale).map((p) => ({ "@id": ids.project(locale, p.id) })),
  };
}

function founderNode(): JsonLd {
  return {
    "@type": "Person",
    "@id": ids.founder(),
    name: getProviderInfo().ownerName,
    worksFor: { "@id": ids.organization() },
  };
}

function websiteNode(locale: Locale): JsonLd {
  const site = getSiteProfile(locale);
  return {
    "@type": "WebSite",
    "@id": ids.website(locale),
    url: onDomain(locale, "/"),
    name: site.name,
    description: site.description,
    inLanguage: LANGUAGE_TAGS[locale],
    publisher: { "@id": ids.organization() },
  };
}

function projectNodes(locale: Locale): JsonLd[] {
  return getProjects(locale).map((p) => ({
    "@type": "WebApplication",
    "@id": ids.project(locale, p.id),
    name: p.name,
    url: p.url,
    ...(p.socialLinks.length > 0 && { sameAs: p.socialLinks.map((l) => l.url) }),
    description: `${p.tagline} ${p.description}`,
    applicationCategory: "LifestyleApplication",
    applicationSubCategory: p.category,
    operatingSystem: "Web",
    inLanguage: LANGUAGE_TAGS[locale],
    image: onDomain(locale, p.logoSrc),
    creator: { "@id": ids.organization() },
  }));
}

const PAGE_TYPES: Record<PageKey, string> = {
  home: "WebPage",
  projekte: "CollectionPage",
  about: "AboutPage",
  impressum: "WebPage",
  datenschutz: "WebPage",
};

function pageNode(locale: Locale, key: PageKey): JsonLd {
  const page = getPage(locale, key);
  const url = absoluteUrl(locale, key);
  const node: JsonLd = {
    "@type": PAGE_TYPES[key],
    "@id": url,
    url,
    name: page.title,
    description: page.description,
    inLanguage: LANGUAGE_TAGS[locale],
    isPartOf: { "@id": ids.website(locale) },
    about: { "@id": ids.organization() },
  };

  if (key !== "home") {
    node.breadcrumb = {
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: getSiteProfile(locale).name,
          item: absoluteUrl(locale, "home"),
        },
        { "@type": "ListItem", position: 2, name: page.title, item: url },
      ],
    };
  }
  if (key === "projekte") {
    node.mainEntity = {
      "@type": "ItemList",
      itemListElement: getProjects(locale).map((p, i) => ({
        "@type": "ListItem",
        position: i + 1,
        item: { "@id": ids.project(locale, p.id) },
      })),
    };
  }
  return node;
}

/** Vollständiger JSON-LD-Graph für eine Seite. */
export function getStructuredData(locale: Locale, key: PageKey): JsonLd {
  return {
    "@context": "https://schema.org",
    "@graph": [
      organizationNode(locale),
      founderNode(),
      websiteNode(locale),
      ...projectNodes(locale),
      pageNode(locale, key),
    ],
  };
}
