"use client";

import { ArrowRight, Link as LinkIcon, Pause, Play, Zap } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { TbCode } from "react-icons/tb";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/utils";

interface OrbitalItem extends TechItem {
  id: number;
  relatedIds: number[];
  status: "proficient" | "learning" | "mastered";
  level: number;
}

interface RadialOrbitalTechStackProps {
  items: TechItem[];
}

const EASE_OUT = [0.23, 1, 0.32, 1] as const;

// Deterministic proficiency levels per technology name
const TECH_LEVELS: Record<string, number> = {
  TypeScript: 94,
  React: 95,
  "Next.js": 93,
  "Node.js": 90,
  APIs: 92,
  Blockchain: 86,
  "C++": 84,
  PostgreSQL: 88,
  MongoDB: 85,
  Docker: 82,
  Vercel: 91,
  Cloudflare: 86,
  "Ethers.js": 88,
};

// Light + dark adaptive category tokens for readable contrast in both themes
const categoryStyles = {
  frontend: {
    textColor: "text-blue-700 dark:text-blue-300",
    bg: "bg-blue-500/12 dark:bg-blue-500/20",
    border: "border-blue-600/40 dark:border-blue-400/60",
    highlightBg: "bg-blue-500/22 dark:bg-blue-500/35",
    highlightBorder: "border-blue-600 dark:border-blue-300",
    accent: "from-blue-500 to-blue-600",
  },
  backend: {
    textColor: "text-emerald-700 dark:text-emerald-300",
    bg: "bg-emerald-500/12 dark:bg-emerald-500/20",
    border: "border-emerald-600/40 dark:border-emerald-400/60",
    highlightBg: "bg-emerald-500/22 dark:bg-emerald-500/35",
    highlightBorder: "border-emerald-600 dark:border-emerald-300",
    accent: "from-emerald-500 to-emerald-600",
  },
  database: {
    textColor: "text-purple-700 dark:text-purple-300",
    bg: "bg-purple-500/12 dark:bg-purple-500/20",
    border: "border-purple-600/40 dark:border-purple-400/60",
    highlightBg: "bg-purple-500/22 dark:bg-purple-500/35",
    highlightBorder: "border-purple-600 dark:border-purple-300",
    accent: "from-purple-500 to-purple-600",
  },
  devops: {
    textColor: "text-amber-700 dark:text-amber-300",
    bg: "bg-amber-500/12 dark:bg-amber-500/20",
    border: "border-amber-600/40 dark:border-amber-400/60",
    highlightBg: "bg-amber-500/22 dark:bg-amber-500/35",
    highlightBorder: "border-amber-600 dark:border-amber-300",
    accent: "from-amber-500 to-amber-600",
  },
  cloud: {
    textColor: "text-cyan-700 dark:text-cyan-300",
    bg: "bg-cyan-500/12 dark:bg-cyan-500/20",
    border: "border-cyan-600/40 dark:border-cyan-400/60",
    highlightBg: "bg-cyan-500/22 dark:bg-cyan-500/35",
    highlightBorder: "border-cyan-600 dark:border-cyan-300",
    accent: "from-cyan-500 to-cyan-600",
  },
  default: {
    textColor: "text-foreground",
    bg: "bg-muted",
    border: "border-border",
    highlightBg: "bg-accent",
    highlightBorder: "border-foreground/50",
    accent: "from-primary to-primary/70",
  },
} as const;

type CategoryStyle = (typeof categoryStyles)[keyof typeof categoryStyles];

export default function RadialOrbital({ items }: RadialOrbitalTechStackProps) {
  const shouldReduceMotion = useReducedMotion();
  const [activeNodeId, setActiveNodeId] = useState<number | null>(null);
  const [rotationAngle, setRotationAngle] = useState<number>(0);
  const [autoRotate, setAutoRotate] = useState<boolean>(true);
  const [isHovering, setIsHovering] = useState<boolean>(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const orbitalItems = useMemo<OrbitalItem[]>(() => {
    return items.map((item, index) => {
      const relatedIds = items
        .map((other, idx) =>
          other.category === item.category && idx !== index ? idx : -1,
        )
        .filter((id) => id !== -1);

      const level = TECH_LEVELS[item.name] ?? 82;
      return {
        ...item,
        id: index,
        relatedIds,
        status: level >= 92 ? "mastered" : "proficient",
        level,
      };
    });
  }, [items]);

  const activeItem =
    activeNodeId !== null ? (orbitalItems[activeNodeId] ?? null) : null;

  const closeExpandedItems = useCallback(() => {
    setActiveNodeId(null);
  }, []);

  // ESC closes the active detail card
  useEffect(() => {
    if (activeNodeId === null) return;
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        closeExpandedItems();
      }
    };
    document.addEventListener("keydown", handleEscape);
    return () => document.removeEventListener("keydown", handleEscape);
  }, [activeNodeId, closeExpandedItems]);

  // Smooth rAF rotation (pauses on hover, selection, or reduced-motion preference)
  useEffect(() => {
    if (
      !autoRotate ||
      isHovering ||
      activeNodeId !== null ||
      shouldReduceMotion
    ) {
      return;
    }

    let frameId = 0;
    let lastTime = performance.now();

    const tick = (now: number) => {
      const delta = now - lastTime;
      lastTime = now;
      setRotationAngle((prev) => (prev + delta * 0.008) % 360);
      frameId = requestAnimationFrame(tick);
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [autoRotate, isHovering, activeNodeId, shouldReduceMotion]);

  const selectNode = (id: number) => {
    if (activeNodeId === id) {
      setActiveNodeId(null);
      return;
    }
    setActiveNodeId(id);
    const totalNodes = orbitalItems.length;
    const targetAngle = (id / totalNodes) * 360;
    setRotationAngle(270 - targetAngle);
  };

  const calculateNodePosition = (index: number, total: number) => {
    const angle = ((index / total) * 360 + rotationAngle) % 360;
    const radius = 240;
    const radian = (angle * Math.PI) / 180;

    // Round to fixed precision so SSR and client inline styles match byte-for-byte
    const x = Number((radius * Math.cos(radian)).toFixed(2));
    const y = Number((radius * Math.sin(radian)).toFixed(2));

    const zIndex = Math.round(10 + 10 * Math.sin(radian));
    const opacity = Number(
      Math.max(
        0.5,
        Math.min(1, 0.55 + 0.45 * ((1 + Math.sin(radian)) / 2)),
      ).toFixed(3),
    );

    return { x, y, zIndex, opacity };
  };

  const getCategoryStyle = (category: string): CategoryStyle =>
    categoryStyles[category as keyof typeof categoryStyles] ??
    categoryStyles.default;

  return (
    <section
      className="relative flex h-[540px] w-full flex-col items-center justify-center md:h-[620px]"
      aria-label="Tech stack orbital visualization"
    >
      {/* Pause / Play control for WCAG 2.2.2 */}
      {!shouldReduceMotion && (
        <Button
          variant="outline"
          size="sm"
          className="absolute top-2 right-2 z-30 rounded-full bg-background/80 backdrop-blur-md"
          onClick={() => setAutoRotate((prev) => !prev)}
          aria-label={
            autoRotate ? "Pause orbit rotation" : "Resume orbit rotation"
          }
        >
          {autoRotate ? (
            <Pause data-icon="inline-start" />
          ) : (
            <Play data-icon="inline-start" />
          )}
          {autoRotate ? "Pause" : "Rotate"}
        </Button>
      )}

      {/* Main orbital canvas */}
      {/* biome-ignore lint/a11y/noStaticElementInteractions: Pauses ambient rotation on pointer hover; keyboard users have the Pause button. */}
      <div
        ref={containerRef}
        className="relative flex size-full max-w-4xl items-center justify-center"
        onMouseEnter={() => setIsHovering(true)}
        onMouseLeave={() => setIsHovering(false)}
      >
        {/* Backdrop click target to dismiss active card */}
        {activeNodeId !== null && (
          <button
            type="button"
            className="absolute inset-0 z-10 cursor-default bg-transparent"
            onClick={closeExpandedItems}
            aria-label="Close technology details"
          />
        )}

        {/* Center emblem */}
        <div className="pointer-events-none absolute z-10 flex items-center justify-center">
          <div className="relative flex size-20 items-center justify-center">
            <div className="absolute inset-0 rounded-full bg-primary/10 blur-xl" />
            <div className="absolute inset-0 rounded-full border border-primary/25 animate-spin-slow">
              <div className="absolute top-0 left-1/2 size-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/70" />
            </div>
            <div className="relative flex size-16 items-center justify-center rounded-full border border-border bg-card/85 shadow-lg backdrop-blur-md">
              <TbCode className="size-7 text-primary" aria-hidden="true" />
            </div>
          </div>
        </div>

        {/* Orbit ring */}
        <div
          className="pointer-events-none absolute size-[480px] max-w-[85vw] max-h-[85vw] rounded-full border border-border/70"
          aria-hidden="true"
        />

        {/* Orbital nodes (siblings of detail card — never nested buttons!) */}
        {orbitalItems.map((item, index) => {
          const position = calculateNodePosition(index, orbitalItems.length);
          const isExpanded = activeNodeId === item.id;
          const isRelated = activeItem?.relatedIds.includes(item.id) ?? false;
          const Icon = item.icon;
          const categoryStyle = getCategoryStyle(item.category);

          return (
            <button
              key={item.id}
              type="button"
              className="group absolute flex flex-col items-center rounded-full bg-transparent p-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring active:scale-[0.95] cursor-pointer"
              style={{
                transform: `translate(${position.x}px, ${position.y}px)`,
                zIndex: isExpanded ? 30 : position.zIndex,
                opacity: isExpanded ? 1 : isRelated ? 1 : position.opacity,
              }}
              onClick={() => selectNode(item.id)}
              aria-expanded={isExpanded}
              aria-label={`View details for ${item.name}`}
            >
              <span
                className={cn(
                  "flex size-11 items-center justify-center rounded-full border shadow-sm backdrop-blur-sm transition-[transform,background-color,border-color,box-shadow] duration-200 ease-[var(--ease-out)]",
                  isExpanded
                    ? "scale-125 border-primary bg-primary text-primary-foreground shadow-lg"
                    : isRelated
                      ? cn(
                          "scale-110 shadow-md",
                          categoryStyle.highlightBg,
                          categoryStyle.highlightBorder,
                          categoryStyle.textColor,
                        )
                      : cn(
                          categoryStyle.bg,
                          categoryStyle.border,
                          categoryStyle.textColor,
                          "[@media(hover:hover)_and_(pointer:fine)]:group-hover:scale-110",
                        ),
                )}
              >
                <Icon className="size-5" aria-hidden="true" />
              </span>
              <span
                className={cn(
                  "mt-1.5 rounded-full bg-background/85 px-1.5 py-0.5 text-[11px] font-medium whitespace-nowrap backdrop-blur-sm transition-colors duration-150 ease-[var(--ease-out)]",
                  isExpanded
                    ? "font-semibold text-foreground"
                    : "text-muted-foreground group-hover:text-foreground",
                )}
              >
                {item.name}
              </span>
            </button>
          );
        })}

        {/* Active detail card rendered as sibling overlay (valid HTML & accessible) */}
        <AnimatePresence mode="wait">
          {activeItem && (
            <motion.div
              key={activeItem.id}
              initial={{ opacity: 0, scale: 0.94, y: 8 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 4 }}
              transition={{ duration: 0.22, ease: EASE_OUT }}
              className="absolute z-40 w-72 max-w-[90vw]"
              role="dialog"
              aria-label={`${activeItem.name} details`}
            >
              <Card className="border-border/80 bg-card/95 py-5 shadow-2xl backdrop-blur-xl">
                <CardHeader className="gap-2 px-5 pb-0">
                  <div className="flex items-center justify-between gap-2">
                    <Badge
                      variant={
                        activeItem.status === "mastered"
                          ? "default"
                          : "secondary"
                      }
                    >
                      {activeItem.status}
                    </Badge>
                    <span className="font-mono text-[10px] tracking-wider text-muted-foreground uppercase">
                      {activeItem.category}
                    </span>
                  </div>
                  <CardTitle className="flex items-center gap-2 text-base">
                    <activeItem.icon
                      className="size-4 text-primary"
                      aria-hidden="true"
                    />
                    {activeItem.name}
                  </CardTitle>
                </CardHeader>

                <CardContent className="flex flex-col gap-4 px-5 text-xs text-muted-foreground">
                  <p className="leading-relaxed">{activeItem.description}</p>

                  <div className="flex flex-col gap-1.5 border-t border-border pt-3">
                    <div className="flex items-center justify-between">
                      <span className="flex items-center gap-1 font-medium text-foreground">
                        <Zap className="size-3" aria-hidden="true" />
                        Proficiency
                      </span>
                      <span className="font-mono tabular-nums text-foreground">
                        {activeItem.level}%
                      </span>
                    </div>
                    <div className="h-1.5 w-full overflow-hidden rounded-full bg-muted">
                      <motion.div
                        className={cn(
                          "h-full rounded-full bg-gradient-to-r",
                          getCategoryStyle(activeItem.category).accent,
                        )}
                        initial={{ scaleX: 0 }}
                        animate={{ scaleX: activeItem.level / 100 }}
                        style={{ transformOrigin: "left center" }}
                        transition={{ duration: 0.4, ease: EASE_OUT }}
                      />
                    </div>
                  </div>

                  {activeItem.relatedIds.length > 0 && (
                    <div className="flex flex-col gap-2 border-t border-border pt-3">
                      <div className="flex items-center gap-1">
                        <LinkIcon
                          className="size-3 text-muted-foreground"
                          aria-hidden="true"
                        />
                        <h4 className="text-[11px] font-medium tracking-wider text-muted-foreground uppercase">
                          Connected
                        </h4>
                      </div>
                      <div className="flex flex-wrap gap-1.5">
                        {activeItem.relatedIds.map((relatedId) => {
                          const relatedItem = orbitalItems[relatedId];
                          if (!relatedItem) return null;
                          return (
                            <Button
                              key={relatedId}
                              variant="outline"
                              size="sm"
                              className="h-6 px-2 text-xs"
                              onClick={() => selectNode(relatedId)}
                            >
                              {relatedItem.name}
                              <ArrowRight data-icon="inline-end" />
                            </Button>
                          );
                        })}
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
