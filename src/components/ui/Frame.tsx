import { cn } from "@/lib/utils";
import type { ReactNode } from "react";

type FrameProps = {
  children: ReactNode;
  className?: string;
  as?: "div" | "section";
  flush?: boolean;
};

export function Frame({
  children,
  className,
  as: Tag = "div",
  flush = false,
}: FrameProps) {
  return (
    <Tag
      className={cn(
        "overflow-hidden rounded-[10px] border border-line border-t-2 border-t-red",
        flush ? "bg-[#08080A]" : "bg-surface",
        className,
      )}
    >
      {children}
    </Tag>
  );
}
