import "server-only";

import type { ProviderInfo } from "@/domain/legal";
import type { AboutContent, SiteProfile } from "@/domain/site";
import { container } from "./container";

// Application-Schicht: Use Cases, die von der Präsentation (src/app, src/ui)
// aufgerufen werden. Die Präsentation kennt nur diese Funktionen, nie die
// Infrastruktur direkt.

export function getSiteProfile(): SiteProfile {
  return container.siteContent.getSiteProfile();
}

export function getAboutContent(): AboutContent {
  return container.siteContent.getAboutContent();
}

export function getProviderInfo(): ProviderInfo {
  return container.providerInfo.getProviderInfo();
}
