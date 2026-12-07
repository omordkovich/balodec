import Link from "next/link";
import type { ReactNode } from "react";
import { Wordmark } from "@/ui/brand/Wordmark";
import { NavigationPending } from "@/ui/feedback/NavigationPending";

type ContentPageProps = {
  title: string;
  homeLinkLabel: string;
  wordmarkAlt: string;
  children: ReactNode;
};

// Gemeinsamer Rahmen für Textseiten (Über uns, Projekte, Impressum, Datenschutz).
export function ContentPage({ title, homeLinkLabel, wordmarkAlt, children }: ContentPageProps) {
  return (
    <>
      <header className="mx-auto flex w-full max-w-3xl justify-center px-6 pt-10 sm:pt-16">
        <Link
          href="/"
          title={homeLinkLabel}
          className="inline-block rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-300/60"
        >
          <Wordmark alt={wordmarkAlt} className="h-6 w-auto opacity-90 hover:opacity-100" />
          <NavigationPending />
        </Link>
      </header>

      <main className="mx-auto w-full max-w-3xl flex-1 px-6 pb-10 sm:pb-16">
        <article className="mt-12">
          <h1 className="text-3xl font-semibold break-words hyphens-auto text-sky-200 sm:text-4xl">
            {title}
          </h1>
          <div className="prose-balodec mt-8">{children}</div>
        </article>
      </main>
    </>
  );
}
