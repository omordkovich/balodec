import "server-only";

import type { SitePage } from "@/domain/site";
import { getPages, getProjects, getProviderInfo, getSiteProfile } from "./site";

// Use Cases für strukturierte Daten (schema.org / JSON-LD). Suchmaschinen und
// KI-Assistenten lesen daraus, wer BALODEC ist, wo es sitzt und welche
// Produkte dazugehören.

type JsonLd = Record<string, unknown>;

const abs = (path: string) => new URL(path, getSiteProfile().url).toString();

const ids = {
  organization: () => abs("/#organization"),
  website: () => abs("/#website"),
  founder: () => abs("/#founder"),
  project: (name: string) => abs(`/projekte#${name.toLowerCase()}`),
};

function organizationNode(): JsonLd {
  const site = getSiteProfile();
  const provider = getProviderInfo();
  const [postalCode, ...cityParts] = provider.postalCodeAndCity.split(" ");

  return {
    "@type": "Organization",
    "@id": ids.organization(),
    name: site.name,
    url: abs("/"),
    logo: { "@type": "ImageObject", url: abs("/logo.png"), width: 512, height: 512 },
    image: abs("/opengraph-image"),
    slogan: site.slogan,
    description: site.description,
    email: provider.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: provider.street,
      postalCode,
      addressLocality: cityParts.join(" "),
      addressCountry: "DE",
    },
    areaServed: { "@type": "Country", name: "Deutschland" },
    knowsAbout: site.keywords,
    founder: { "@id": ids.founder() },
    owns: getProjects().map((p) => ({ "@id": ids.project(p.name) })),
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

function websiteNode(): JsonLd {
  const site = getSiteProfile();
  return {
    "@type": "WebSite",
    "@id": ids.website(),
    url: abs("/"),
    name: site.name,
    description: site.description,
    inLanguage: "de-DE",
    publisher: { "@id": ids.organization() },
  };
}

function projectNodes(): JsonLd[] {
  return getProjects().map((p) => ({
    "@type": "WebApplication",
    "@id": ids.project(p.name),
    name: p.name,
    url: p.url,
    description: `${p.tagline} ${p.description}`,
    applicationCategory: "LifestyleApplication",
    applicationSubCategory: p.category,
    operatingSystem: "Web",
    inLanguage: "de-DE",
    image: abs(p.logoSrc),
    creator: { "@id": ids.organization() },
  }));
}

const PAGE_TYPES: Record<SitePage["key"], string> = {
  home: "WebPage",
  projekte: "CollectionPage",
  about: "AboutPage",
  impressum: "WebPage",
  datenschutz: "WebPage",
};

function pageNode(page: SitePage): JsonLd {
  const node: JsonLd = {
    "@type": PAGE_TYPES[page.key],
    "@id": abs(page.path),
    url: abs(page.path),
    name: page.title,
    description: page.description,
    inLanguage: "de-DE",
    isPartOf: { "@id": ids.website() },
    about: { "@id": ids.organization() },
  };

  if (page.key !== "home") {
    node.breadcrumb = {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: getSiteProfile().name, item: abs("/") },
        { "@type": "ListItem", position: 2, name: page.title, item: abs(page.path) },
      ],
    };
  }
  if (page.key === "projekte") {
    node.mainEntity = {
      "@type": "ItemList",
      itemListElement: getProjects().map((p, i) => ({
        "@type": "ListItem",
        position: i + 1,
        item: { "@id": ids.project(p.name) },
      })),
    };
  }
  return node;
}

/** Vollständiger JSON-LD-Graph für eine Seite. */
export function getStructuredData(key: SitePage["key"]): JsonLd {
  const page = getPages().find((p) => p.key === key);
  if (!page) throw new Error(`Unbekannte Seite: ${key}`);

  return {
    "@context": "https://schema.org",
    "@graph": [organizationNode(), founderNode(), websiteNode(), ...projectNodes(), pageNode(page)],
  };
}
