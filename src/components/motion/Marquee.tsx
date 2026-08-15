"use client";

import { cn } from "@/lib/utils";
import type { CSSProperties, ReactNode } from "react";
import { usePrefersReducedMotion } from "./usePrefersReducedMotion";

type MarqueeProps = {
  children: ReactNode;
  speed?: number;
  reverse?: boolean;
  pauseOnHover?: boolean;
  className?: string;
};

export function Marquee({
  children,
  speed = 40,
  reverse = false,
  pauseOnHover = true,
  className,
}: MarqueeProps) {
  const reduced = usePrefersReducedMotion();

  const style: CSSProperties = {
    animation: reduced ? "none" : `marquee ${speed}s linear infinite`,
    animationDirection: reverse ? "reverse" : "normal",
  };

  return (
    <div className={cn("overflow-hidden mask-fade-x group", className)}>
      <div
        className={cn(
          "flex w-max",
          pauseOnHover && !reduced && "group-hover:[animation-play-state:paused]",
        )}
        style={style}
      >
        <div className="flex shrink-0">{children}</div>
        <div className="flex shrink-0" aria-hidden>
          {children}
        </div>
      </div>
    </div>
  );
}
