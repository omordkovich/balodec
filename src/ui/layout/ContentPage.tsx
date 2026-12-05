import Link from "next/link";
import type { ReactNode } from "react";
import { Logo } from "@/ui/brand/Logo";

type ContentPageProps = {
  title: string;
  children: ReactNode;
};

// Gemeinsamer Rahmen für Textseiten (Über uns, Impressum, Datenschutz).
export function ContentPage({ title, children }: ContentPageProps) {
  return (
    <main className="relative z-10 mx-auto w-full max-w-3xl flex-1 px-6 py-10 sm:py-16">
      <Link
        href="/"
        className="group inline-flex items-center gap-3 rounded text-dove/70 transition-colors hover:text-dove focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-light/60"
      >
        <Logo className="h-9 w-9 transition-transform group-hover:-translate-y-0.5" />
        <span className="font-display text-lg uppercase tracking-[0.25em]">Balodec</span>
      </Link>

      <article className="mt-10 rounded-2xl border border-white/10 bg-white/[0.04] p-6 shadow-2xl shadow-black/30 backdrop-blur-sm sm:p-10">
        <h1 className="font-display text-4xl font-semibold text-gold-light sm:text-5xl">{title}</h1>
        <div className="prose-balodec mt-8">{children}</div>
      </article>
    </main>
  );
}
