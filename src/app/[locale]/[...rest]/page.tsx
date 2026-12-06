import { notFound } from "next/navigation";

// Fängt alle unbekannten Pfade innerhalb einer Sprache ab → 404.
export default function CatchAll() {
  notFound();
}
