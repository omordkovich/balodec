import type { ReactNode } from "react";

export default function ContentLayout({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-svh flex-1 flex-col bg-[radial-gradient(120%_60%_at_50%_0%,var(--color-deep)_0%,var(--color-night)_70%)]">
      {children}
    </div>
  );
}
