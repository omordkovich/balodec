import "server-only";

import { cacheLife } from "next/cache";

/** Aktuelles Jahr für den Copyright-Hinweis; wird täglich neu berechnet. */
export async function getCopyrightYear(): Promise<number> {
  "use cache";
  cacheLife("days");
  return new Date().getFullYear();
}
