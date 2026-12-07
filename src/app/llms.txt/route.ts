import { absoluteUrl } from "@/application/routing";
import {
  getAboutContent,
  getPages,
  getProjects,
  getProviderInfo,
  getSiteProfile,
} from "@/application/site";
import { LOCALES, type Locale } from "@/domain/i18n";
import { requestLocale } from "../_seo/request-locale";

const LABELS = {
  de: {
    projects: "Projekte",
    pages: "Seiten",
    languages: "Sprachversionen",
    contact: "Kontakt",
    provider: "Anbieter",
    location: "Sitz",
    email: "E-Mail",
    languageNames: { de: "Deutsch", en: "Englisch" },
  },
  en: {
    projects: "Projects",
    pages: "Pages",
    languages: "Language versions",
    contact: "Contact",
    provider: "Provider",
    location: "Location",
    email: "Email",
    languageNames: { de: "German", en: "English" },
  },
} as const;

// /llms.txt - kompakte Zusammenfassung der Website für KI-Assistenten
// (Vorschlag von llmstxt.org), in der Sprache der aufgerufenen Domain.
export function GET(request: Request) {
  const locale: Locale = requestLocale(request);
  const t = LABELS[locale];
  const site = getSiteProfile(locale);
  const about = getAboutContent(locale);
  const provider = getProviderInfo();
  const contactHeading = about.sections.at(-1)?.heading;

  const lines = [
    `# ${site.name}`,
    "",
    `> ${site.description}`,
    "",
    about.intro,
    "",
    ...about.sections
      .filter((s) => s.heading !== contactHeading)
      .flatMap((s) => [`${s.heading}: ${s.paragraphs.join(" ")}`, ""]),
    `## ${t.projects}`,
    "",
    ...getProjects(locale).map((p) => `- [${p.name}](${p.url}): ${p.tagline} ${p.description}${p.socialLinks.map((l) => ` [${l.label}](${l.url})`).join("")}`),
    "",
    `## ${t.pages}`,
    "",
    ...getPages(locale).map((p) => `- [${p.title}](${absoluteUrl(locale, p.key)}): ${p.description}`),
    "",
    `## ${t.languages}`,
    "",
    ...LOCALES.map((l) => `- ${t.languageNames[l]}: ${absoluteUrl(l, "home")}`),
    "",
    `## ${t.contact}`,
    "",
    `- ${t.provider}: ${provider.ownerName} (${provider.businessName})`,
    `- ${t.location}: ${provider.postalCode} ${provider.city}, ${provider.countryName[locale]}`,
    `- ${t.email}: ${provider.email}`,
    "",
  ];

  return new Response(lines.join("\n"), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
