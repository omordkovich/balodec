import Link from "next/link";
import type { NavLink } from "@/domain/site";

type SiteFooterProps = {
  siteName: string;
  links: NavLink[];
  year: number;
};

export function SiteFooter({ siteName, links, year }: SiteFooterProps) {
  return (
    <footer className="px-6 pb-8 pt-4 text-sm text-sky-100/60">
      <nav
        aria-label="Rechtliches und Informationen"
        className="mx-auto flex max-w-3xl flex-wrap items-center justify-center gap-x-8 gap-y-2"
      >
        <span className="w-full text-center font-semibold tracking-[0.25em] text-sky-200/80 uppercase sm:w-auto">
          © {year} {siteName}
        </span>
        {links.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className="rounded hover:text-sky-200 focus-visible:text-sky-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-300/60"
          >
            {link.label}
          </Link>
        ))}
      </nav>
    </footer>
  );
}
