import type { ProviderInfoSource } from "@/domain/legal";
import type { SiteContentSource } from "@/domain/site";
import { staticProviderInfoSource } from "@/infrastructure/content/provider-info";
import { staticSiteContentSource } from "@/infrastructure/content/site-content";

// Composition Root: die einzige Stelle, an der konkrete Infrastruktur an die
// Ports der Domain gebunden wird. Neue Datenquellen (CMS, DB, API) werden
// hier ausgetauscht, ohne Seiten oder Use Cases anzufassen.
// Bewusst ohne "server-only", weil auch proxy.ts (Routing) darauf zugreift.
export const container: {
  providerInfo: ProviderInfoSource;
  siteContent: SiteContentSource;
} = {
  providerInfo: staticProviderInfoSource,
  siteContent: staticSiteContentSource,
};
