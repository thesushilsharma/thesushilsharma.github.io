"use client";

import { type HTMLMotionProps, motion } from "motion/react";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface AnimatedSectionProps extends HTMLMotionProps<"section"> {
  children: ReactNode;
}

const EASE_OUT = [0.23, 1, 0.32, 1] as const;

export function AnimatedSection({
  children,
  className,
  ...props
}: AnimatedSectionProps) {
  return (
    <motion.section
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.42, ease: EASE_OUT }}
      className={cn("container mx-auto px-4 py-12 md:px-6 md:py-16", className)}
      {...props}
    >
      {children}
    </motion.section>
  );
}
