"use client";

import { ArrowRight } from "lucide-react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
  type Variants,
} from "motion/react";
import Link from "next/link";
import { useRef } from "react";
import { socialLinks } from "@/config/site";
import { GeometricPaths } from "./animations/geometric-paths";
import CodeBlock from "./code-block";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { GlitchText } from "./ui/glitch-text";

const EASE_OUT = [0.23, 1, 0.32, 1] as const;

// Deterministic seeded particle positions to prevent SSR hydration mismatches
const PARTICLES = Array.from({ length: 14 }, (_, i) => {
  const seed = (i + 1) * 9301;
  const r = (offset: number) => (Math.sin(seed + offset) + 1) / 2;
  return {
    id: i,
    width: Math.round(r(1) * 90 + 50),
    height: Math.round(r(2) * 90 + 50),
    left: `${Math.round(r(3) * 90)}%`,
    top: `${Math.round(r(4) * 90)}%`,
    driftX: Math.round((r(5) - 0.5) * 48),
    driftY: Math.round((r(6) - 0.5) * 48),
    duration: Math.round(r(7) * 14 + 14),
  };
});

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const shouldReduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const y = useTransform(
    scrollYProgress,
    [0, 1],
    [0, shouldReduceMotion ? 0 : 120],
  );
  const opacity = useTransform(
    scrollYProgress,
    [0, 0.65],
    [1, shouldReduceMotion ? 1 : 0],
  );

  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.06,
        delayChildren: 0.05,
      },
    },
  };

  const itemVariants: Variants = {
    hidden: { y: shouldReduceMotion ? 0 : 16, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.45, ease: EASE_OUT },
    },
  };

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="relative min-h-svh w-full overflow-hidden pt-20"
    >
      <GeometricPaths />

      {/* Ambient radial glow */}
      <div
        className="pointer-events-none absolute inset-0 -z-20 bg-background bg-[radial-gradient(ellipse_80%_75%_at_50%_-20%,oklch(0.65_0.12_275/0.18),transparent)]"
        aria-hidden="true"
      />

      {/* Ambient drifting particles (disabled under reduced motion) */}
      <div
        className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
        aria-hidden="true"
      >
        {PARTICLES.map((particle) => (
          <motion.div
            key={particle.id}
            className="absolute rounded-full bg-primary/5"
            style={{
              width: particle.width,
              height: particle.height,
              left: particle.left,
              top: particle.top,
            }}
            animate={
              shouldReduceMotion
                ? undefined
                : {
                    x: [0, particle.driftX, 0],
                    y: [0, particle.driftY, 0],
                  }
            }
            transition={{
              duration: particle.duration,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        ))}
      </div>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        style={{ y, opacity }}
        className="container mx-auto grid min-h-[calc(100svh-5rem)] grid-cols-1 items-center gap-12 px-4 md:grid-cols-2 md:px-6"
      >
        <div className="flex flex-col items-center text-center md:items-start md:text-left">
          <motion.div variants={itemVariants} className="mb-5">
            <Badge
              variant="outline"
              className="rounded-full border-primary/25 bg-primary/5 px-3.5 py-1 text-xs font-medium text-primary"
            >
              <span
                className="size-1.5 rounded-full bg-primary motion-safe:animate-pulse"
                aria-hidden="true"
              />
              Open to New Opportunities
            </Badge>
          </motion.div>

          <motion.h1
            variants={itemVariants}
            className="relative font-headline text-4xl leading-[1.06] font-bold tracking-tight text-foreground sm:text-5xl md:text-6xl lg:text-7xl"
          >
            <GlitchText text="Versatile Full-Stack Developer" />
          </motion.h1>

          <motion.p
            variants={itemVariants}
            className="mt-5 max-w-[60ch] text-base leading-relaxed text-muted-foreground md:text-lg"
          >
            Crafting high-performance web applications and decentralized
            solutions with a focus on user experience and robust architecture.
          </motion.p>

          <motion.div
            variants={itemVariants}
            className="mt-7 flex flex-col gap-3 sm:flex-row"
          >
            <Button
              size="lg"
              className="group"
              nativeButton={false}
              render={<Link href="#projects" />}
            >
              View My Work
              <ArrowRight
                data-icon="inline-end"
                className="transition-transform duration-150 ease-[var(--ease-out)] [@media(hover:hover)_and_(pointer:fine)]:group-hover:translate-x-1"
              />
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="bg-background/60 backdrop-blur-sm"
              nativeButton={false}
              render={<Link href="#contact" />}
            >
              Contact Me
            </Button>
          </motion.div>

          <motion.div
            variants={itemVariants}
            className="mt-8 flex items-center gap-2"
          >
            {socialLinks.map((social) => (
              <Button
                key={social._id}
                variant="ghost"
                size="icon"
                className="rounded-full text-muted-foreground hover:text-primary"
                nativeButton={false}
                render={
                  // biome-ignore lint/a11y/useAnchorContent: Base UI injects Button children into the rendered anchor.
                  <a
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.platform}
                  />
                }
              >
                <social.icon aria-hidden="true" />
              </Button>
            ))}
          </motion.div>
        </div>

        <motion.div
          className="relative hidden md:block"
          initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 20, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.16, ease: EASE_OUT }}
        >
          <CodeBlock />
        </motion.div>
      </motion.div>
    </section>
  );
}
