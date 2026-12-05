import Link from "next/link";
import type { ReactNode } from "react";
import { Wordmark } from "@/ui/brand/Wordmark";

type ContentPageProps = {
  title: string;
  children: ReactNode;
};

// Gemeinsamer Rahmen für Textseiten (Über uns, Impressum, Datenschutz).
export function ContentPage({ title, children }: ContentPageProps) {
  return (
    <main className="mx-auto w-full max-w-3xl flex-1 px-6 py-10 sm:py-16">
      <Link
        href="/"
        aria-label="Zur Startseite"
        className="inline-block rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-300/60"
      >
        <Wordmark className="h-6 w-auto opacity-90 hover:opacity-100" />
      </Link>

      <article className="mt-10 rounded-2xl border border-sky-200/10 bg-white/[0.03] p-6 sm:p-10">
        <h1 className="text-3xl font-semibold text-sky-200 sm:text-4xl">{title}</h1>
        <div className="prose-balodec mt-8">{children}</div>
      </article>
    </main>
  );
}
