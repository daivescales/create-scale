"use client";

import { cn } from "@/lib/utils";
import type { CSSProperties, ReactNode } from "react";
import { usePrefersReducedMotion } from "./usePrefersReducedMotion";

type MarqueeProps = {
  children: ReactNode;
  speed?: number;
  pauseOnHover?: boolean;
  className?: string;
};

export function Marquee({
  children,
  speed = 34,
  pauseOnHover = true,
  className,
}: MarqueeProps) {
  const reduced = usePrefersReducedMotion();
  const copies = [0, 1, 2, 3];
  const style: CSSProperties = {
    animation: reduced ? "none" : `marquee ${speed}s linear infinite`,
  };

  return (
    <div className={cn("mask-fade-x overflow-hidden group", className)}>
      <div
        className={cn(
          "flex w-max",
          pauseOnHover && !reduced && "group-hover:[animation-play-state:paused]",
        )}
        style={style}
      >
        {copies.map((copy) => (
          <div key={copy} className="flex shrink-0" aria-hidden={copy > 0}>
            {children}
          </div>
        ))}
      </div>
    </div>
  );
}
