import { useId } from "react";
import { WORDMARK_PATHS, WORDMARK_VIEWBOX } from "./brand-paths";

type WordmarkProps = {
  className?: string;
  /** Zugänglicher Name; leer lassen, wenn daneben schon Text steht. */
  title?: string;
};

// BALODEC-Schriftzug (Original-SVG aus design/) in hellblauem Verlauf.
export function Wordmark({ className, title }: WordmarkProps) {
  const gradientId = useId();
  return (
    <svg
      viewBox={WORDMARK_VIEWBOX}
      className={className}
      role={title ? "img" : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : true}
    >
      <defs>
        <linearGradient id={gradientId} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="var(--color-sky-200)" />
          <stop offset="0.55" stopColor="var(--color-sky-300)" />
          <stop offset="1" stopColor="var(--color-sky-400)" />
        </linearGradient>
      </defs>
      <g fill={`url(#${gradientId})`}>
        {WORDMARK_PATHS.map((p, i) => (
          <path
            key={i}
            d={p.d}
            transform={p.transform}
            fillRule={p.evenOdd ? "evenodd" : undefined}
          />
        ))}
      </g>
    </svg>
  );
}
