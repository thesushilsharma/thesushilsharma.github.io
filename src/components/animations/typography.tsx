"use client";

import { motion } from "motion/react";
import { useState } from "react";
import { cn } from "@/lib/utils";

interface TextRevealProps {
  children: string;
  className?: string;
}

const EASE_OUT = [0.23, 1, 0.32, 1] as const;

export const TextReveal = ({ children, className }: TextRevealProps) => {
  const [hover, setHover] = useState(false);

  return (
    // biome-ignore lint/a11y/noStaticElementInteractions: Purely decorative character hover flourish nested inside interactive anchors.
    <span
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      className={cn(
        "relative inline-block overflow-hidden whitespace-pre",
        className,
      )}
    >
      <span className="block overflow-hidden">
        {children.split("").map((char, i) => (
          <motion.span
            initial={{ y: 0 }}
            animate={{ y: hover ? "-100%" : "0%" }}
            transition={{ duration: 0.28, delay: i * 0.012, ease: EASE_OUT }}
            key={`${i}-${char}`}
            className="inline-block"
          >
            {char}
          </motion.span>
        ))}
      </span>
      <span
        className="pointer-events-none absolute top-0 left-0 block overflow-hidden"
        aria-hidden="true"
      >
        {children.split("").map((char, i) => (
          <motion.span
            initial={{ y: "100%" }}
            animate={{ y: hover ? "0%" : "100%" }}
            transition={{ duration: 0.28, delay: i * 0.012, ease: EASE_OUT }}
            key={`${i}-${char}`}
            className="inline-block"
          >
            {char}
          </motion.span>
        ))}
      </span>
    </span>
  );
};
