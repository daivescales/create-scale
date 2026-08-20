import type { InsideCard } from "@/content/site";
import { site } from "@/content/site";
import { cn } from "@/lib/utils";
import Image from "next/image";
import type { CSSProperties, ReactNode } from "react";

const TEX: Record<InsideCard["tex"], CSSProperties> = {
  grid: {
    backgroundImage:
      "linear-gradient(#33343A 1px,transparent 1px),linear-gradient(90deg,#33343A 1px,transparent 1px)",
    backgroundSize: "24px 24px",
  },
  dots: {
    backgroundImage: "radial-gradient(#33343A 1px,transparent 1px)",
    backgroundSize: "15px 15px",
  },
  diag: {
    backgroundImage:
      "repeating-linear-gradient(45deg,#33343A 0 1px,transparent 1px 13px)",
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
      <div className="relative flex aspect-[16/9.5] items-center justify-center overflow-hidden border-b border-line bg-black px-4 text-center">
        {card.image ? (
          <Image
            src={card.image}
            alt=""
            fill
            sizes="(min-width: 980px) 340px, (min-width: 640px) 50vw, 100vw"
            className="object-cover"
          />
        ) : (
          <>
            <div
              aria-hidden
              className="absolute inset-0 opacity-[0.55]"
              style={TEX[card.tex]}
            />
            <span
              aria-hidden
              className="absolute inset-x-0 top-0 h-px bg-red-line"
            />
            <div className="relative z-[2]">
              <p className="font-display text-[clamp(19px,2.3vw,26px)] font-bold leading-none tracking-[-0.03em] text-white">
                {card.line1}
              </p>
              <p className="mt-1 font-serif text-[clamp(17px,2.1vw,23px)] italic leading-none text-white">
                {card.line2}
              </p>
            </div>
          </>
        )}
      </div>
      <div className="flex flex-1 flex-col p-[18px]">
        <div className="flex items-center justify-between gap-3">
          <p className="font-mono text-[10px] font-medium uppercase tracking-[0.14em] text-ash-dim">
            {card.label}
          </p>
          <span className="whitespace-nowrap rounded-[4px] bg-red-wash px-2.5 py-1 font-mono text-[9.5px] font-medium uppercase tracking-[0.1em] text-red-text">
            {site.inside.pill}
          </span>
        </div>
        <h3 className="mt-3 font-display text-[16.5px] font-semibold tracking-[-0.02em] text-white">
          {card.title}
        </h3>
        <p className="mt-2 text-[13.5px] leading-[1.55] text-ash">{card.body}</p>
        {meta}
      </div>
    </article>
  );
}
