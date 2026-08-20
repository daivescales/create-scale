"use client";

import { cn } from "@/lib/utils";
import {
  type AnchorHTMLAttributes,
  type ButtonHTMLAttributes,
  type ReactNode,
} from "react";

const sizes = {
  sm: "px-4 py-2.5 text-[13.5px]",
  md: "px-6 py-3 text-[14.5px]",
  lg: "px-7 py-3.5 text-[15px]",
} as const;

const variants = {
  primary: "bg-red-ink text-white hover:bg-red hover:-translate-y-[2px]",
  quiet:
    "bg-surface text-white border border-line hover:border-red-line hover:-translate-y-[2px]",
  ghost: "text-ash hover:text-white",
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
    "rounded-[8px] font-semibold tracking-[-0.01em] inline-flex items-center justify-center gap-2",
    "transition-[background-color,border-color,transform,color] duration-200 ease-brand",
    "active:translate-y-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-text",
    variants[variant],
    sizes[size],
    block && "w-full",
    className,
  );

  if (href) {
    const external = href.startsWith("http");
    return (
      <a
        {...(props as AnchorHTMLAttributes<HTMLAnchorElement>)}
        href={href}
        className={classes}
        target={external ? "_blank" : undefined}
        rel={external ? "noopener noreferrer" : undefined}
      >
        {children}
      </a>
    );
  }

  return (
    <button
      {...(props as ButtonHTMLAttributes<HTMLButtonElement>)}
      type={(props as ButtonHTMLAttributes<HTMLButtonElement>).type ?? "button"}
      className={classes}
    >
      {children}
    </button>
  );
}
