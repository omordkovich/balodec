import type { Metadata, Viewport } from "next";
import { Montserrat } from "next/font/google";
import { getSiteProfile } from "@/application/site";
import "./globals.css";

// next/font lädt die Schrift beim Build und liefert sie selbst aus –
// keine Verbindung zu Google beim Seitenaufruf (DSGVO).
const montserrat = Montserrat({ variable: "--font-montserrat", subsets: ["latin"] });

const site = getSiteProfile();

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} – ${site.slogan}`,
    template: `%s · ${site.name}`,
  },
  description: site.description,
  openGraph: {
    type: "website",
    locale: site.locale,
    siteName: site.name,
    title: site.name,
    description: site.description,
  },
};

export const viewport: Viewport = {
  themeColor: "#1f3b64",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="de" className={`${montserrat.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col font-sans">{children}</body>
    </html>
  );
}
