import Link from "next/link";
import { NavigationPending } from "@/ui/feedback/NavigationPending";
import type { Locale } from "@/domain/i18n";
import { UI_MESSAGES } from "@/ui/i18n/ui-messages";

export type FooterLink = { href: string; label: string };

/** Link zur gleichen Seite in einer Sprache (absolute URL auf deren Domain). */
export type LanguageLink = { locale: Locale; href: string };

type SiteFooterProps = {
  locale: Locale;
  siteName: string;
  year: number;
  links: FooterLink[];
  languages: LanguageLink[];
};

const focusRing =
  "rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-300/60";

export function SiteFooter({ locale, siteName, year, links, languages }: SiteFooterProps) {
  const t = UI_MESSAGES[locale];

  return (
    <footer className="px-6 pb-8 pt-4 text-sm text-sky-100/60">
      <div className="mx-auto flex max-w-3xl flex-wrap items-center justify-center gap-x-8 gap-y-2">
        <Link
          href="/"
          className={`w-full text-center font-semibold tracking-[0.25em] text-sky-200/80 uppercase hover:text-sky-100 sm:w-auto ${focusRing}`}
        >
          © {year} {siteName}
          <NavigationPending />
        </Link>

        <nav aria-label={t.footerNavLabel} className="contents">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`hover:text-sky-200 focus-visible:text-sky-200 ${focusRing}`}
            >
              {link.label}
              <NavigationPending />
            </Link>
          ))}
        </nav>

        <nav aria-label={t.languageNavLabel} className="flex items-center gap-2">
          {languages.map((lang, i) => (
            <span key={lang.locale} className="flex items-center gap-2">
              {i > 0 && <span aria-hidden>|</span>}
              {lang.locale === locale ? (
                <span aria-current="true" className="font-semibold text-sky-200 uppercase">
                  {lang.locale}
                </span>
              ) : (
                <a
                  href={lang.href}
                  hrefLang={lang.locale}
                  lang={lang.locale}
                  title={t.languageNames[lang.locale]}
                  className={`uppercase hover:text-sky-200 ${focusRing}`}
                >
                  {lang.locale}
                </a>
              )}
            </span>
          ))}
        </nav>
      </div>
    </footer>
  );
}
