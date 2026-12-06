import type { Metadata } from "next";
import { getAboutContent } from "@/application/site";
import { ContentShell } from "../../../_components/ContentShell";
import { resolveLocale } from "../../../_i18n/locale";
import { pageMetadata } from "../../../_seo/page-metadata";

export async function generateMetadata({ params }: PageProps<"/[locale]/about">): Promise<Metadata> {
  return pageMetadata(await resolveLocale(params), "about");
}

export default async function AboutPage({ params }: PageProps<"/[locale]/about">) {
  const locale = await resolveLocale(params);
  const about = getAboutContent(locale);

  return (
    <ContentShell locale={locale} pageKey="about">
      <p className="text-lg">{about.intro}</p>
      {about.sections.map((section) => (
        <section key={section.heading}>
          <h2>{section.heading}</h2>
          {section.paragraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </section>
      ))}
    </ContentShell>
  );
}
