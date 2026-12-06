import type { Metadata } from "next";
import { NotFoundView } from "@/ui/layout/NotFoundView";
import { montserrat } from "./_i18n/fonts";
import "./globals.css";

// 404 für Pfade außerhalb von /[locale] (z. B. unbekannte Dateien).
export const metadata: Metadata = {
  title: "404 · BALODEC",
  robots: { index: false },
};

export default function GlobalNotFound() {
  return (
    <html lang="de" className={`${montserrat.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col font-sans">
        <NotFoundView />
      </body>
    </html>
  );
}
