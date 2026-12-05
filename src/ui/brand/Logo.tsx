import { useId } from "react";
import { DOVE_BODY, DOVE_EYE, DOVE_WING, LOGO_VIEWBOX, RING } from "./logo-paths";

type LogoProps = {
  className?: string;
  /** Zugänglicher Name; leer lassen, wenn das Logo rein dekorativ ist. */
  title?: string;
};

export function Logo({ className, title }: LogoProps) {
  const gradientId = useId();
  return (
    <svg
      viewBox={LOGO_VIEWBOX}
      className={className}
      role={title ? "img" : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : true}
    >
      <defs>
        <linearGradient id={gradientId} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="var(--color-gold-light)" />
          <stop offset="1" stopColor="var(--color-gold-deep)" />
        </linearGradient>
      </defs>
      <circle
        cx={RING.cx}
        cy={RING.cy}
        r={RING.r}
        fill="none"
        stroke={`url(#${gradientId})`}
        strokeWidth={RING.strokeWidth}
      />
      <path d={DOVE_BODY} fill="var(--color-dove)" />
      <path d={DOVE_WING} fill="var(--color-dove)" />
      <circle cx={DOVE_EYE.cx} cy={DOVE_EYE.cy} r={DOVE_EYE.r} fill="var(--color-night)" />
    </svg>
  );
}
