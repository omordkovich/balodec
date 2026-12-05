import { MARK_PATHS, MARK_VIEWBOX, WORDMARK_PATHS, WORDMARK_VIEWBOX, type BrandPath } from "./brand-paths";

// SVG-Markup als String, z. B. für generierte Bilder (OpenGraph, Icons),
// in denen keine React-Komponenten oder CSS-Variablen verfügbar sind.

const pathTags = (paths: BrandPath[]) =>
  paths
    .map(
      (p) =>
        `<path d="${p.d}"${p.transform ? ` transform="${p.transform}"` : ""}${
          p.evenOdd ? ' fill-rule="evenodd"' : ""
        }/>`,
    )
    .join("");

const toDataUrl = (svg: string) =>
  `data:image/svg+xml;base64,${Buffer.from(svg).toString("base64")}`;

export function wordmarkDataUrl(fill: string): string {
  return toDataUrl(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${WORDMARK_VIEWBOX}"><g fill="${fill}">${pathTags(WORDMARK_PATHS)}</g></svg>`,
  );
}

export function markDataUrl(fill: string): string {
  return toDataUrl(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${MARK_VIEWBOX}"><g fill="${fill}">${pathTags(MARK_PATHS)}</g></svg>`,
  );
}

/** Seitenverhältnis (Breite / Höhe) des Schriftzugs. */
export const WORDMARK_ASPECT = (() => {
  const [, , w, h] = WORDMARK_VIEWBOX.split(/\s+/).map(Number);
  return w / h;
})();
