import { cn } from "@/lib/utils";
import type { ReactNode } from "react";

type LabelProps = {
  children: ReactNode;
  className?: string;
  center?: boolean;
};

export function Label({ children, className, center = false }: LabelProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-3",
        center && "justify-center",
        className,
      )}
    >
      <span aria-hidden className="h-0.5 w-5 shrink-0 bg-red" />
      <span className="font-mono text-[10.5px] font-medium uppercase tracking-[0.14em] text-ash-dim">
        {children}
      </span>
    </span>
  );
}
