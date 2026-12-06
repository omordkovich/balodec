import type { Metadata } from "next";
import { getProviderInfo } from "@/application/site";
import { Privacy } from "@/ui/legal/Privacy";
import { ContentShell } from "../../../_components/ContentShell";
import { resolveLocale } from "../../../_i18n/locale";
import { pageMetadata } from "../../../_seo/page-metadata";

// Weiche Trennstellen, damit lange Wörter auf schmalen Bildschirmen umbrechen.
const HEADINGS = { de: "Datenschutz­erklärung", en: "Privacy policy" } as const;

export async function generateMetadata({ params }: PageProps<"/[locale]/datenschutz">): Promise<Metadata> {
  return pageMetadata(await resolveLocale(params), "datenschutz");
}

export default async function DatenschutzPage({ params }: PageProps<"/[locale]/datenschutz">) {
  const locale = await resolveLocale(params);

  return (
    <ContentShell locale={locale} pageKey="datenschutz" heading={HEADINGS[locale]}>
      <Privacy locale={locale} provider={getProviderInfo()} />
    </ContentShell>
  );
}
