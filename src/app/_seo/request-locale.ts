import { localeForHost } from "@/application/routing";
import type { Locale } from "@/domain/i18n";

/** Sprache einer Anfrage an robots.txt, sitemap.xml oder llms.txt (nach Host). */
export function requestLocale(request: Request): Locale {
  const host = request.headers.get("x-forwarded-host") ?? request.headers.get("host") ?? "";
  return localeForHost(host);
}
