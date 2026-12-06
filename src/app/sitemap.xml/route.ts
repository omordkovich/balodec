import { absoluteUrl } from "@/application/routing";
import { getPages } from "@/application/site";
import { DEFAULT_LOCALE, LANGUAGE_TAGS, LOCALES } from "@/domain/i18n";
import { requestLocale } from "../_seo/request-locale";

const escapeXml = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

// Sitemap der jeweiligen Domain, mit hreflang-Verweisen auf die andere Sprache.
export function GET(request: Request) {
  const locale = requestLocale(request);

  const urls = getPages(locale).map((page) => {
    const alternates = [
      ...LOCALES.map(
        (l) =>
          `    <xhtml:link rel="alternate" hreflang="${LANGUAGE_TAGS[l]}" href="${escapeXml(absoluteUrl(l, page.key))}"/>`,
      ),
      `    <xhtml:link rel="alternate" hreflang="x-default" href="${escapeXml(absoluteUrl(DEFAULT_LOCALE, page.key))}"/>`,
    ];
    return [
      "  <url>",
      `    <loc>${escapeXml(absoluteUrl(locale, page.key))}</loc>`,
      ...alternates,
      `    <changefreq>${page.changeFrequency}</changefreq>`,
      `    <priority>${page.sitemapPriority}</priority>`,
      "  </url>",
    ].join("\n");
  });

  const xml = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">',
    ...urls,
    "</urlset>",
    "",
  ].join("\n");

  return new Response(xml, { headers: { "Content-Type": "application/xml; charset=utf-8" } });
}
