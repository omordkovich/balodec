"use client";

import { useLinkStatus } from "next/link";
import { createPortal } from "react-dom";
import { DEFAULT_LOCALE, isLocale } from "@/domain/i18n";
import { UI_MESSAGES } from "@/ui/i18n/ui-messages";
import { LoadingIndicator } from "./LoadingIndicator";

// Gehört als Kind in einen <Link>. Wartet der Seitenwechsel, erscheint nach kurzer
// Verzögerung (CSS) eine Vollbild-Ladeanzeige. Vorgeladene Seiten wechseln sofort,
// dann bleibt die Anzeige unsichtbar. Die ausgelieferten Seiten selbst enthalten
// keine Ladeanzeige - der Inhalt steht für Suchmaschinen und KI direkt im HTML.
export function NavigationPending() {
  const { pending } = useLinkStatus();
  if (!pending) return null;
  // Erst nach einem Klick gerendert, daher ist document verfügbar; die Sprache steht in <html lang>.
  const lang = document.documentElement.lang;
  const locale = isLocale(lang) ? lang : DEFAULT_LOCALE;
  return createPortal(
    <div className="loading-overlay fixed inset-0 z-50 flex items-center justify-center bg-night/90 px-6 backdrop-blur-sm">
      <LoadingIndicator label={UI_MESSAGES[locale].loading} />
    </div>,
    document.body,
  );
}
