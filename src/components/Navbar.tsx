"use client";

import { Button } from "@/components/ui/Button";
import { Wordmark } from "@/components/Wordmark";
import { site } from "@/content/site";
import { cn } from "@/lib/utils";
import { Lock } from "lucide-react";
import { useMotionValueEvent, useScroll } from "motion/react";
import Link from "next/link";
import { useState } from "react";

export function Navbar({ checkoutMode = false }: { checkoutMode?: boolean }) {
  const [scrolled, setScrolled] = useState(false);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (value) => {
    setScrolled(value > 24);
  });

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 h-[60px] transition-[background-color,border-color,backdrop-filter] duration-200",
        scrolled
          ? "border-b border-line bg-bg/90 backdrop-blur-[10px]"
          : "border-b border-transparent bg-transparent",
      )}
    >
      <nav className="mx-auto flex h-full max-w-[1080px] items-center justify-between px-[22px] md:px-8">
        <Wordmark />
        {checkoutMode ? (
          <div className="flex items-center gap-4">
            <span className="hidden items-center gap-1.5 font-mono text-[10.5px] font-medium uppercase tracking-[0.14em] text-ash-dim sm:inline-flex">
              <Lock size={12} />
              Secure checkout
            </span>
            <Link
              href="/"
              className="text-[14px] text-ash transition-colors duration-200 hover:text-white"
            >
              {site.ui.backHome}
            </Link>
          </div>
        ) : (
          <div className="flex items-center gap-5">
            {site.nav.links.map((item) => (
              <Link
                key={item.href}
                href={item.href ?? "/"}
                className="hidden text-[14px] text-ash transition-colors duration-200 hover:text-white min-[431px]:inline"
              >
                {item.label}
              </Link>
            ))}
            <Button variant="primary" size="sm" href={site.nav.cta.href}>
              {site.nav.cta.label}
            </Button>
          </div>
        )}
      </nav>
    </header>
  );
}
