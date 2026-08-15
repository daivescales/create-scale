import { cn } from "@/lib/utils";
import type { ReactNode } from "react";

type EyebrowProps = {
  children: ReactNode;
  dot?: boolean;
  className?: string;
};

export function Eyebrow({ children, dot = true, className }: EyebrowProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 rounded-full border border-line bg-card px-[14px] py-1.5 shadow-sm",
        className,
      )}
    >
      {dot ? (
        <span
          aria-hidden
          className="h-1.5 w-1.5 rounded-full bg-red [animation:pulse-dot_2s_ease-in-out_infinite]"
        />
      ) : null}
      <span className="font-mono text-[10.5px] font-medium uppercase tracking-[0.15em] text-ink">
        {children}
      </span>
    </span>
  );
}
