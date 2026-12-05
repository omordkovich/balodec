import { getCopyrightYear } from "@/application/clock";
import { getSiteProfile } from "@/application/site";
import { Logo } from "@/ui/brand/Logo";
import { SiteFooter } from "@/ui/layout/SiteFooter";
import { SkyScene } from "@/ui/scene/SkyScene";

export default async function HomePage() {
  const site = getSiteProfile();
  const year = await getCopyrightYear();

  return (
    <div className="relative flex min-h-svh flex-1 flex-col">
      <SkyScene />

      <main className="relative z-10 flex flex-1 flex-col items-center justify-center px-6 text-center">
        <div className="animate-float">
          <Logo className="animate-rise h-36 w-36 drop-shadow-[0_0_40px_rgba(243,217,139,0.25)] sm:h-44 sm:w-44" />
        </div>

        <h1
          className="animate-rise mt-8 font-display text-4xl font-semibold uppercase tracking-[0.32em] pl-[0.32em] text-dove sm:text-6xl"
          style={{ animationDelay: "150ms" }}
        >
          {site.name}
        </h1>

        <p
          className="animate-rise mt-4 font-display text-xl italic text-gold-light/90 sm:text-2xl"
          style={{ animationDelay: "300ms" }}
        >
          {site.slogan}
        </p>
      </main>

      <SiteFooter siteName={site.name} links={site.footerLinks} year={year} />
    </div>
  );
}
