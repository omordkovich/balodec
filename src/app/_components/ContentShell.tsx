import type { ReactNode } from "react";
import { getStructuredData } from "@/application/structured-data";
import { getPage } from "@/application/site";
import type { Locale } from "@/domain/i18n";
import type { PageKey } from "@/domain/site";
import { UI_MESSAGES } from "@/ui/i18n/ui-messages";
import { ContentPage } from "@/ui/layout/ContentPage";
import { JsonLd } from "@/ui/seo/JsonLd";
import { PageFooter } from "./PageFooter";

type ContentShellProps = {
  locale: Locale;
  pageKey: PageKey;
  /** Überschrift, falls sie vom Seitentitel abweichen soll. */
  heading?: string;
  children: ReactNode;
};

// Verbindet eine Textseite mit Titel, strukturierten Daten und Footer.
export function ContentShell({ locale, pageKey, heading, children }: ContentShellProps) {
  const page = getPage(locale, pageKey);
  return (
    <>
      <JsonLd data={getStructuredData(locale, pageKey)} />
      <ContentPage
        title={heading ?? page.title}
        homeLinkLabel={UI_MESSAGES[locale].homeLinkLabel}
        wordmarkAlt={UI_MESSAGES[locale].wordmarkAlt}
      >
        {children}
      </ContentPage>
      <PageFooter locale={locale} pageKey={pageKey} />
    </>
  );
}
