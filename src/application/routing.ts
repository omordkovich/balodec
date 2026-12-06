import { DEFAULT_LOCALE, LOCALES, type Locale } from "@/domain/i18n";
import type { PageKey } from "@/domain/site";
import { container } from "./container";

// Mehrsprachiges Routing: Die Domain bestimmt die Sprache
// (balodec.de → de, balodec.com → en). Öffentliche Pfade sind übersetzt
// (/impressum ↔ /imprint), intern liegen alle Seiten unter /[locale]/[key].
// Wird von proxy.ts und von Seiten genutzt, daher ohne "server-only".

const pages = (locale: Locale) => container.siteContent.getPages(locale);

export function siteUrl(locale: Locale): string {
  return container.siteContent.getSiteProfile(locale).url;
}

/** Öffentlicher Pfad einer Seite, z. B. ("en", "impressum") → "/imprint". */
export function publicPath(locale: Locale, key: PageKey): string {
  const page = pages(locale).find((p) => p.key === key);
  if (!page) throw new Error(`Unbekannte Seite: ${key} (${locale})`);
  return page.path;
}

/** Absolute URL einer Seite auf der Domain ihrer Sprache. */
export function absoluteUrl(locale: Locale, key: PageKey): string {
  return new URL(publicPath(locale, key), siteUrl(locale)).toString();
}

/** Interner Pfad unter src/app/[locale], z. B. ("en", "impressum") → "/en/impressum". */
export function internalPath(locale: Locale, key: PageKey): string {
  return key === "home" ? `/${locale}` : `/${locale}/${key}`;
}

const hostOf = (url: string) => new URL(url).hostname;

/** Produktiv-Domains (inkl. www) und ihre Sprache. */
function productionHosts(): Map<string, Locale> {
  const hosts = new Map<string, Locale>();
  for (const locale of LOCALES) {
    const host = hostOf(siteUrl(locale));
    hosts.set(host, locale);
    hosts.set(`www.${host}`, locale);
  }
  return hosts;
}

export function isProductionHost(host: string): boolean {
  return productionHosts().has(host.split(":")[0]);
}

/**
 * Sprache zum Host. Lokal und auf Vorschau-Domains ist Deutsch Standard;
 * ein "en."-Präfix (z. B. en.localhost:3000) zeigt die englische Version.
 */
export function localeForHost(host: string): Locale {
  const hostname = host.split(":")[0];
  const known = productionHosts().get(hostname);
  if (known) return known;
  return hostname.startsWith("en.") ? "en" : DEFAULT_LOCALE;
}

export type RouteDecision =
  | { type: "rewrite"; path: string }
  | { type: "redirect"; url: string };

const normalize = (path: string) => (path.length > 1 ? path.replace(/\/+$/, "") : path);

/** Entscheidet, was der Proxy mit einem öffentlichen Pfad auf einer Domain macht. */
export function resolvePublicPath(locale: Locale, pathname: string): RouteDecision {
  const path = normalize(pathname);

  const own = pages(locale).find((p) => p.path === path);
  if (own) return { type: "rewrite", path: internalPath(locale, own.key) };

  // Pfad aus der anderen Sprache (z. B. /impressum auf balodec.com):
  // auf die passende Seite dieser Domain umleiten.
  for (const other of LOCALES) {
    if (other === locale) continue;
    const match = pages(other).find((p) => p.path === path && p.path !== "/");
    if (match) return { type: "redirect", url: publicPath(locale, match.key) };
  }

  // Unbekannt: intern weiterreichen, dort greift die 404-Seite.
  return { type: "rewrite", path: `/${locale}${path}` };
}

/** Öffentliche URL zu einem internen Pfad wie /en/impressum (für direkte Aufrufe). */
export function publicUrlForInternal(pathname: string): string | null {
  const [, maybeLocale, key = "home"] = normalize(pathname).split("/");
  const locale = LOCALES.find((l) => l === maybeLocale);
  if (!locale) return null;
  const page = pages(locale).find((p) => p.key === key);
  return page ? new URL(page.path, siteUrl(locale)).toString() : null;
}
