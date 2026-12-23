"use client";

import { Briefcase, Code, Database, Globe, Server } from "lucide-react";
import {
  type MotionValue,
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "motion/react";
import { useRef } from "react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { workData } from "@/config/site";
import { cn } from "@/lib/utils";

function useParallax(value: MotionValue<number>, distance: number) {
  return useTransform(
    value,
    [0, 1],
    distance === 0
      ? ["translate3d(0, 0, 0)", "translate3d(0, 0, 0)"]
      : [
          `translate3d(0, -${distance}px, 0)`,
          `translate3d(0, ${distance}px, 0)`,
        ],
  );
}

function JobItem({ job, index }: { job: (typeof workData)[0]; index: number }) {
  const ref = useRef<HTMLElement>(null);
  const shouldReduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const transform = useParallax(scrollYProgress, shouldReduceMotion ? 0 : 16);
  const opacity = useTransform(
    scrollYProgress,
    [0, 0.22, 0.82, 1],
    shouldReduceMotion ? [1, 1, 1, 1] : [0.2, 1, 1, 0.2],
  );
  const scale = useTransform(
    scrollYProgress,
    [0, 0.22, 0.82, 1],
    shouldReduceMotion ? [1, 1, 1, 1] : [0.96, 1, 1, 0.96],
  );

  const isEven = index % 2 === 0;

  let Icon = Briefcase;
  if (job.title.toLowerCase().includes("engineer")) Icon = Code;
  if (job.title.toLowerCase().includes("support")) Icon = Server;
  if (job.description.toLowerCase().includes("database")) Icon = Database;
  if (job.description.toLowerCase().includes("web")) Icon = Globe;

  return (
    <article
      ref={ref}
      className={cn(
        "relative flex flex-col items-center gap-8 py-12 md:flex-row",
        isEven && "md:flex-row-reverse",
      )}
    >
      {/* Timeline Node */}
      <div className="absolute left-8 z-20 flex -translate-x-1/2 items-center justify-center md:left-1/2">
        <motion.div
          style={{ scale, opacity }}
          className="relative size-4 rounded-full border-2 border-primary bg-background shadow-sm ring-4 ring-primary/10"
        >
          {index === 0 && (
            <span
              className="absolute -inset-2 rounded-full border border-primary/35 motion-safe:animate-ping"
              aria-hidden="true"
            />
          )}
        </motion.div>
      </div>

      {/* Date / Meta Column */}
      <div
        className={cn(
          "hidden w-1/2 items-center px-8 md:flex",
          isEven ? "justify-start" : "justify-end",
        )}
      >
        <div
          className={cn(
            "flex items-center gap-2 font-mono text-xs tabular-nums text-muted-foreground",
            isEven && "flex-row-reverse text-right",
          )}
        >
          <span className="rounded-md border border-border bg-secondary/60 px-2.5 py-1">
            {job.duration}
          </span>
          <span className="h-px w-8 bg-border" aria-hidden="true" />
        </div>
      </div>

      {/* Content Card */}
      <div className="w-full pl-16 md:w-1/2 md:px-8">
        <motion.div style={{ transform }}>
          <Card className="relative overflow-hidden border-border/60 bg-card/85 backdrop-blur-sm transition-[border-color,box-shadow] duration-200 ease-[var(--ease-out)] [@media(hover:hover)_and_(pointer:fine)]:hover:border-primary/30 [@media(hover:hover)_and_(pointer:fine)]:hover:shadow-lg [@media(hover:hover)_and_(pointer:fine)]:hover:shadow-primary/5">
            <CardHeader className="gap-2 pb-2">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <Badge
                  variant="outline"
                  className="max-w-full w-fit whitespace-normal text-left border-primary/20 text-primary"
                >
                  {job.company}
                </Badge>
                <span className="font-mono text-xs tabular-nums text-muted-foreground md:hidden">
                  {job.duration}
                </span>
              </div>
              <CardTitle className="flex items-center gap-2 text-lg font-semibold tracking-tight">
                <Icon
                  className="size-4 shrink-0 text-primary"
                  aria-hidden="true"
                />
                {job.title}
              </CardTitle>
            </CardHeader>

            <CardContent className="text-sm leading-relaxed text-muted-foreground">
              <p>{job.description}</p>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </article>
  );
}

export function WorkExperienceSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start center", "end center"],
  });

  const scaleY = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 32,
    restDelta: 0.001,
  });

  return (
    <section
      id="work-experience"
      className="relative w-full overflow-hidden bg-background/50 py-20"
      ref={containerRef}
    >
      <div className="container relative z-10 mx-auto px-4 md:px-6">
        <div className="mb-14 flex flex-col items-center gap-3 text-center">
          <Badge
            variant="outline"
            className="rounded-full border-primary/20 bg-primary/5 px-3 py-1 text-xs font-medium text-primary"
          >
            Career Path
          </Badge>
          <h2 className="font-headline text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
            Professional Journey
          </h2>
          <p className="max-w-[65ch] text-base leading-relaxed text-muted-foreground md:text-lg">
            A timeline of my roles building web applications, APIs, and
            blockchain solutions.
          </p>
        </div>

        <div className="relative mx-auto max-w-4xl">
          {/* Static Background Track */}
          <div
            className="absolute top-0 bottom-0 left-8 w-0.5 -translate-x-1/2 bg-border md:left-1/2"
            aria-hidden="true"
          />

          {/* Scroll Progress Fill */}
          <motion.div
            className="absolute top-0 bottom-0 left-8 w-0.5 -translate-x-1/2 origin-top bg-gradient-to-b from-primary via-chart-1 to-chart-3 md:left-1/2"
            style={{ scaleY }}
            aria-hidden="true"
          />

          <div className="flex flex-col">
            {workData.map((job, index) => (
              <JobItem
                key={`${job.company}-${job.duration}`}
                job={job}
                index={index}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
