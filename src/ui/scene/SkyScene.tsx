// Dekorative Hintergrundszene: Nachthimmel mit Morgenlicht, Sternen und
// langsam ziehenden Wolken. Reines CSS/SVG, kein JavaScript.

const STARS = [
  [8, 12, 1.2], [17, 28, 0.8], [24, 8, 1], [33, 19, 0.7], [41, 6, 1.1],
  [52, 14, 0.8], [61, 4, 1], [68, 22, 0.7], [77, 10, 1.2], [86, 18, 0.8],
  [93, 7, 1], [12, 40, 0.7], [89, 36, 0.9], [5, 58, 0.8], [96, 52, 0.7],
  [28, 34, 0.6], [72, 31, 0.6], [47, 26, 0.5],
] as const;

export function SkyScene() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(120%_80%_at_50%_110%,var(--color-dawn)_0%,var(--color-dusk)_38%,var(--color-night)_78%)]" />

      <svg className="absolute inset-0 h-full w-full" preserveAspectRatio="none">
        {STARS.map(([x, y, r], i) => (
          <circle
            key={i}
            cx={`${x}%`}
            cy={`${y}%`}
            r={r}
            fill="var(--color-dove)"
            className="animate-twinkle"
            style={{ animationDelay: `${(i % 6) * 0.9}s` }}
          />
        ))}
      </svg>

      <div className="absolute left-1/2 top-1/2 h-[34rem] w-[34rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(243,217,139,0.22)_0%,rgba(243,217,139,0)_65%)]" />

      <div className="animate-drift absolute bottom-[14%] left-[-30%] h-24 w-[60%] rounded-full bg-white/[0.06] blur-2xl" />
      <div
        className="animate-drift absolute bottom-[6%] left-[-40%] h-32 w-[70%] rounded-full bg-white/[0.05] blur-3xl"
        style={{ animationDuration: "140s", animationDelay: "-60s" }}
      />
      <div
        className="animate-drift absolute top-[18%] left-[-25%] h-16 w-[40%] rounded-full bg-white/[0.04] blur-2xl"
        style={{ animationDuration: "180s", animationDelay: "-110s" }}
      />
    </div>
  );
}
