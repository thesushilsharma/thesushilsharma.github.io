import type { CSSProperties } from "react";

const GRID_SIZE = 40;

// Deterministic seeded geometric grid paths to prevent SSR hydration mismatches
const GRID_PATHS = (() => {
  const result: Array<{ id: string; d: string; delay: number }> = [];
  for (let x = 0; x < 20; x++) {
    for (let y = 0; y < 12; y++) {
      const hash = Math.sin((x + 1) * 12.9898 + (y + 1) * 78.233) * 43758.5453;
      const rand = hash - Math.floor(hash);
      if (rand > 0.72) {
        result.push({
          id: `grid-${x}-${y}`,
          d: `M${x * GRID_SIZE},${y * GRID_SIZE} L${(x + 1) * GRID_SIZE},${y * GRID_SIZE} L${(x + 1) * GRID_SIZE},${(y + 1) * GRID_SIZE} L${x * GRID_SIZE},${(y + 1) * GRID_SIZE} Z`,
          delay: (rand - 0.72) * 16,
        });
      }
    }
  }
  return result;
})();

// Cap ambient motion to a small, evenly distributed subset of paths
const PULSING_PATHS = new Set(
  GRID_PATHS.filter((_, i) => i % 5 === 0)
    .slice(0, 12)
    .map((path) => path.id),
);

export function GeometricPaths() {
  return (
    <svg
      className="pointer-events-none absolute inset-0 size-full opacity-15"
      viewBox="0 0 800 480"
      aria-hidden="true"
    >
      {GRID_PATHS.map((path) => {
        const pulsing = PULSING_PATHS.has(path.id);
        return (
          <path
            key={path.id}
            d={path.d}
            fill="none"
            stroke="currentColor"
            strokeWidth="1"
            opacity={pulsing ? undefined : 0.25}
            className={pulsing ? "animate-ambient-pulse" : undefined}
            style={
              pulsing
                ? ({
                    animationDelay: `${-path.delay}s`,
                  } as CSSProperties)
                : undefined
            }
          />
        );
      })}
    </svg>
  );
}
