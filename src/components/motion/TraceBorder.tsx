"use client";

import { cn } from "@/lib/utils";
import type { CSSProperties, ReactNode } from "react";
import { usePrefersReducedMotion } from "./usePrefersReducedMotion";

type TraceBorderProps = {
  children: ReactNode;
  className?: string;
  radius?: string;
  inner?: string;
  thickness?: number;
  speed?: number;
  glow?: boolean;
  innerClassName?: string;
};

const MASK: CSSProperties = {
  WebkitMask: "linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0)",
  WebkitMaskComposite: "xor",
  maskComposite: "exclude",
};

const COMET =
  "conic-gradient(from var(--angle), transparent 0deg, rgba(232,39,42,.30) 16deg, #E8272A 30deg, #FF3B30 36deg, transparent 41deg, transparent 180deg, rgba(232,39,42,.30) 196deg, #E8272A 210deg, #FF3B30 216deg, transparent 221deg, transparent 360deg)";

export function TraceBorder({
  children,
  className,
  radius = "22px",
  inner = "20px",
  thickness = 1.5,
  speed = 9,
  glow = true,
  innerClassName,
}: TraceBorderProps) {
  const reduced = usePrefersReducedMotion();

  const ringBase: CSSProperties = {
    ...MASK,
    borderRadius: "inherit",
    padding: thickness,
  };

  return (
    <div
      className={cn("relative isolate", className)}
      style={{ borderRadius: radius, padding: thickness }}
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{ ...ringBase, background: "var(--color-red-trace)" }}
      />
      {!reduced ? (
        <>
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0"
            style={{
              ...ringBase,
              background: COMET,
              animation: `border-trace ${speed}s linear infinite`,
            }}
          />
          {glow ? (
            <div
              aria-hidden
              className="pointer-events-none absolute -z-10 opacity-[0.38]"
              style={{
                inset: 3,
                borderRadius: radius,
                background: COMET,
                animation: `border-trace ${speed}s linear infinite`,
                filter: "blur(18px)",
              }}
            />
          ) : null}
        </>
      ) : null}
      <div
        className={cn("relative z-[2] overflow-hidden bg-ink", innerClassName)}
        style={{ borderRadius: inner }}
      >
        {children}
      </div>
    </div>
  );
}
