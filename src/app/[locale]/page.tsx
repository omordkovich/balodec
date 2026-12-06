import type { Metadata } from "next";
import { getSiteProfile } from "@/application/site";
import { getStructuredData } from "@/application/structured-data";
import { Wordmark } from "@/ui/brand/Wordmark";
import { JsonLd } from "@/ui/seo/JsonLd";
import { PageFooter } from "../_components/PageFooter";
import { resolveLocale } from "../_i18n/locale";
import { pageMetadata } from "../_seo/page-metadata";

export async function generateMetadata({ params }: PageProps<"/[locale]">): Promise<Metadata> {
  return pageMetadata(await resolveLocale(params), "home");
}

export default async function HomePage({ params }: PageProps<"/[locale]">) {
  const locale = await resolveLocale(params);
  const site = getSiteProfile(locale);

  return (
    <div className="flex min-h-svh flex-1 flex-col bg-[radial-gradient(90%_70%_at_50%_45%,var(--color-deep)_0%,var(--color-night)_75%)]">
      <JsonLd data={getStructuredData(locale, "home")} />

      <main className="flex flex-1 flex-col items-center justify-center px-6 text-center">
        <h1 className="w-full max-w-3xl">
          <span className="sr-only">{site.name}</span>
          <Wordmark className="h-auto w-full" />
        </h1>
        <p className="mt-8 text-base font-light tracking-[0.2em] text-sky-200/80 uppercase sm:mt-10 sm:text-lg">
          {site.slogan}
        </p>
      </main>

      <PageFooter locale={locale} pageKey="home" />
    </div>
  );
}
