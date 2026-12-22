import { SiGithub } from "@icons-pack/react-simple-icons";
import { ArrowRight } from "lucide-react";
import { AnimatedSection } from "./animations/animated-section";
import { Button } from "./ui/button";

export function GitHubActivitySection() {
  return (
    <AnimatedSection id="github-activity">
      <div className="flex flex-col items-center gap-4 text-center">
        <h2 className="font-headline text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
          GitHub Activity
        </h2>
        <p className="max-w-[60ch] text-base leading-relaxed text-muted-foreground md:text-lg">
          I&apos;m an active contributor to the open-source community. Check out
          my GitHub profile for my latest activity and projects.
        </p>
        <div className="pt-2">
          <Button
            size="lg"
            className="group"
            nativeButton={false}
            render={
              // biome-ignore lint/a11y/useAnchorContent: Base UI injects Button children into the rendered anchor.
              <a
                href="https://github.com/thesushilsharma"
                target="_blank"
                rel="noopener noreferrer"
              />
            }
          >
            <SiGithub data-icon="inline-start" aria-hidden="true" />
            Visit My GitHub
            <ArrowRight
              data-icon="inline-end"
              className="transition-transform duration-150 ease-[var(--ease-out)] [@media(hover:hover)_and_(pointer:fine)]:group-hover:translate-x-1"
              aria-hidden="true"
            />
          </Button>
        </div>
      </div>
    </AnimatedSection>
  );
}
