import Link from "next/link";
import { Wordmark } from "@/ui/brand/Wordmark";

export default function NotFound() {
  return (
    <main className="flex min-h-svh flex-1 flex-col items-center justify-center bg-[radial-gradient(90%_70%_at_50%_45%,var(--color-deep)_0%,var(--color-night)_75%)] px-6 text-center">
      <Wordmark title="BALODEC" className="h-auto w-full max-w-sm" />
      <h1 className="mt-10 text-2xl font-semibold text-sky-200">Seite nicht gefunden</h1>
      <p className="mt-3 text-sky-100/70">Die gesuchte Seite gibt es leider nicht.</p>
      <Link
        href="/"
        className="mt-8 rounded-full border border-sky-300/40 px-6 py-2 text-sky-200 hover:bg-sky-300/10"
      >
        Zur Startseite
      </Link>
    </main>
  );
}
