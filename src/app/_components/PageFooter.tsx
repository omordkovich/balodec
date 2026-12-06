import { getCopyrightYear } from "@/application/clock";
import { absoluteUrl } from "@/application/routing";
import { getPages, getSiteProfile } from "@/application/site";
import { LOCALES, type Locale } from "@/domain/i18n";
import type { PageKey } from "@/domain/site";
import { SiteFooter } from "@/ui/layout/SiteFooter";

type PageFooterProps = { locale: Locale; pageKey: PageKey };

// Footer mit Navigation der aktuellen Sprache und Sprachumschalter,
// der auf dieselbe Seite der anderen Domain verlinkt.
export async function PageFooter({ locale, pageKey }: PageFooterProps) {
  const site = getSiteProfile(locale);
  const year = await getCopyrightYear();

  const links = getPages(locale)
    .filter((p) => p.navLabel)
    .map((p) => ({ href: p.path, label: p.navLabel as string }));

  const languages = LOCALES.map((l) => ({ locale: l, href: absoluteUrl(l, pageKey) }));

  return (
    <SiteFooter
      locale={locale}
      siteName={site.name}
      year={year}
      links={links}
      languages={languages}
    />
  );
}
