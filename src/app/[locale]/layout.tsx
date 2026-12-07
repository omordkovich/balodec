import type { Metadata, Viewport } from "next";
import { siteUrl } from "@/application/routing";
import { getSiteProfile } from "@/application/site";
import { montserrat } from "../_i18n/fonts";
import { localeStaticParams, resolveLocale } from "../_i18n/locale";
import "../globals.css";

export const generateStaticParams = localeStaticParams;

export async function generateMetadata({ params }: LayoutProps<"/[locale]">): Promise<Metadata> {
  const locale = await resolveLocale(params);
  const site = getSiteProfile(locale);

  return {
    metadataBase: new URL(siteUrl(locale)),
    title: {
      default: `${site.name} - ${site.slogan}`,
      template: `%s · ${site.name}`,
    },
    description: site.description,
    applicationName: site.name,
    keywords: site.keywords,
    authors: [{ name: site.name, url: siteUrl(locale) }],
    creator: site.name,
    publisher: site.name,
    robots: { index: true, follow: true },
    formatDetection: { telephone: false, address: false, email: false },
    icons: {
      icon: [{ url: "/icon.svg", type: "image/svg+xml" }],
      apple: [{ url: "/apple-icon.png", sizes: "180x180", type: "image/png" }],
    },
    manifest: "/manifest.webmanifest",
  };
}

export const viewport: Viewport = {
  themeColor: "#1f3b64",
};

export default async function RootLayout({ children, params }: LayoutProps<"/[locale]">) {
  const locale = await resolveLocale(params);
  return (
    <html lang={locale} className={`${montserrat.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col font-sans">{children}</body>
    </html>
  );
}
