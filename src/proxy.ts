import { NextResponse, type NextRequest } from "next/server";
import {
  isProductionHost,
  localeForHost,
  publicUrlForInternal,
  resolvePublicPath,
} from "@/application/routing";
import { isLocale } from "@/domain/i18n";

// Domain → Sprache: balodec.de zeigt /de/…, balodec.com zeigt /en/…
// Öffentliche Pfade sind übersetzt (/impressum, /imprint), intern liegen
// die Seiten unter src/app/[locale]/<key>.
export function proxy(request: NextRequest) {
  const host = request.headers.get("host") ?? "";
  const { pathname } = request.nextUrl;
  const firstSegment = pathname.split("/")[1] ?? "";

  // Direkter Aufruf eines internen Pfads (/de/…, /en/…).
  if (isLocale(firstSegment)) {
    // Auf den echten Domains auf die saubere URL umleiten …
    if (isProductionHost(host)) {
      const target = publicUrlForInternal(pathname);
      if (target) return NextResponse.redirect(target, 308);
    }
    // … lokal und auf Vorschau-Domains direkt anzeigen.
    return NextResponse.next();
  }

  const decision = resolvePublicPath(localeForHost(host), pathname);
  if (decision.type === "redirect") {
    return NextResponse.redirect(new URL(decision.url, request.url), 308);
  }
  const url = request.nextUrl.clone();
  url.pathname = decision.path;
  return NextResponse.rewrite(url);
}

export const config = {
  // Nicht für Next-Interna, generierte Bilder (/og/…) und Dateien mit Endung
  // (robots.txt, sitemap.xml, llms.txt, logo.png, icon.svg, …).
  matcher: ["/((?!_next/|og/|.*\\..*).*)"],
};
