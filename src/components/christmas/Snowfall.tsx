import { useMemo, type CSSProperties } from "react";

// Same "random" layout on every render, so flakes never jump around
const seeded = (index: number, salt: number) => {
  const x = Math.sin(index * 9301 + salt * 49297) * 233280;
  return x - Math.floor(x);
};

export default function Snowfall({
  count = 36,
  onLight = false,
}: {
  count?: number;
  /** Adds a soft outline so flakes stay visible on light backgrounds */
  onLight?: boolean;
}) {
  const flakes = useMemo(
    () =>
      Array.from({ length: count }, (_, i) => ({
        left: seeded(i, 1) * 100,
        size: 2.5 + seeded(i, 2) * 5.5,
        duration: 9 + seeded(i, 3) * 11,
        delay: -seeded(i, 4) * 20,
        drift: (seeded(i, 5) - 0.5) * 70,
        opacity: 0.35 + seeded(i, 6) * 0.55,
      })),
    [count],
  );

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      {flakes.map((flake, i) => (
        <span
          key={i}
          className={onLight ? "vt-snowflake vt-snowflake-light" : "vt-snowflake"}
          style={
            {
              left: `${flake.left}%`,
              width: flake.size,
              height: flake.size,
              opacity: flake.opacity,
              animationDuration: `${flake.duration}s`,
              animationDelay: `${flake.delay}s`,
              "--drift": `${flake.drift}px`,
            } as CSSProperties
          }
        />
      ))}
    </div>
  );
}
