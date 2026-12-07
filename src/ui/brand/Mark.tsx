import { MARK_PATHS, MARK_VIEWBOX } from "./brand-paths";

type MarkProps = {
  className?: string;
  /** Alternativtext. Ohne alt gilt die Marke als Dekoration und wird von Screenreadern übersprungen. */
  alt?: string;
};

// BALODEC-Bildmarke (O mit Taube) aus design/, eingefärbt über currentColor.
export function Mark({ className, alt }: MarkProps) {
  const a11y = alt ? { role: "img", "aria-label": alt } : { "aria-hidden": true };
  return (
    <svg viewBox={MARK_VIEWBOX} className={className} fill="currentColor" {...a11y}>
      {alt && <title>{alt}</title>}
      {MARK_PATHS.map((p, i) => (
        <path key={i} d={p.d} transform={p.transform} fillRule={p.evenOdd ? "evenodd" : undefined} />
      ))}
    </svg>
  );
}
