import type { Metadata } from "next";
import { getStructuredData } from "@/application/structured-data";
import { getAboutContent } from "@/application/site";
import { ContentPage } from "@/ui/layout/ContentPage";
import { JsonLd } from "@/ui/seo/JsonLd";
import { pageMetadata } from "../../_seo/page-metadata";

export const metadata: Metadata = pageMetadata("about");

export default function AboutPage() {
  const about = getAboutContent();

  return (
    <ContentPage title={about.title}>
      <JsonLd data={getStructuredData("about")} />
      <p className="text-lg">{about.intro}</p>
      {about.sections.map((section) => (
        <section key={section.heading}>
          <h2>{section.heading}</h2>
          {section.paragraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </section>
      ))}
    </ContentPage>
  );
}
