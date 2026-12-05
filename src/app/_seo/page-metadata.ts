import type { Metadata } from "next";
import { getPage, getSiteProfile } from "@/application/site";
import type { PageKey } from "@/domain/site";

// Einheitliche Metadaten pro Seite: Titel, Beschreibung, Canonical-URL,
// OpenGraph und Twitter. Seitenangaben kommen aus dem Seitenregister.
export function pageMetadata(key: PageKey): Metadata {
  const site = getSiteProfile();
  const page = getPage(key);
  const isHome = key === "home";
  const fullTitle = isHome ? page.title : `${page.title} · ${site.name}`;
  // Seitenweise openGraph-Objekte ersetzen das geerbte Bild – daher explizit.
  const image = {
    url: "/opengraph-image",
    width: 1200,
    height: 630,
    alt: `${site.name} – ${site.slogan}`,
  };

  return {
    title: isHome ? { absolute: page.title } : page.title,
    description: page.description,
    alternates: { canonical: page.path },
    openGraph: {
      type: "website",
      locale: site.locale,
      siteName: site.name,
      url: page.path,
      title: fullTitle,
      description: page.description,
      images: [image],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description: page.description,
      images: [image],
    },
  };
}
