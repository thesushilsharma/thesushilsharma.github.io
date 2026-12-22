"use client";

import { motion } from "motion/react";
import { useEffect, useState } from "react";
import { socialLinks } from "@/config/site";
import { Button } from "./ui/button";

const EASE_OUT = [0.23, 1, 0.32, 1] as const;

export function Footer() {
  const [year, setYear] = useState<number | null>(null);

  useEffect(() => {
    setYear(new Date().getFullYear());
  }, []);

  return (
    <motion.footer
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.45, ease: EASE_OUT }}
      className="border-t border-border bg-background"
    >
      <div className="container mx-auto flex flex-col items-center justify-between gap-4 px-4 py-8 md:flex-row md:px-6">
        <p className="text-sm tabular-nums text-muted-foreground">
          {year
            ? `© ${year} thesushilsharma. All rights reserved.`
            : "© thesushilsharma. All rights reserved."}
        </p>
        <div className="flex items-center gap-1.5">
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
        </div>
      </div>
    </motion.footer>
  );
}
