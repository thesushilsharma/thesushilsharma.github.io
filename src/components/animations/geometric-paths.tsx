"use client";

import { motion, useReducedMotion } from "motion/react";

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

export function GeometricPaths() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <svg
      className="pointer-events-none absolute inset-0 size-full opacity-15"
      viewBox="0 0 800 480"
      aria-hidden="true"
    >
      {GRID_PATHS.map((path) => (
        <motion.path
          key={path.id}
          d={path.d}
          fill="none"
          stroke="currentColor"
          strokeWidth="1"
          initial={{
            pathLength: shouldReduceMotion ? 1 : 0,
            opacity: shouldReduceMotion ? 0.25 : 0,
          }}
          animate={
            shouldReduceMotion
              ? undefined
              : {
                  pathLength: [0, 1, 0],
                  opacity: [0, 0.55, 0],
                }
          }
          transition={{
            duration: 9,
            delay: path.delay,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      ))}
    </svg>
  );
}
