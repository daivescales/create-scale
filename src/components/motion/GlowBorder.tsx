"use client";

import { cn } from "@/lib/utils";
import type { CSSProperties, ReactNode } from "react";
import { usePrefersReducedMotion } from "./usePrefersReducedMotion";

type GlowBorderProps = {
  children: ReactNode;
  className?: string;
  radius?: string;
  inner?: string;
  speed?: number;
  thickness?: number;
  glow?: boolean;
  innerClassName?: string;
};

const RING =
  "conic-gradient(from var(--angle), rgba(232,39,42,.2) 0%, #E8272A 12%, #FF3B30 21%, rgba(232,39,42,.2) 36%, rgba(232,39,42,.2) 62%, #E8272A 74%, #FF3B30 83%, rgba(232,39,42,.2) 97%)";

const GLOW =
  "conic-gradient(from var(--angle), transparent 0%, #E8272A 14%, #FF3B30 22%, transparent 36%, transparent 62%, #E8272A 74%, transparent 96%)";

export function GlowBorder({
  children,
  className,
  radius = "22px",
  inner = "20px",
  speed = 6.5,
  thickness = 2,
  glow = true,
  innerClassName,
}: GlowBorderProps) {
  const reduced = usePrefersReducedMotion();

  const ringStyle: CSSProperties = {
    borderRadius: radius,
    padding: thickness,
    background: RING,
    animation: `spin-border ${speed}s linear infinite`,
    WebkitMask: "linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0)",
    WebkitMaskComposite: "xor",
    maskComposite: "exclude",
  };

  if (reduced) {
    return (
      <div
        className={cn("relative isolate", className)}
        style={{
          borderRadius: radius,
          padding: thickness,
          border: "1px solid rgba(232,39,42,.45)",
        }}
      >
        <div
          className={cn("relative z-[2] overflow-hidden bg-ink", innerClassName)}
          style={{ borderRadius: inner }}
        >
          {children}
        </div>
      </div>
    );
  }

  return (
    <div className={cn("relative isolate", className)} style={{ borderRadius: radius, padding: thickness }}>
      {glow ? (
        <div
          aria-hidden
          className="pointer-events-none absolute -z-10 opacity-[0.32]"
          style={{
            inset: 2,
            borderRadius: radius,
            background: GLOW,
            animation: `spin-border ${speed}s linear infinite`,
            filter: "blur(26px)",
          }}
        />
      ) : null}
      <div aria-hidden className="pointer-events-none absolute inset-0" style={ringStyle} />
      <div
        className={cn("relative z-[2] overflow-hidden bg-ink", innerClassName)}
        style={{ borderRadius: inner }}
      >
        {children}
      </div>
    </div>
  );
}
