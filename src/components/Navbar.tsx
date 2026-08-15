"use client";

import { ScrollProgress } from "@/components/motion";
import { Button } from "@/components/ui/Button";
import { site } from "@/content/site";
import { cn } from "@/lib/utils";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "motion/react";
import Link from "next/link";
import { useEffect, useId, useRef, useState } from "react";

const LETTERS = ["D", "A", "I", "V", "E"] as const;
const EASE = [0.16, 1, 0.3, 1] as const;

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { scrollY } = useScroll();
  const panelId = useId();
  const panelRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);

  useMotionValueEvent(scrollY, "change", (value) => {
    setScrolled(value > 40);
  });

  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const panel = panelRef.current;
    const focusables = panel
      ? Array.from(
          panel.querySelectorAll<HTMLElement>(
            'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
          ),
        )
      : [];
    focusables[0]?.focus();

    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        buttonRef.current?.focus();
        return;
      }
      if (event.key !== "Tab" || focusables.length === 0) return;
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <>
      <ScrollProgress />
      <motion.header
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-all duration-[350ms]",
          scrolled ? "glass border-b border-hairline" : "border-b border-transparent bg-transparent",
        )}
      >
        <nav className="mx-auto flex h-16 max-w-[1200px] items-center justify-between px-5 md:h-[4.5rem] md:px-8">
          <Link
            href="/"
            className="group flex items-center font-display text-2xl uppercase tracking-tight"
            aria-label="Daive home"
          >
            {LETTERS.map((letter, index) => (
              <span
                key={letter}
                className={cn(
                  "inline-block transition-transform duration-200 group-hover:-translate-y-1",
                  index === LETTERS.length - 1 && "text-red",
                )}
                style={{ transitionDelay: `${index * 30}ms` }}
              >
                {letter}
              </span>
            ))}
          </Link>

          <ul className="hidden items-center gap-8 lg:flex">
            {site.nav.links.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="group relative font-sans text-sm text-white/80 transition-colors hover:text-white"
                >
                  {link.label}
                  <span
                    aria-hidden
                    className="absolute -bottom-1 left-0 h-px w-full origin-left scale-x-0 bg-red transition-transform duration-300 group-hover:scale-x-100"
                  />
                </Link>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-3">
            <div className="hidden sm:block">
              <Button variant="primary" size="sm" magnetic href={site.nav.cta.href}>
                {site.nav.cta.label}
              </Button>
            </div>
            <button
              ref={buttonRef}
              type="button"
              className="relative z-[70] flex h-10 w-10 items-center justify-center lg:hidden"
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              aria-controls={panelId}
              onClick={() => setOpen((value) => !value)}
            >
              <span className="sr-only">{open ? "Close" : "Menu"}</span>
              <span className="flex h-3.5 w-5 flex-col justify-between">
                <span
                  className={cn(
                    "h-px w-full bg-white transition-transform duration-300",
                    open && "translate-y-[6.5px] rotate-45",
                  )}
                />
                <span
                  className={cn(
                    "h-px w-full bg-white transition-opacity duration-300",
                    open && "opacity-0",
                  )}
                />
                <span
                  className={cn(
                    "h-px w-full bg-white transition-transform duration-300",
                    open && "-translate-y-[6.5px] -rotate-45",
                  )}
                />
              </span>
            </button>
          </div>
        </nav>
      </motion.header>

      <AnimatePresence>
        {open ? (
          <motion.div
            ref={panelRef}
            id={panelId}
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)" }}
            exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.45, ease: EASE }}
            className="fixed inset-0 z-[55] flex flex-col bg-black px-5 pt-24 pb-10 lg:hidden"
          >
            <ul className="flex flex-col gap-2">
              {site.nav.links.map((link, index) => (
                <motion.li
                  key={link.href}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.12 + index * 0.06, duration: 0.4, ease: EASE }}
                >
                  <Link
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className="block font-display text-4xl uppercase tracking-tight"
                  >
                    {link.label}
                  </Link>
                </motion.li>
              ))}
            </ul>
            <div className="mt-auto">
              <Button
                variant="primary"
                size="lg"
                href={site.nav.cta.href}
                className="w-full"
                onClick={() => setOpen(false)}
              >
                {site.nav.cta.label}
              </Button>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
