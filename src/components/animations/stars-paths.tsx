import type { CSSProperties } from "react";

const pseudoRandom = (seed: number) => {
  const x = Math.sin(seed * 12.9898 + 78.233) * 43758.5453;
  return x - Math.floor(x);
};

// Deterministic neural-network constellation to prevent SSR hydration mismatches
const NODES = Array.from({ length: 42 }, (_, i) => ({
  x: Math.round(pseudoRandom(i * 3 + 1) * 8000) / 10,
  y: Math.round(pseudoRandom(i * 3 + 2) * 6000) / 10,
  id: `node-${i}`,
}));

const CONNECTIONS = (() => {
  const result: Array<{ id: string; d: string; delay: number }> = [];
  for (let i = 0; i < NODES.length; i++) {
    for (let j = i + 1; j < NODES.length; j++) {
      const a = NODES[i];
      const b = NODES[j];
      const distance = Math.hypot(a.x - b.x, a.y - b.y);
      if (distance < 120 && pseudoRandom(i * 100 + j) > 0.55) {
        result.push({
          id: `conn-${i}-${j}`,
          d: `M${a.x},${a.y} L${b.x},${b.y}`,
          delay: pseudoRandom(i * 31 + j * 17) * 8,
        });
      }
    }
  }
  return result;
})();

// Cap ambient motion to a small, evenly distributed subset of connections
const PULSING_CONNECTIONS = new Set(
  CONNECTIONS.filter((_, i) => i % 3 === 0)
    .slice(0, 16)
    .map((conn) => conn.id),
);

export function StarsPaths() {
  return (
    <svg
      className="pointer-events-none absolute inset-0 size-full opacity-15"
      viewBox="0 0 800 600"
      aria-hidden="true"
    >
      {CONNECTIONS.map((conn) => {
        const pulsing = PULSING_CONNECTIONS.has(conn.id);
        return (
          <path
            key={conn.id}
            d={conn.d}
            stroke="currentColor"
            className={
              pulsing
                ? "animate-ambient-pulse text-primary/35"
                : "text-primary/35"
            }
            strokeWidth="1"
            fill="none"
            opacity={pulsing ? undefined : 0.35}
            style={
              pulsing
                ? ({ animationDelay: `${-conn.delay}s` } as CSSProperties)
                : undefined
            }
          />
        );
      })}
      {NODES.map((node) => (
        <circle
          key={node.id}
          cx={node.x}
          cy={node.y}
          r="2"
          fill="currentColor"
          opacity="0.35"
        />
      ))}
    </svg>
  );
}
