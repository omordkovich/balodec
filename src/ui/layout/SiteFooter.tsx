import Link from "next/link";
import type { NavLink } from "@/domain/site";

type SiteFooterProps = {
  siteName: string;
  links: NavLink[];
  year: number;
};

export function SiteFooter({ siteName, links, year }: SiteFooterProps) {
  return (
    <footer className="relative z-10 px-6 pb-6 pt-4 text-sm text-dove/60">
      <nav
        aria-label="Rechtliches und Informationen"
        className="mx-auto flex max-w-3xl flex-wrap items-center justify-center gap-x-6 gap-y-2"
      >
        <span>
          © {year} {siteName}
        </span>
        {links.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className="rounded transition-colors hover:text-gold-light focus-visible:text-gold-light focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-light/60"
          >
            {link.label}
          </Link>
        ))}
      </nav>
    </footer>
  );
}
