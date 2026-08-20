import type { InsideCard } from "@/content/site";
import { cn } from "@/lib/utils";
import Image from "next/image";
import type { CSSProperties, ReactNode } from "react";

const TEX: Record<InsideCard["tex"], CSSProperties> = {
  grid: {
    backgroundImage:
      "linear-gradient(#26262C 1px,transparent 1px),linear-gradient(90deg,#26262C 1px,transparent 1px)",
    backgroundSize: "22px 22px",
  },
  dots: {
    backgroundImage: "radial-gradient(#26262C 1px,transparent 1px)",
    backgroundSize: "14px 14px",
  },
  diag: {
    backgroundImage:
      "repeating-linear-gradient(45deg,#26262C 0 1px,transparent 1px 12px)",
  },
};

export function ModuleCard({
  card,
  meta,
  className,
}: {
  card: InsideCard;
  meta?: ReactNode;
  className?: string;
}) {
  return (
    <article
      className={cn(
        "flex flex-col overflow-hidden rounded-[8px] border border-line bg-surface",
        "transition-[border-color,transform] duration-200 ease-brand",
        "hover:-translate-y-[2px] hover:border-red-line",
        className,
      )}
    >
      <div className="relative aspect-[16/9] border-b border-line">
        {card.image ? (
          <Image
            src={card.image}
            alt=""
            fill
            sizes="(min-width: 980px) 340px, (min-width: 640px) 50vw, 100vw"
            className="object-cover"
          />
        ) : (
          <div className="absolute inset-0 flex flex-col items-center justify-center bg-surface-2">
            <div
              aria-hidden
              className="absolute inset-0 opacity-50"
              style={TEX[card.tex]}
            />
            <p className="relative font-display text-[44px] font-bold text-white/[0.07]">
              {card.n}
            </p>
            <span aria-hidden className="relative mt-2 h-0.5 w-6 bg-red" />
          </div>
        )}
      </div>
      <div className="flex flex-1 flex-col p-5">
        <p className="font-mono text-[10px] font-medium uppercase tracking-[0.14em] text-red-text">
          {card.label}
        </p>
        <h3 className="mt-2.5 font-display text-[16px] font-semibold tracking-[-0.02em] text-white">
          {card.title}
        </h3>
        <p className="mt-2 text-[13.5px] leading-[1.55] text-ash">{card.body}</p>
        {meta}
      </div>
    </article>
  );
}
