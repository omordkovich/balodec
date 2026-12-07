import { ImageResponse } from "next/og";
import { getSiteProfile } from "@/application/site";
import { isLocale, LOCALES } from "@/domain/i18n";
import { WORDMARK_ASPECT, wordmarkDataUrl } from "@/ui/brand/brand-svg";

// Vorschaubild (1200×630) pro Sprache: /og/de und /og/en.
export function generateStaticParams() {
  return LOCALES.map((locale) => ({ locale }));
}

export async function GET(_request: Request, { params }: RouteContext<"/og/[locale]">) {
  const { locale } = await params;
  if (!isLocale(locale)) return new Response("Not found", { status: 404 });

  const site = getSiteProfile(locale);
  const wordmarkWidth = 900;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          background: "radial-gradient(circle at 50% 45%, #3a669f 0%, #1f3b64 75%)",
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={wordmarkDataUrl("#c9e7fb")}
          width={wordmarkWidth}
          height={Math.round(wordmarkWidth / WORDMARK_ASPECT)}
          alt={`${site.name} - ${site.slogan}`}
        />
        <div
          style={{
            marginTop: 56,
            fontSize: 38,
            letterSpacing: 8,
            textTransform: "uppercase",
            color: "#c9e7fb",
            opacity: 0.85,
          }}
        >
          {site.slogan}
        </div>
      </div>
    ),
    { width: 1200, height: 630 },
  );
}
