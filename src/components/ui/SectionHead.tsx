import { Label } from "@/components/ui/Label";
import type { ReactNode } from "react";

type SectionHeadProps = {
  eyebrow: string;
  split: ReactNode;
  lead?: string;
};

export function SectionHead({ eyebrow, split, lead }: SectionHeadProps) {
  return (
    <div className="mb-11 max-w-[720px]">
      <Label>{eyebrow}</Label>
      <div className="mt-5 font-display text-[clamp(1.6rem,3vw,2.3rem)] font-bold leading-[1.05] tracking-[-0.025em] text-white">
        {split}
      </div>
      {lead ? (
        <p className="mt-4 max-w-[620px] text-[15.5px] leading-[1.62] text-ash md:text-[16.5px]">
          {lead}
        </p>
      ) : null}
    </div>
  );
}
