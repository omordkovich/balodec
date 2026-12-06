import "server-only";

import type { Locale } from "@/domain/i18n";
import type { ProviderInfo } from "@/domain/legal";
import type { AboutContent, PageKey, Project, SitePage, SiteProfile } from "@/domain/site";
import { container } from "./container";

// Application-Schicht: Use Cases, die von der Präsentation (src/app, src/ui)
// aufgerufen werden. Die Präsentation kennt nur diese Funktionen, nie die
// Infrastruktur direkt.

export function getSiteProfile(locale: Locale): SiteProfile {
  return container.siteContent.getSiteProfile(locale);
}

export function getAboutContent(locale: Locale): AboutContent {
  return container.siteContent.getAboutContent(locale);
}

export function getProjects(locale: Locale): Project[] {
  return container.siteContent.getProjects(locale);
}

export function getPages(locale: Locale): SitePage[] {
  return container.siteContent.getPages(locale);
}

export function getPage(locale: Locale, key: PageKey): SitePage {
  const page = getPages(locale).find((p) => p.key === key);
  if (!page) throw new Error(`Unbekannte Seite: ${key} (${locale})`);
  return page;
}

export function getProviderInfo(): ProviderInfo {
  return container.providerInfo.getProviderInfo();
}
