"use client";

import { ScrollProgress } from "@/components/motion";
import { Button } from "@/components/ui/Button";
import { Wordmark } from "@/components/Wordmark";
import { site } from "@/content/site";
import { cn } from "@/lib/utils";
import { useMotionValueEvent, useScroll } from "motion/react";
import Link from "next/link";
import { useState } from "react";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (value) => {
    setScrolled(value > 30);
  });

  return (
    <>
      <ScrollProgress />
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 h-[66px] transition-all duration-300",
          scrolled
            ? "border-b border-line bg-paper/[0.82] backdrop-blur-[14px] backdrop-saturate-150"
            : "border-b border-transparent bg-transparent",
        )}
      >
        <nav className="mx-auto flex h-full max-w-[1080px] items-center justify-between px-[22px] md:px-8 max-[430px]:gap-2">
          <Wordmark />
          <div className="flex items-center gap-3 max-[430px]:gap-2">
            <Link
              href={site.nav.login.href ?? "/login"}
              className="whitespace-nowrap rounded-[9px] px-3 py-[9px] text-[14px] text-ink-2 hover:bg-ink/[0.045] hover:text-ink max-[430px]:px-1.5"
            >
              {site.nav.login.label}
            </Link>
            <Button variant="primary" size="sm" href={site.nav.cta.href}>
              {site.nav.cta.label}
            </Button>
          </div>
        </nav>
      </header>
    </>
  );
}
