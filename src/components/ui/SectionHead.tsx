import { Eyebrow } from "@/components/ui/Eyebrow";
import type { ReactNode } from "react";

type SectionHeadProps = {
  eyebrow: string;
  split: ReactNode;
  lead?: string;
};

export function SectionHead({ eyebrow, split, lead }: SectionHeadProps) {
  return (
    <div className="mx-auto mb-11 max-w-[660px] text-center">
      <Eyebrow>{eyebrow}</Eyebrow>
      <div className="mt-[18px] text-ink">{split}</div>
      {lead ? (
        <p className="mx-auto mt-4 max-w-[660px] text-[16.5px] leading-[1.66] text-balance text-ink md:text-[17.5px]">
          {lead}
        </p>
      ) : null}
    </div>
  );
}
