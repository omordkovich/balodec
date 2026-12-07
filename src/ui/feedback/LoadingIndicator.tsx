import { Mark } from "@/ui/brand/Mark";

type LoadingIndicatorProps = {
  /** Text unter der Bildmarke, ohne Punkte - die werden animiert angehängt. */
  label?: string;
  className?: string;
};

// Ladeanzeige: Bildmarke mit Taube, darunter „Loading" mit Punkten . → .. → ... (Animation in globals.css).
export function LoadingIndicator({ label = "Loading", className }: LoadingIndicatorProps) {
  return (
    <div
      role="status"
      aria-live="polite"
      className={`flex flex-col items-center justify-center gap-6 ${className ?? ""}`}
    >
      <Mark className="size-16 text-sky-300 sm:size-20" />
      <p className="text-base font-light tracking-[0.15em] text-sky-200/80">
        {label}
        <span aria-hidden="true" className="loading-dots">
          <span>.</span>
          <span>.</span>
          <span>.</span>
        </span>
      </p>
    </div>
  );
}
