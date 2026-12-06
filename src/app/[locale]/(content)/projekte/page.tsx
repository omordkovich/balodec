import type { Metadata } from "next";
import Image from "next/image";
import { getProjects } from "@/application/site";
import { ContentShell } from "../../../_components/ContentShell";
import { resolveLocale } from "../../../_i18n/locale";
import { pageMetadata } from "../../../_seo/page-metadata";

export async function generateMetadata({ params }: PageProps<"/[locale]/projekte">): Promise<Metadata> {
  return pageMetadata(await resolveLocale(params), "projekte");
}

export default async function ProjektePage({ params }: PageProps<"/[locale]/projekte">) {
  const locale = await resolveLocale(params);
  const projects = getProjects(locale);

  return (
    <ContentShell locale={locale} pageKey="projekte">
      {projects.map((project) => (
        <section key={project.id} id={project.id} aria-labelledby={`${project.id}-title`}>
          <h2 id={`${project.id}-title`} className="!mt-0">
            <a
              href={project.url}
              target="_blank"
              rel="noopener"
              className="inline-block !no-underline opacity-95 hover:opacity-100"
            >
              <Image
                src={project.logoSrc}
                alt={project.logoAlt}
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
    </ContentShell>
  );
}
