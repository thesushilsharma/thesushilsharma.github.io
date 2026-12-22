"use client";

import { motion } from "motion/react";
import { techStack } from "@/config/site";
import { AnimatedSection } from "./animations/animated-section";
import { StarsPaths } from "./animations/stars-paths";
import RadialOrbital from "./radial-orbital-tech-stack";
import { Badge } from "./ui/badge";

const EASE_OUT = [0.23, 1, 0.32, 1] as const;

export function TechStackSection() {
  return (
    <AnimatedSection id="tech-stack" className="relative overflow-hidden py-12">
      <StarsPaths />
      <div className="relative z-10">
        <motion.div
          className="flex flex-col items-center gap-6 text-center"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45, ease: EASE_OUT }}
        >
          <div className="flex flex-col items-center gap-3">
            <Badge
              variant="outline"
              className="rounded-full border-primary/20 bg-primary/5 px-3 py-1 text-xs font-medium text-primary"
            >
              Technologies
            </Badge>
            <h2 className="font-headline text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
              My Tech Stack
            </h2>
          </div>
          <p className="max-w-[60ch] text-base leading-relaxed text-muted-foreground md:text-lg">
            I work with a carefully selected set of modern technologies to build
            scalable, performant, and maintainable applications.
          </p>
          <div className="w-full pt-2">
            <RadialOrbital items={techStack} />
          </div>
        </motion.div>
      </div>
    </AnimatedSection>
  );
}
