"use client";

import {
  AnimatePresence,
  motion,
  useReducedMotion,
  type Variants,
} from "motion/react";
import { type Ref, useEffect, useRef, useState } from "react";
import { navLinks, socialLinks } from "@/config/site";
import { useIsMobile } from "@/hooks/use-mobile";
import { cn } from "@/lib/utils";
import { TextReveal } from "./animations/typography";

interface HeaderProps {
  social?: typeof socialLinks;
}

const EASE_OUT = [0.23, 1, 0.32, 1] as const;

const Header = ({ social = socialLinks }: HeaderProps) => {
  const [isActive, setIsActive] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const isMobile = useIsMobile();
  const shouldReduceMotion = useReducedMotion();
  const [scrollY, setScrollY] = useState(0);
  const menuRef = useRef<HTMLDivElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      const y = window.scrollY;
      setScrollY(y);
      setIsScrolled(y > 32);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Focus the first link on open, restore to the toggle on close, and support Escape
  useEffect(() => {
    if (!isActive) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setIsActive(false);
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    const frame = requestAnimationFrame(() => {
      menuRef.current
        ?.querySelector<HTMLAnchorElement>("[data-nav-link]")
        ?.focus();
    });

    return () => {
      cancelAnimationFrame(frame);
      document.removeEventListener("keydown", handleKeyDown);
      toggleRef.current?.focus();
    };
  }, [isActive]);

  // Lock background scroll on mobile while the panel is open
  useEffect(() => {
    if (!isActive || !isMobile) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [isActive, isMobile]);

  const closedTransform = shouldReduceMotion
    ? "translate3d(0, 0, 0) scale(1)"
    : isMobile
      ? "translate3d(0, -100%, 0) scale(0.97)"
      : "translate3d(100%, 0, 0) scale(0.97)";

  const menuVariants: Variants = {
    open: {
      transform: "translate3d(0, 0, 0) scale(1)",
      opacity: 1,
      pointerEvents: "auto",
      transition: { duration: 0.2, ease: EASE_OUT },
    },
    closed: {
      transform: closedTransform,
      opacity: 0,
      pointerEvents: "none",
      transition: { duration: 0.2, ease: EASE_OUT },
    },
  };

  const linkVariants: Variants = {
    initial: {
      transform: shouldReduceMotion
        ? "translate3d(0, 0, 0)"
        : "translate3d(0, 16px, 0)",
      opacity: 0,
    },
    enter: (i: number) => ({
      transform: "translate3d(0, 0, 0)",
      opacity: 1,
      transition: {
        duration: 0.2,
        delay: shouldReduceMotion ? 0 : 0.06 + i * 0.04,
        ease: EASE_OUT,
      },
    }),
    exit: {
      opacity: 0,
      transition: { duration: 0.14, ease: EASE_OUT },
    },
  };

  const socialVariants: Variants = {
    initial: {
      opacity: 0,
      transform: shouldReduceMotion
        ? "translate3d(0, 0, 0)"
        : "translate3d(0, 10px, 0)",
    },
    enter: (i: number) => ({
      opacity: 1,
      transform: "translate3d(0, 0, 0)",
      transition: {
        duration: 0.2,
        delay: shouldReduceMotion ? 0 : 0.08 + i * 0.04,
        ease: EASE_OUT,
      },
    }),
    exit: {
      opacity: 0,
      transition: { duration: 0.14, ease: EASE_OUT },
    },
  };

  return (
    <motion.header
      className="fixed top-0 right-0 left-0 z-50"
      initial={{ y: -24, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.42, ease: EASE_OUT }}
      data-scrolled={isScrolled || undefined}
      data-scroll-y={scrollY > 0 ? "active" : "top"}
    >
      {/* Translucent frosted chrome layer — fades in once scrolled */}
      <div
        className={cn(
          "pointer-events-none absolute inset-0 transition-opacity duration-300 ease-[var(--ease-out)] header-glass",
          isScrolled ? "opacity-100" : "opacity-0",
        )}
        aria-hidden="true"
      />

      <div className="site-header-bar relative flex items-center justify-between gap-3 pb-4 md:pb-5">
        <motion.a
          href="#hero"
          className="relative z-10 min-w-0 truncate text-base font-semibold tracking-tight text-foreground sm:text-lg md:text-xl"
          whileTap={{ scale: 0.97 }}
          transition={{ duration: 0.14, ease: EASE_OUT }}
        >
          <TextReveal>THESUSHILSHARMA</TextReveal>
        </motion.a>

        <MenuToggle
          ref={toggleRef}
          isActive={isActive}
          toggleMenu={() => setIsActive((prev) => !prev)}
        />
      </div>

      {/* Dimming scrim to focus attention on the open navigation panel */}
      <AnimatePresence>
        {isActive && (
          <motion.div
            key="menu-scrim"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2, ease: EASE_OUT }}
            className="fixed inset-0 z-0 bg-foreground/20 backdrop-blur-[2px]"
            onClick={() => setIsActive(false)}
            aria-hidden="true"
          />
        )}
      </AnimatePresence>

      {/* Navigation sheet anchored to the top-right toggle */}
      <motion.div
        id="site-navigation-menu"
        initial={false}
        animate={isActive ? "open" : "closed"}
        variants={menuVariants}
        aria-hidden={!isActive}
        inert={!isActive}
        ref={menuRef}
        className="absolute top-0 right-0 z-10 h-svh w-screen overflow-y-auto overscroll-contain bg-foreground text-background shadow-2xl md:top-3 md:right-3 md:h-[calc(100svh-1.5rem)] md:w-[440px] md:rounded-3xl"
        style={{ transformOrigin: "top right" }}
      >
        <div className="menu-safe flex min-h-full flex-col justify-between gap-8">
          <nav
            aria-label="Primary navigation"
            className="flex flex-col gap-1.5"
          >
            {navLinks.map((link, i) => {
              const { title, href } = link;
              return (
                <motion.div
                  key={title}
                  custom={i}
                  variants={linkVariants}
                  initial="initial"
                  animate={isActive ? "enter" : "initial"}
                >
                  <a
                    data-nav-link
                    href={href}
                    className="block rounded-lg py-1 text-4xl font-semibold tracking-tight text-background transition-[opacity,transform] duration-150 ease-[var(--ease-out)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-background [@media(hover:hover)_and_(pointer:fine)]:hover:translate-x-2 [@media(hover:hover)_and_(pointer:fine)]:hover:opacity-75 md:text-5xl"
                    onClick={() => setIsActive(false)}
                  >
                    {title}
                  </a>
                </motion.div>
              );
            })}
          </nav>

          <div className="flex flex-wrap gap-6">
            {social.map((link, i) => {
              const { platform, _id, url } = link;
              return (
                <motion.a
                  key={_id}
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                  custom={i}
                  variants={socialVariants}
                  initial="initial"
                  animate={isActive ? "enter" : "initial"}
                  className="flex items-center gap-1.5 text-sm font-medium text-background/80 transition-[color,transform] duration-150 ease-[var(--ease-out)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-background [@media(hover:hover)_and_(pointer:fine)]:hover:-translate-y-0.5 [@media(hover:hover)_and_(pointer:fine)]:hover:text-background"
                >
                  {platform}
                  <svg
                    className="size-3.5"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
                    />
                  </svg>
                </motion.a>
              );
            })}
          </div>
        </div>
      </motion.div>
    </motion.header>
  );
};

export default Header;

interface MenuToggleProps {
  isActive: boolean;
  toggleMenu: () => void;
  ref?: Ref<HTMLButtonElement>;
}

function MenuToggle({ isActive, toggleMenu, ref }: MenuToggleProps) {
  const shouldReduceMotion = useReducedMotion();
  return (
    <motion.button
      ref={ref}
      type="button"
      className="relative z-20 h-10 w-24 shrink-0 cursor-pointer overflow-hidden rounded-full border border-transparent text-sm font-medium outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background [@media(pointer:coarse)]:min-h-11"
      whileTap={{ scale: 0.96 }}
      transition={{ duration: 0.14, ease: EASE_OUT }}
      onClick={toggleMenu}
      aria-label={isActive ? "Close navigation menu" : "Open navigation menu"}
      aria-expanded={isActive}
      aria-controls="site-navigation-menu"
    >
      <motion.span
        className="absolute inset-0 block size-full"
        animate={{
          transform: shouldReduceMotion
            ? "translate3d(0, 0, 0)"
            : isActive
              ? "translate3d(0, -100%, 0)"
              : "translate3d(0, 0, 0)",
        }}
        transition={{ duration: 0.2, ease: EASE_OUT }}
      >
        <span className="flex size-full items-center justify-center bg-foreground text-background">
          Menu
        </span>
        <span className="flex size-full items-center justify-center bg-background text-foreground">
          Close
        </span>
      </motion.span>
    </motion.button>
  );
}
