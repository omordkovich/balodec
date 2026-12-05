import type { Metadata } from "next";
import { getStructuredData } from "@/application/structured-data";
import Image from "next/image";
import { getProjects } from "@/application/site";
import { ContentPage } from "@/ui/layout/ContentPage";
import { JsonLd } from "@/ui/seo/JsonLd";
import { pageMetadata } from "../../_seo/page-metadata";

export const metadata: Metadata = pageMetadata("projekte");

export default function ProjektePage() {
  const projects = getProjects();

  return (
    <ContentPage title="Projekte">
      <JsonLd data={getStructuredData("projekte")} />
      {projects.map((project) => (
        <section key={project.name} id={project.name.toLowerCase()} aria-labelledby={`${project.name}-title`}>
          <h2 id={`${project.name}-title`} className="!mt-0">
            <a
              href={project.url}
              target="_blank"
              rel="noopener"
              className="inline-block !no-underline opacity-95 hover:opacity-100"
            >
              <Image
                src={project.logoSrc}
                alt={project.name}
                width={Math.round(56 * project.logoAspectRatio)}
                height={56}
                className="h-14 w-auto"
                unoptimized
              />
            </a>
          </h2>
          <p className="text-lg font-medium text-sky-200">{project.tagline}</p>
          <p>{project.description}</p>
          <p>
            <a href={project.url} target="_blank" rel="noopener">
              {project.linkLabel} →
            </a>
          </p>
        </section>
      ))}
    </ContentPage>
  );
}
