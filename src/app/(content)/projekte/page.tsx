import type { Metadata } from "next";
import Image from "next/image";
import { getProjects } from "@/application/site";
import { ContentPage } from "@/ui/layout/ContentPage";

export const metadata: Metadata = {
  title: "Projekte",
  description: "Digitale Produkte von Balodec.",
};

export default function ProjektePage() {
  const projects = getProjects();

  return (
    <ContentPage title="Projekte">
      {projects.map((project) => (
        <section key={project.name} className="!mt-10 first:!mt-0">
          <a
            href={project.url}
            target="_blank"
            rel="noopener"
            aria-label={`${project.name} öffnen`}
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
