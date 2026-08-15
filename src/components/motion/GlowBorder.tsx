"use client";

import { cn } from "@/lib/utils";
import type { CSSProperties, ReactNode } from "react";
import { usePrefersReducedMotion } from "./usePrefersReducedMotion";

type GlowBorderProps = {
  children: ReactNode;
  className?: string;
  radius?: string;
  speed?: number;
  thickness?: number;
  glow?: boolean;
};

const CONIC =
  "conic-gradient(from var(--angle), transparent 0%, #E8272A 12%, #FF3B30 22%, transparent 38%, transparent 62%, #E8272A 74%, #FF3B30 84%, transparent 96%)";

export function GlowBorder({
  children,
  className,
  radius = "1.25rem",
  speed = 6,
  thickness = 2,
  glow = true,
}: GlowBorderProps) {
  const reduced = usePrefersReducedMotion();

  const frameStyle: CSSProperties = reduced
    ? {
        borderRadius: radius,
        padding: thickness,
        border: "1px solid rgba(232,39,42,0.5)",
        background: "#080808",
      }
    : {
        borderRadius: radius,
        padding: thickness,
        background: CONIC,
        animation: `spin-border ${speed}s linear infinite`,
        boxShadow: "inset 0 0 0 1px rgba(255,255,255,0.06)",
      };

  const innerRadius = `calc(${radius} - ${thickness}px)`;

  return (
    <div className={cn("relative", className)} style={{ borderRadius: radius }}>
      {glow && !reduced ? (
        <div
          aria-hidden
          className="pointer-events-none absolute -z-10 opacity-60"
          style={{
            inset: 0,
            borderRadius: radius,
            background: CONIC,
            animation: `spin-border ${speed}s linear infinite`,
            filter: "blur(22px)",
            transform: "scale(1.02)",
          }}
        />
      ) : null}
      <div className="relative h-full w-full" style={frameStyle}>
        <div
          className="h-full w-full overflow-hidden bg-black"
          style={{ borderRadius: innerRadius }}
        >
          {children}
        </div>
      </div>
    </div>
  );
}
