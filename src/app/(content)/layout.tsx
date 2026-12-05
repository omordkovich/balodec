import type { ReactNode } from "react";
import { getCopyrightYear } from "@/application/clock";
import { getSiteProfile } from "@/application/site";
import { SiteFooter } from "@/ui/layout/SiteFooter";

export default async function ContentLayout({ children }: { children: ReactNode }) {
  const site = getSiteProfile();
  const year = await getCopyrightYear();

  return (
    <div className="relative flex min-h-svh flex-1 flex-col bg-[radial-gradient(120%_60%_at_50%_0%,var(--color-deep)_0%,var(--color-night)_70%)]">
      {children}
      <SiteFooter siteName={site.name} links={site.footerLinks} year={year} />
    </div>
  );
}
