import { cn } from "@/lib/utils";
import type { ReactNode } from "react";

type EyebrowProps = {
  children: ReactNode;
  dot?: boolean;
  className?: string;
};

export function Eyebrow({ children, dot = false, className }: EyebrowProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-muted",
        className,
      )}
    >
      {dot ? (
        <span
          aria-hidden
          className="h-1.5 w-1.5 rounded-full bg-red [animation:pulse-dot_2s_ease-in-out_infinite]"
        />
      ) : null}
      {children}
    </span>
  );
}
