"use client";

import { AnimatePresence, motion, type Variants } from "motion/react";
import { useEffect, useState } from "react";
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
  const [scrollY, setScrollY] = useState(0);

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

  // Close menu with Escape key and lock background scroll on mobile
  useEffect(() => {
    if (!isActive) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setIsActive(false);
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    const prevOverflow = document.body.style.overflow;
    if (isMobile) {
      document.body.style.overflow = "hidden";
    }

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = prevOverflow;
    };
  }, [isActive, isMobile]);

  const menuVariants: Variants = {
    open: {
      scale: 1,
      opacity: 1,
      clipPath: `inset(0% 0% 0% 0% round ${isMobile ? "0px" : "24px"})`,
      pointerEvents: "auto",
      transition: {
        scale: {
          type: "spring",
          bounce: 0,
          duration: 0.42,
        },
        clipPath: {
          duration: 0.42,
          ease: EASE_OUT,
        },
        opacity: {
          duration: 0.2,
          ease: EASE_OUT,
        },
      },
    },
    closed: {
      scale: 0.96,
      opacity: 0,
      clipPath: `inset(0% 0% 100% 100% round ${isMobile ? "0px" : "24px"})`,
      pointerEvents: "none",
      transition: {
        scale: {
          duration: 0.24,
          ease: EASE_OUT,
        },
        clipPath: {
          duration: 0.28,
          ease: EASE_OUT,
        },
        opacity: {
          duration: 0.18,
          ease: EASE_OUT,
        },
      },
    },
  };

  const linkVariants: Variants = {
    initial: { y: 16, opacity: 0 },
    enter: (i: number) => ({
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.34,
        delay: 0.08 + i * 0.035,
        ease: EASE_OUT,
      },
    }),
    exit: {
      opacity: 0,
      y: -6,
      transition: {
        duration: 0.16,
        ease: EASE_OUT,
      },
    },
  };

  const socialVariants: Variants = {
    initial: { opacity: 0, y: 10 },
    enter: (i: number) => ({
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.28,
        delay: 0.22 + i * 0.04,
        ease: EASE_OUT,
      },
    }),
    exit: {
      opacity: 0,
      y: 6,
      transition: {
        duration: 0.14,
        ease: EASE_OUT,
      },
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
        className="absolute top-0 right-0 z-10 h-dvh w-screen overflow-y-auto overscroll-contain bg-foreground text-background shadow-2xl md:top-3 md:right-3 md:h-[calc(100dvh-1.5rem)] md:w-[440px] md:rounded-3xl"
        style={{ transformOrigin: "top right" }}
      >
        <AnimatePresence>
          {isActive && (
            <motion.div
              key="menu-content"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2, ease: EASE_OUT }}
              className="menu-safe flex min-h-full flex-col justify-between gap-8"
            >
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
                      animate="enter"
                      exit="exit"
                    >
                      <a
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
                      animate="enter"
                      exit="exit"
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
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </motion.header>
  );
};

export default Header;

interface MenuToggleProps {
  isActive: boolean;
  toggleMenu: () => void;
}

function MenuToggle({ isActive, toggleMenu }: MenuToggleProps) {
  return (
    <motion.button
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
        animate={{ y: isActive ? "-100%" : "0%" }}
        transition={{ duration: 0.34, ease: EASE_OUT }}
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
