import { ArrowRight, Calendar, Clock } from "lucide-react";
import Image from "next/image";
import { blogPosts } from "@/config/site";
import { AnimatedSection } from "./animations/animated-section";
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

export function BlogListSection() {
  return (
    <AnimatedSection id="blog">
      <div className="mb-14 flex flex-col items-center gap-4 text-center">
        <Badge
          variant="outline"
          className="rounded-full border-primary/20 bg-primary/5 px-3 py-1 text-xs font-medium text-primary"
        >
          Latest Articles
        </Badge>
        <h2 className="font-headline text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
          My Blog
        </h2>
        <p className="max-w-[60ch] text-base leading-relaxed text-muted-foreground md:text-lg">
          Thoughts on technology, development, and everything in between.
          Sharing insights from my journey as a developer.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 lg:gap-8">
        {blogPosts.map((post) => (
          <Card
            key={post.title}
            className="group flex flex-col overflow-hidden border-border/60 bg-card/85 py-0 backdrop-blur-sm transition-[transform,border-color,box-shadow] duration-200 ease-[var(--ease-out)] [@media(hover:hover)_and_(pointer:fine)]:hover:-translate-y-0.5 [@media(hover:hover)_and_(pointer:fine)]:hover:border-primary/30 [@media(hover:hover)_and_(pointer:fine)]:hover:shadow-xl [@media(hover:hover)_and_(pointer:fine)]:hover:shadow-primary/5"
          >
            <div className="relative overflow-hidden">
              <div
                className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-t from-black/50 via-black/10 to-transparent opacity-0 transition-opacity duration-200 ease-[var(--ease-out)] [@media(hover:hover)_and_(pointer:fine)]:group-hover:opacity-100"
                aria-hidden="true"
              />
              <Image
                src={post.image}
                alt={post.title}
                width={600}
                height={300}
                data-ai-hint={post.hint}
                className="aspect-[2/1] w-full object-cover transition-transform duration-300 ease-[var(--ease-out)] [@media(hover:hover)_and_(pointer:fine)]:group-hover:scale-105"
              />
              <div className="absolute top-3 left-3 z-20">
                <Badge
                  variant="secondary"
                  className="bg-background/90 backdrop-blur-sm"
                >
                  {post.category}
                </Badge>
              </div>
            </div>

            <CardHeader className="gap-3 px-6 pt-5 pb-2">
              <div className="flex items-center gap-4 text-xs tabular-nums text-muted-foreground">
                <span className="flex items-center gap-1.5">
                  <Calendar className="size-3.5" aria-hidden="true" />
                  {post.date}
                </span>
                <span className="flex items-center gap-1.5">
                  <Clock className="size-3.5" aria-hidden="true" />
                  {post.readTime}
                </span>
              </div>
              <CardTitle className="text-lg leading-snug font-semibold tracking-tight transition-colors duration-150 ease-[var(--ease-out)] group-hover:text-primary">
                {post.title}
              </CardTitle>
              <CardDescription className="leading-relaxed text-muted-foreground">
                {post.description}
              </CardDescription>
            </CardHeader>

            <CardContent className="grow px-6" />

            <CardFooter className="px-6 pt-2 pb-6">
              <Button
                variant="secondary"
                className="w-full"
                nativeButton={false}
                render={
                  // biome-ignore lint/a11y/useAnchorContent: Base UI injects Button children into the rendered anchor.
                  <a
                    href={post.link}
                    target="_blank"
                    rel="noopener noreferrer"
                  />
                }
              >
                Read Article
                <ArrowRight
                  data-icon="inline-end"
                  className="transition-transform duration-150 ease-[var(--ease-out)] [@media(hover:hover)_and_(pointer:fine)]:group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </Button>
            </CardFooter>
          </Card>
        ))}
      </div>

      <div className="mt-12 flex justify-center">
        <Button
          variant="outline"
          size="lg"
          className="group"
          nativeButton={false}
          render={
            // biome-ignore lint/a11y/useAnchorContent: Base UI injects Button children into the rendered anchor.
            <a
              href="https://thesushilsharma.blogspot.com"
              target="_blank"
              rel="noopener noreferrer"
            />
          }
        >
          View All Articles
          <ArrowRight
            data-icon="inline-end"
            className="transition-transform duration-150 ease-[var(--ease-out)] [@media(hover:hover)_and_(pointer:fine)]:group-hover:translate-x-1"
            aria-hidden="true"
          />
        </Button>
      </div>
    </AnimatedSection>
  );
}
