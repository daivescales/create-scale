"use client";

import { ScrollProgress } from "@/components/motion";
import { Button } from "@/components/ui/Button";
import { Wordmark } from "@/components/Wordmark";
import { site } from "@/content/site";
import { cn } from "@/lib/utils";
import { useMotionValueEvent, useScroll } from "motion/react";
import Link from "next/link";
import { useState } from "react";

export function Navbar({ checkoutMode = false }: { checkoutMode?: boolean }) {
  const [scrolled, setScrolled] = useState(false);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (value) => {
    setScrolled(value > 28);
  });

  return (
    <>
      <ScrollProgress />
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 h-16 transition-all duration-[280ms]",
          scrolled
            ? "border-b border-line bg-paper/[0.86] backdrop-blur-[14px] backdrop-saturate-150"
            : "border-b border-transparent bg-transparent",
        )}
      >
        <nav className="mx-auto flex h-full max-w-[1120px] items-center justify-between px-[22px] md:px-8 max-[430px]:gap-2">
          <Wordmark className="tracking-[-0.042em] text-ink" />
          {checkoutMode ? (
            <Link
              href="/"
              className="whitespace-nowrap rounded-[9px] px-3 py-[9px] text-[14px] font-semibold text-ink hover:bg-ink/5 max-[430px]:px-1.5 max-[430px]:text-[13.5px]"
            >
              {site.ui.backHome}
            </Link>
          ) : (
          {checkoutMode ? (
            <Link
              href="/"
              className="whitespace-nowrap rounded-[9px] px-3 py-[9px] text-[14px] font-semibold text-ink hover:bg-ink/5 max-[430px]:px-1.5 max-[430px]:text-[13.5px]"
            >
              {site.ui.backHome}
            </Link>
          ) : (
            <div className="flex items-center gap-3 max-[430px]:gap-2">
              {site.nav.links.map((item) => (
                <Link
                  key={item.href}
                  href={item.href ?? "/"}
                  className="hidden whitespace-nowrap rounded-[9px] px-3 py-[9px] text-[14px] font-semibold text-ink hover:bg-ink/5 min-[431px]:inline-flex"
                >
                  {item.label}
                </Link>
              ))}
              <Link
                href={site.nav.login.href ?? "/login"}
                className="whitespace-nowrap rounded-[9px] px-3 py-[9px] text-[14px] font-semibold text-ink hover:bg-ink/5 max-[430px]:px-1.5 max-[430px]:text-[13.5px]"
              >
                {site.nav.login.label}
              </Link>
              <Button variant="primary" size="sm" href={site.nav.cta.href}>
                {site.nav.cta.label}
              </Button>
            </div>
          )}
        </nav>
      </header>
    </>
  );
}
