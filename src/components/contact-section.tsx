"use client";

import { CheckCircle2, Copy, Send } from "lucide-react";
import { motion } from "motion/react";
import { type FormEvent, useState } from "react";
import { socialLinks } from "@/config/site";
import { AnimatedSection } from "./animations/animated-section";
import { Button } from "./ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "./ui/card";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Textarea } from "./ui/textarea";

const EASE_OUT = [0.23, 1, 0.32, 1] as const;

export function ContactSection() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;
    setSubmitted(true);
  };

  const handleCopyDraft = async () => {
    try {
      await navigator.clipboard.writeText(
        `From: ${name.trim()} (${email.trim()})\n\n${message.trim()}`,
      );
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard API unavailable
    }
  };

  return (
    <AnimatedSection id="contact" className="mx-auto w-full max-w-2xl">
      <Card className="border-border/60 bg-card/85 shadow-sm backdrop-blur-sm">
        <CardHeader className="gap-2 text-center">
          <CardTitle className="font-headline text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Have a project in mind?
          </CardTitle>
          <CardDescription className="mx-auto max-w-[55ch] text-base text-muted-foreground md:text-lg">
            Let&apos;s create more tools and ideas that bring us together.
          </CardDescription>
        </CardHeader>
        <CardContent>
          {submitted ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.25, ease: EASE_OUT }}
              className="flex flex-col items-center gap-4 py-6 text-center"
              role="status"
            >
              <CheckCircle2
                className="size-10 text-primary"
                aria-hidden="true"
              />
              <div className="flex flex-col gap-1">
                <p className="break-words text-base font-medium text-foreground">
                  Thanks for reaching out, {name}!
                </p>
                <p className="max-w-sm text-sm text-muted-foreground">
                  This static site doesn&apos;t send emails directly yet. Copy
                  your draft below and message me on LinkedIn or GitHub.
                </p>
              </div>
              <div className="flex flex-wrap justify-center gap-2">
                <Button
                  variant="secondary"
                  size="sm"
                  className="min-w-[9.5rem]"
                  onClick={handleCopyDraft}
                >
                  <Copy data-icon="inline-start" aria-hidden="true" />
                  {copied ? "Copied draft" : "Copy message"}
                </Button>
                {socialLinks.slice(0, 2).map((social) => (
                  <Button
                    key={social._id}
                    variant="outline"
                    size="sm"
                    nativeButton={false}
                    render={
                      // biome-ignore lint/a11y/useAnchorContent: Base UI injects Button children into the rendered anchor.
                      <a
                        href={social.url}
                        target="_blank"
                        rel="noopener noreferrer"
                      />
                    }
                  >
                    <social.icon data-icon="inline-start" aria-hidden="true" />
                    {social.platform}
                  </Button>
                ))}
              </div>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => {
                  setSubmitted(false);
                  setCopied(false);
                  setName("");
                  setEmail("");
                  setMessage("");
                }}
              >
                Edit or send another
              </Button>
            </motion.div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col gap-5">
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div className="flex flex-col gap-2">
                  <Label htmlFor="name">Name</Label>
                  <Input
                    id="name"
                    name="name"
                    autoComplete="name"
                    placeholder="Your Name"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                  />
                </div>
                <div className="flex flex-col gap-2">
                  <Label htmlFor="email">Email</Label>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    placeholder="your.email@example.com"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                </div>
              </div>
              <div className="flex flex-col gap-2">
                <Label htmlFor="message">Message</Label>
                <Textarea
                  id="message"
                  name="message"
                  placeholder="Drop me a line — I'd be delighted to hear from you! Let's talk over a cup of tea."
                  rows={5}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                />
              </div>
              <div className="flex justify-center pt-1">
                <Button
                  type="submit"
                  size="lg"
                  className="group w-full sm:w-auto"
                >
                  Send Message
                  <Send
                    data-icon="inline-end"
                    className="transition-transform duration-150 ease-[var(--ease-out)] [@media(hover:hover)_and_(pointer:fine)]:group-hover:translate-x-0.5 [@media(hover:hover)_and_(pointer:fine)]:group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </Button>
              </div>
            </form>
          )}
        </CardContent>
      </Card>
    </AnimatedSection>
  );
}
