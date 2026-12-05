// Geometrie des Balodec-Zeichens ("O" mit Taube) im 128er-Raster.
// Einzige Quelle für Logo-Komponente, Favicon und statische SVG-Datei.
export const LOGO_VIEWBOX = "0 0 128 128";

export const RING = { cx: 64, cy: 64, r: 50, strokeWidth: 11 } as const;

// Körper mit Kopf, Schnabel und gefächertem Schwanz.
export const DOVE_BODY =
  "M98 56 L91.5 52.5 C89.5 46.5 81 45.5 78.5 51.5 C76.5 57.5 71.5 61.5 64 63.5 " +
  "C56 65.5 46.5 69.5 39 75.5 L27 75 L33 81.5 L25 88.5 L41 86 " +
  "C53 88.5 68.5 86.5 80 77 C86.5 71 90 63.5 91.5 58.5 Z";

// Erhobener Flügel mit zwei Federspitzen.
export const DOVE_WING =
  "M63 63 C59 49 52 38 40 30.5 C52 32 61.5 37 67.5 45 " +
  "C69 39 71.5 34 75 30 C78.5 42 77 54 71 62 Z";

export const DOVE_EYE = { cx: 85.2, cy: 52.6, r: 1.7 } as const;
