import type { Metadata } from "next";
import { absoluteUrl, siteUrl } from "@/application/routing";
import { getPage, getSiteProfile } from "@/application/site";
import { DEFAULT_LOCALE, LANGUAGE_TAGS, LOCALES, OG_LOCALES, type Locale } from "@/domain/i18n";
import type { PageKey } from "@/domain/site";

// Einheitliche Metadaten pro Seite und Sprache: Titel, Beschreibung,
// Canonical-URL, hreflang-Verweise auf die andere Domain, OpenGraph, Twitter.
export function pageMetadata(locale: Locale, key: PageKey): Metadata {
  const site = getSiteProfile(locale);
  const page = getPage(locale, key);
  const isHome = key === "home";
  const fullTitle = isHome ? page.title : `${page.title} · ${site.name}`;
  const image = {
    url: new URL(`/og/${locale}`, siteUrl(locale)).toString(),
    width: 1200,
    height: 630,
    alt: `${site.name} - ${site.slogan}`,
  };

  const languages: Record<string, string> = {};
  for (const l of LOCALES) languages[LANGUAGE_TAGS[l]] = absoluteUrl(l, key);
  languages["x-default"] = absoluteUrl(DEFAULT_LOCALE, key);

  return {
    title: isHome ? { absolute: page.title } : page.title,
    description: page.description,
    alternates: { canonical: absoluteUrl(locale, key), languages },
    openGraph: {
      type: "website",
      locale: OG_LOCALES[locale],
      alternateLocale: LOCALES.filter((l) => l !== locale).map((l) => OG_LOCALES[l]),
      siteName: site.name,
      url: absoluteUrl(locale, key),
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
