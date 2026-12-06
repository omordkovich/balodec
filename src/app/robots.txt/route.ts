import { siteUrl } from "@/application/routing";
import { requestLocale } from "../_seo/request-locale";

// Suchmaschinen und KI-Crawler dürfen alles lesen. Die KI-Bots sind
// ausdrücklich genannt, damit die Freigabe eindeutig ist.
const AI_CRAWLERS = [
  "GPTBot",
  "OAI-SearchBot",
  "ChatGPT-User",
  "ClaudeBot",
  "Claude-SearchBot",
  "Claude-User",
  "PerplexityBot",
  "Perplexity-User",
  "Google-Extended",
  "Applebot-Extended",
  "Bingbot",
];

// Jede Domain bekommt ihre eigene robots.txt mit ihrer eigenen Sitemap.
export function GET(request: Request) {
  const base = siteUrl(requestLocale(request));
  const body = [
    "User-Agent: *",
    "Allow: /",
    "",
    ...AI_CRAWLERS.map((bot) => `User-Agent: ${bot}`),
    "Allow: /",
    "",
    `Sitemap: ${new URL("/sitemap.xml", base)}`,
    "",
  ].join("\n");

  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
