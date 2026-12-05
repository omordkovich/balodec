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
  applicationName: site.name,
  keywords: site.keywords,
  authors: [{ name: site.name, url: site.url }],
  creator: site.name,
  publisher: site.name,
  robots: { index: true, follow: true },
  formatDetection: { telephone: false, address: false, email: false },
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
