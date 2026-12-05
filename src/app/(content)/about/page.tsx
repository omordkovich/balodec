import type { Metadata } from "next";
import { getAboutContent } from "@/application/site";
import { ContentPage } from "@/ui/layout/ContentPage";

export const metadata: Metadata = {
  title: "Über uns",
  description: "Wer hinter Balodec steht und wofür wir stehen.",
};

export default function AboutPage() {
  const about = getAboutContent();

  return (
    <ContentPage title={about.title}>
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
