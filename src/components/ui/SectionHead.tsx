import { Label } from "@/components/ui/Label";
import type { ReactNode } from "react";

type SectionHeadProps = {
  eyebrow: string;
  split: ReactNode;
  lead?: string;
};

export function SectionHead({ eyebrow, split, lead }: SectionHeadProps) {
  return (
    <div className="mx-auto mb-12 max-w-[680px] text-center">
      <Label center>{eyebrow}</Label>
      <div className="mt-4 font-display text-[clamp(1.75rem,3.4vw,2.6rem)] font-bold tracking-[-0.028em] text-balance text-white">
        {split}
      </div>
      {lead ? (
        <p className="mx-auto mt-4 max-w-[600px] text-[16px] leading-[1.62] text-ash">
          {lead}
        </p>
      ) : null}
    </div>
  );
}
