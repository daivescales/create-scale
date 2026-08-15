"use client";

import { cn } from "@/lib/utils";
import { motion } from "motion/react";
import {
  useCallback,
  useRef,
  useState,
  type AnchorHTMLAttributes,
  type ButtonHTMLAttributes,
  type MouseEvent,
  type ReactNode,
} from "react";

const sizes = {
  sm: "px-4 py-2 text-sm",
  md: "px-6 py-3 text-sm",
  lg: "px-8 py-3.5 text-sm",
} as const;

const variants = {
  primary:
    "bg-red text-white rounded-full font-semibold shadow-[0_0_40px_-8px_rgba(232,39,42,0.7)] hover:shadow-[0_0_60px_-6px_rgba(232,39,42,0.95)] hover:bg-red-hot",
  outline:
    "bg-transparent rounded-full text-white border border-hairline hover:border-red",
  ghost: "bg-transparent rounded-full text-muted hover:text-white",
} as const;

type Variant = keyof typeof variants;
type Size = keyof typeof sizes;

type SharedProps = {
  variant?: Variant;
  size?: Size;
  magnetic?: boolean;
  className?: string;
  children?: ReactNode;
};

type ButtonAsButton = SharedProps &
  Omit<ButtonHTMLAttributes<HTMLButtonElement>, "href"> & {
    href?: undefined;
  };

type ButtonAsLink = SharedProps &
  AnchorHTMLAttributes<HTMLAnchorElement> & {
    href: string;
  };

export type ButtonProps = ButtonAsButton | ButtonAsLink;

function isTouchDevice() {
  return window.matchMedia("(pointer: coarse)").matches;
}

function prefersReducedMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export function Button({
  variant = "primary",
  size = "md",
  magnetic = false,
  className,
  children,
  ...props
}: ButtonProps) {
  const classes = cn(
    "relative inline-flex items-center justify-center overflow-hidden",
    "transition-all duration-300 active:scale-[0.97]",
    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red focus-visible:ring-offset-2 focus-visible:ring-offset-black",
    variants[variant],
    sizes[size],
    className,
  );

  const inner = (
    <>
      {variant === "primary" ? (
        <span
          aria-hidden
          className="pointer-events-none absolute inset-0 overflow-hidden"
        >
          <span className="absolute inset-y-0 left-0 w-1/3 -translate-x-full skew-x-[-20deg] bg-gradient-to-r from-transparent via-white/20 to-transparent opacity-0 transition-opacity duration-300 group-hover:animate-[shimmer_0.8s_ease] group-hover:opacity-100" />
        </span>
      ) : null}
      <span className="relative z-10">{children}</span>
    </>
  );

  const control = props.href ? (
    <a
      {...(props as AnchorHTMLAttributes<HTMLAnchorElement>)}
      href={props.href}
      className={cn(classes, "group")}
    >
      {inner}
    </a>
  ) : (
    <button
      {...(props as ButtonHTMLAttributes<HTMLButtonElement>)}
      type={(props as ButtonHTMLAttributes<HTMLButtonElement>).type ?? "button"}
      className={cn(classes, "group")}
    >
      {inner}
    </button>
  );

  if (!magnetic) return control;

  return <MagneticWrap>{control}</MagneticWrap>;
}

function MagneticWrap({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const [pos, setPos] = useState({ x: 0, y: 0 });

  const onMove = useCallback((event: MouseEvent<HTMLDivElement>) => {
    if (prefersReducedMotion() || isTouchDevice() || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const dx = event.clientX - (rect.left + rect.width / 2);
    const dy = event.clientY - (rect.top + rect.height / 2);
    setPos({
      x: Math.max(-8, Math.min(8, dx * 0.25)),
      y: Math.max(-8, Math.min(8, dy * 0.25)),
    });
  }, []);

  const onLeave = useCallback(() => {
    setPos({ x: 0, y: 0 });
  }, []);

  return (
    <motion.div
      ref={ref}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      animate={{ x: pos.x, y: pos.y }}
      transition={{ type: "spring", stiffness: 260, damping: 20 }}
      className="inline-flex"
    >
      {children}
    </motion.div>
  );
}
