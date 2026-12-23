import { SiGithub } from "@icons-pack/react-simple-icons";
import { ExternalLink } from "lucide-react";
import type { Variants } from "motion/react";
import * as motion from "motion/react-client";
import { projects } from "@/config/site";
import { cn } from "@/lib/utils";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "./ui/card";

interface ProjectCardProps {
  project: (typeof projects)[0];
  index: number;
}

const EASE_OUT = [0.23, 1, 0.32, 1] as const;

const STATUS_STYLES: Record<string, string> = {
  Live: "bg-emerald-500/12 text-emerald-700 border-emerald-600/25 dark:text-emerald-300 dark:border-emerald-500/30",
  Beta: "bg-amber-500/12 text-amber-700 border-amber-600/25 dark:text-amber-300 dark:border-amber-500/30",
  Development:
    "bg-blue-500/12 text-blue-700 border-blue-600/25 dark:text-blue-300 dark:border-blue-500/30",
};

function ProjectCard({ project, index }: ProjectCardProps) {
  const hueA = (index * 45) % 360;
  const hueB = (hueA + 60) % 360;
  const background = `linear-gradient(135deg, ${hue(hueA)}, ${hue(hueB)})`;
  const hasLiveDemo = project.liveUrl !== "#";

  const statusClass =
    STATUS_STYLES[project.status] ??
    "bg-secondary text-secondary-foreground border-border";

  return (
    <motion.div
      className="relative h-full"
      initial="offscreen"
      whileInView="onscreen"
      viewport={{ amount: 0.15, once: true }}
      transition={{ delay: Math.min(index * 0.05, 0.25) }}
    >
      {/* Subtle ambient glow */}
      <div
        className="pointer-events-none absolute inset-0 rounded-2xl opacity-12 blur-2xl"
        style={{ background }}
        aria-hidden="true"
      />

      <motion.div variants={cardVariants} className="relative z-10 h-full">
        <Card className="group relative flex h-full w-full flex-col overflow-hidden rounded-2xl border-border/60 bg-card/90 backdrop-blur-sm transition-[transform,border-color,box-shadow] duration-200 ease-[var(--ease-out)] [@media(hover:hover)_and_(pointer:fine)]:hover:-translate-y-0.5 [@media(hover:hover)_and_(pointer:fine)]:hover:border-primary/35 [@media(hover:hover)_and_(pointer:fine)]:hover:shadow-xl [@media(hover:hover)_and_(pointer:fine)]:hover:shadow-primary/5">
          {/* Status Badge */}
          <div className="absolute top-4 right-4 z-10">
            <Badge
              variant="outline"
              className={cn("text-xs font-medium", statusClass)}
            >
              {project.status}
            </Badge>
          </div>

          <CardHeader className="relative shrink-0 p-6 pb-4">
            <div className="mx-auto mb-3 flex size-16 items-center justify-center rounded-full border border-primary/15 bg-gradient-to-br from-primary/12 to-primary/5">
              <span className="text-3xl" aria-hidden="true">
                {project.emoji}
              </span>
            </div>
            <CardTitle className="line-clamp-2 text-center text-lg font-semibold tracking-tight transition-colors duration-150 ease-[var(--ease-out)] group-hover:text-primary">
              {project.title}
            </CardTitle>
          </CardHeader>

          <CardContent className="flex grow flex-col gap-4 px-6 pb-0">
            <CardDescription className="line-clamp-3 grow text-center text-sm leading-relaxed text-muted-foreground">
              {project.description}
            </CardDescription>

            <div className="flex flex-wrap justify-center gap-1.5">
              {project.tags.slice(0, 4).map((tag) => (
                <Badge
                  key={tag}
                  variant="secondary"
                  className="max-w-full truncate text-xs font-medium"
                  title={tag}
                >
                  {tag}
                </Badge>
              ))}
              {project.tags.length > 4 && (
                <Badge
                  variant="outline"
                  className="text-xs font-medium tabular-nums"
                >
                  +{project.tags.length - 4}
                </Badge>
              )}
            </div>
          </CardContent>

          <CardFooter className="mt-auto flex gap-2 px-6 pt-5">
            <Button
              variant="outline"
              size="sm"
              className="group/btn flex-1 text-xs"
              nativeButton={false}
              render={
                // biome-ignore lint/a11y/useAnchorContent: Base UI injects Button children into the rendered anchor.
                <a
                  href={project.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                />
              }
            >
              <SiGithub data-icon="inline-start" aria-hidden="true" />
              Code
            </Button>
            {hasLiveDemo ? (
              <Button
                size="sm"
                className="group/btn flex-1 text-xs"
                nativeButton={false}
                render={
                  // biome-ignore lint/a11y/useAnchorContent: Base UI injects Button children into the rendered anchor.
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  />
                }
              >
                <ExternalLink
                  data-icon="inline-start"
                  className="transition-transform duration-150 ease-[var(--ease-out)] [@media(hover:hover)_and_(pointer:fine)]:group-hover/btn:translate-x-0.5 [@media(hover:hover)_and_(pointer:fine)]:group-hover/btn:-translate-y-0.5"
                  aria-hidden="true"
                />
                Demo
              </Button>
            ) : (
              <Button
                size="sm"
                variant="secondary"
                className="flex-1 text-xs"
                disabled
                title="Live demo not deployed yet"
              >
                No Demo
              </Button>
            )}
          </CardFooter>
        </Card>
      </motion.div>
    </motion.div>
  );
}

export function ProjectsSection() {
  return (
    <section id="projects" className="relative overflow-hidden py-20">
      <div
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-transparent via-primary/[0.03] to-transparent"
        aria-hidden="true"
      />

      <div className="container relative z-10 mx-auto px-4 md:px-6">
        <motion.div
          className="mb-14 flex flex-col items-center gap-4 text-center"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45, ease: EASE_OUT }}
        >
          <Badge
            variant="outline"
            className="rounded-full border-primary/20 bg-primary/5 px-3 py-1 text-xs font-medium text-primary"
          >
            Featured Work
          </Badge>
          <h2 className="font-headline text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
            My Projects
          </h2>
          <p className="max-w-[65ch] text-base leading-relaxed text-muted-foreground md:text-lg">
            A curated selection of projects showcasing my expertise in
            full-stack development, blockchain technology, AI integration, and
            modern web solutions.
          </p>
        </motion.div>

        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 lg:gap-8">
          {projects.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}

const cardVariants: Variants = {
  offscreen: {
    y: 24,
    opacity: 0,
    scale: 0.96,
  },
  onscreen: {
    y: 0,
    opacity: 1,
    scale: 1,
    transition: {
      duration: 0.45,
      ease: EASE_OUT,
    },
  },
};

const hue = (h: number) => `hsl(${h}, 85%, 55%)`;
