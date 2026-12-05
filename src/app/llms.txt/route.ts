import {
  getAboutContent,
  getPages,
  getProjects,
  getProviderInfo,
  getSiteProfile,
} from "@/application/site";

// /llms.txt – kompakte Zusammenfassung der Website für KI-Assistenten
// (Vorschlag von llmstxt.org). Wird beim Build aus denselben Inhalten
// erzeugt wie die Seiten selbst und bleibt dadurch immer aktuell.
export function GET() {
  const site = getSiteProfile();
  const about = getAboutContent();
  const provider = getProviderInfo();
  const abs = (path: string) => new URL(path, site.url).toString();

  const lines = [
    `# ${site.name}`,
    "",
    `> ${site.description}`,
    "",
    about.intro,
    "",
    ...about.sections
      .filter((s) => s.heading !== "Kontakt")
      .flatMap((s) => [`${s.heading}: ${s.paragraphs.join(" ")}`, ""]),
    "## Projekte",
    "",
    ...getProjects().map(
      (p) => `- [${p.name}](${p.url}): ${p.tagline} ${p.description}`,
    ),
    "",
    "## Seiten",
    "",
    ...getPages().map((p) => `- [${p.title}](${abs(p.path)}): ${p.description}`),
    "",
    "## Kontakt",
    "",
    `- Anbieter: ${provider.ownerName} (${provider.businessName})`,
    `- Sitz: ${provider.postalCodeAndCity}, ${provider.country}`,
    `- E-Mail: ${provider.email}`,
    "",
  ];

  return new Response(lines.join("\n"), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
