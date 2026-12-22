"use client";

import { cn } from "@/lib/utils";

interface GlitchTextProps {
  text: string;
  className?: string;
}

export function GlitchText({ text, className }: GlitchTextProps) {
  return (
    <span className={cn("relative inline-block", className)}>
      <span
        className="pointer-events-none absolute top-0 left-0 -z-10 select-none text-primary/15 translate-x-[-1.5px] translate-y-[1.5px] motion-safe:animate-pulse"
        aria-hidden="true"
      >
        {text}
      </span>
      <span
        className="pointer-events-none absolute top-0 left-0 -z-10 select-none text-primary/10 translate-x-[1.5px] translate-y-[-1.5px] motion-safe:animate-pulse motion-safe:[animation-delay:75ms]"
        aria-hidden="true"
      >
        {text}
      </span>
      <span className="relative z-10">{text}</span>
    </span>
  );
}
