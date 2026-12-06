import type { Metadata } from "next";
import { getProviderInfo } from "@/application/site";
import { Imprint } from "@/ui/legal/Imprint";
import { ContentShell } from "../../../_components/ContentShell";
import { resolveLocale } from "../../../_i18n/locale";
import { pageMetadata } from "../../../_seo/page-metadata";

export async function generateMetadata({ params }: PageProps<"/[locale]/impressum">): Promise<Metadata> {
  return pageMetadata(await resolveLocale(params), "impressum");
}

export default async function ImpressumPage({ params }: PageProps<"/[locale]/impressum">) {
  const locale = await resolveLocale(params);

  return (
    <ContentShell locale={locale} pageKey="impressum">
      <Imprint locale={locale} provider={getProviderInfo()} />
    </ContentShell>
  );
}
