"use client";

import { cn } from "@/lib/utils";
import {
  type AnchorHTMLAttributes,
  type ButtonHTMLAttributes,
  type ReactNode,
} from "react";

const sizes = {
  sm: "px-[18px] py-[10px] text-sm rounded-[10px]",
  md: "px-[26px] py-[14px] text-[15px]",
  lg: "px-8 py-[16.5px] text-[15.5px]",
} as const;

const variants = {
  primary:
    "bg-red-ink text-white shadow-[0_6px_18px_-6px_rgba(217,31,34,.45)] hover:bg-red-hot hover:-translate-y-[1.5px] hover:shadow-[0_12px_28px_-8px_rgba(217,31,34,.55)]",
  quiet:
    "bg-card text-ink border border-line shadow-sm hover:-translate-y-[1.5px] hover:border-[rgba(11,11,12,.2)]",
  ink: "bg-ink text-white hover:bg-black hover:shadow-md",
} as const;

type Variant = keyof typeof variants;
type Size = keyof typeof sizes;

type Shared = {
  variant?: Variant;
  size?: Size;
  href?: string;
  block?: boolean;
  className?: string;
  children?: ReactNode;
};

type ButtonAsButton = Shared &
  Omit<ButtonHTMLAttributes<HTMLButtonElement>, "href"> & { href?: undefined };

type ButtonAsLink = Shared &
  AnchorHTMLAttributes<HTMLAnchorElement> & { href: string };

export type ButtonProps = ButtonAsButton | ButtonAsLink;

export function Button({
  variant = "primary",
  size = "md",
  href,
  block = false,
  className,
  children,
  ...props
}: ButtonProps) {
  const classes = cn(
    "rounded-xl font-semibold tracking-[-0.01em] inline-flex items-center justify-center gap-2",
    "transition-all duration-300 ease-brand active:scale-[0.985] overflow-hidden relative",
    "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-ink",
    variants[variant],
    sizes[size],
    block && "w-full",
    className,
  );

  const inner = (
    <>
      {variant === "primary" ? (
        <span
          aria-hidden
          className="pointer-events-none absolute inset-0 overflow-hidden"
        >
          <span className="absolute inset-y-0 left-0 w-[38%] -translate-x-full skew-x-[-20deg] bg-gradient-to-r from-transparent via-white/40 to-transparent opacity-0 transition-opacity duration-300 group-hover:animate-[shimmer_0.8s_ease] group-hover:opacity-100" />
        </span>
      ) : null}
      <span className="relative z-10 inline-flex items-center gap-2">{children}</span>
    </>
  );

  if (href) {
    const external = href.startsWith("http");
    return (
      <a
        {...(props as AnchorHTMLAttributes<HTMLAnchorElement>)}
        href={href}
        className={cn(classes, "group")}
        target={external ? "_blank" : undefined}
        rel={external ? "noopener noreferrer" : undefined}
      >
        {inner}
      </a>
    );
  }

  return (
    <button
      {...(props as ButtonHTMLAttributes<HTMLButtonElement>)}
      type={(props as ButtonHTMLAttributes<HTMLButtonElement>).type ?? "button"}
      className={cn(classes, "group")}
    >
      {inner}
    </button>
  );
}
