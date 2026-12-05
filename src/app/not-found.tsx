import Link from "next/link";
import { Logo } from "@/ui/brand/Logo";
import { SkyScene } from "@/ui/scene/SkyScene";

export default function NotFound() {
  return (
    <main className="relative flex min-h-svh flex-1 flex-col items-center justify-center px-6 text-center">
      <SkyScene />
      <div className="relative z-10 flex flex-col items-center">
        <Logo className="h-20 w-20 opacity-80" />
        <h1 className="mt-6 font-display text-4xl font-semibold">Hier ist die Taube davongeflogen.</h1>
        <p className="mt-3 text-dove/70">Die gesuchte Seite gibt es nicht.</p>
        <Link
          href="/"
          className="mt-8 rounded-full border border-gold-light/40 px-6 py-2 text-gold-light transition-colors hover:bg-gold-light/10"
        >
          Zur Startseite
        </Link>
      </div>
    </main>
  );
}
