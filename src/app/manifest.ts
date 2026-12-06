import type { MetadataRoute } from "next";

// Sprachneutral; Name und Beschreibung aus der deutschen Hauptversion.
import { getSiteProfile } from "@/application/site";

export default function manifest(): MetadataRoute.Manifest {
  const site = getSiteProfile("de");
  return {
    name: site.name,
    short_name: site.name,
    description: site.description,
    lang: "de-DE",
    start_url: "/",
    display: "browser",
    background_color: "#1f3b64",
    theme_color: "#1f3b64",
    icons: [
      { src: "/icon.svg", type: "image/svg+xml", sizes: "any" },
      { src: "/logo.png", type: "image/png", sizes: "512x512" },
    ],
  };
}
