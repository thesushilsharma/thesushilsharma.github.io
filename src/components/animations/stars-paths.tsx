"use client";

import { motion, useReducedMotion } from "motion/react";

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

export function StarsPaths() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <svg
      className="pointer-events-none absolute inset-0 size-full opacity-15"
      viewBox="0 0 800 600"
      aria-hidden="true"
    >
      {CONNECTIONS.map((conn) => (
        <motion.path
          key={conn.id}
          d={conn.d}
          stroke="currentColor"
          className="text-primary/35"
          strokeWidth="1"
          fill="none"
          initial={{
            pathLength: shouldReduceMotion ? 1 : 0,
            opacity: shouldReduceMotion ? 0.35 : 0,
          }}
          animate={
            shouldReduceMotion
              ? undefined
              : {
                  pathLength: [0, 1, 0],
                  opacity: [0, 0.7, 0],
                }
          }
          transition={{
            duration: 7,
            delay: conn.delay,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      ))}
      {NODES.map((node) => (
        <motion.circle
          key={node.id}
          cx={node.x}
          cy={node.y}
          r="2"
          fill="currentColor"
          initial={{ opacity: 0.35 }}
          animate={
            shouldReduceMotion
              ? undefined
              : {
                  opacity: [0.25, 0.75, 0.25],
                }
          }
          transition={{
            duration: 4.5,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      ))}
    </svg>
  );
}
