import { notFound } from "next/navigation";
import { isLocale, LOCALES, type Locale } from "@/domain/i18n";

/** Gültige Sprache aus den Routenparametern – sonst 404. */
export async function resolveLocale(params: Promise<{ locale: string }>): Promise<Locale> {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  return locale;
}

export function localeStaticParams() {
  return LOCALES.map((locale) => ({ locale }));
}
