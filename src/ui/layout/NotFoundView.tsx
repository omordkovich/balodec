import Link from "next/link";
import { NavigationPending } from "@/ui/feedback/NavigationPending";
import { LOCALES } from "@/domain/i18n";
import { Wordmark } from "@/ui/brand/Wordmark";
import { UI_MESSAGES } from "@/ui/i18n/ui-messages";

// 404-Ansicht. Die Sprache ist hier nicht bekannt, daher zweisprachig.
export function NotFoundView() {
  return (
    <main className="flex min-h-svh flex-1 flex-col items-center justify-center bg-[radial-gradient(90%_70%_at_50%_45%,var(--color-deep)_0%,var(--color-night)_75%)] px-6 text-center">
      <Wordmark alt={UI_MESSAGES.de.wordmarkAlt} className="h-auto w-full max-w-sm" />
      {LOCALES.map((locale, i) => {
        const t = UI_MESSAGES[locale];
        const Heading = i === 0 ? "h1" : "p";
        return (
          <div key={locale} lang={locale} className="mt-10 first-of-type:mt-12">
            <Heading className="text-2xl font-semibold text-sky-200">{t.notFoundTitle}</Heading>
            <p className="mt-2 text-sky-100/70">{t.notFoundText}</p>
          </div>
        );
      })}
      <Link
        href="/"
        className="mt-10 rounded-full border border-sky-300/40 px-6 py-2 text-sky-200 hover:bg-sky-300/10"
      >
        {UI_MESSAGES.de.backHome} · {UI_MESSAGES.en.backHome}
        <NavigationPending />
      </Link>
    </main>
  );
}
