import { cn } from "@/lib/utils";
import type { ReactNode } from "react";

type SectionProps = {
  id?: string;
  className?: string;
  children: ReactNode;
};

export function Section({ id, className, children }: SectionProps) {
  return (
    <section
      id={id}
      className={cn("relative scroll-mt-[80px] py-[72px] md:py-[88px]", className)}
    >
      <div className="mx-auto w-full max-w-[1080px] px-[22px] md:px-8">{children}</div>
    </section>
  );
}
