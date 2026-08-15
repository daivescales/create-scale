import type { InsideCard } from "@/content/site";
import { site } from "@/content/site";
import { cn } from "@/lib/utils";
import Image from "next/image";
import type { CSSProperties, ReactNode } from "react";

const ART: Record<InsideCard["art"], string> = {
  a1: "radial-gradient(ellipse at 28% 18%,rgba(232,39,42,.55),transparent 62%),linear-gradient(155deg,#4A0C0E,#0B0B0C 78%)",
  a2: "radial-gradient(ellipse at 76% 24%,rgba(232,39,42,.34),transparent 60%),linear-gradient(155deg,#231012,#0B0B0C 76%)",
  a3: "radial-gradient(ellipse at 50% 80%,rgba(232,39,42,.56),transparent 60%),linear-gradient(200deg,#1C1216,#0B0B0C 74%)",
  a4: "radial-gradient(ellipse at 18% 84%,rgba(232,39,42,.4),transparent 60%),linear-gradient(140deg,#1E0A0B,#0B0B0C 78%)",
  a5: "radial-gradient(ellipse at 50% 10%,rgba(232,39,42,.5),transparent 66%),linear-gradient(170deg,#2B0D0F,#0B0B0C 80%)",
  a6: "radial-gradient(ellipse at 78% 74%,rgba(232,39,42,.5),transparent 60%),linear-gradient(125deg,#191216,#0B0B0C 76%)",
};

const TEX: Record<InsideCard["tex"], CSSProperties> = {
  grid: {
    backgroundImage:
      "linear-gradient(rgba(255,255,255,.09) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.09) 1px,transparent 1px)",
    backgroundSize: "26px 26px",
  },
  dots: {
    backgroundImage: "radial-gradient(rgba(255,255,255,.16) 1px,transparent 1px)",
    backgroundSize: "15px 15px",
  },
  rings: {
    backgroundImage:
      "repeating-radial-gradient(circle at 50% 50%,rgba(255,255,255,.09) 0 1px,transparent 1px 22px)",
  },
  diag: {
    backgroundImage:
      "repeating-linear-gradient(45deg,rgba(255,255,255,.07) 0 1px,transparent 1px 13px)",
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
        "group relative flex flex-col overflow-hidden rounded-[14px] bg-card shadow-sm",
        "transition-[transform,box-shadow] duration-300 ease-brand",
        "hover:-translate-y-[3px] hover:shadow-[0_10px_30px_-12px_rgba(232,39,42,.35)]",
        className,
      )}
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 z-10 rounded-[inherit] p-px"
        style={{
          background: "var(--color-line)",
          WebkitMask: "linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0)",
          WebkitMaskComposite: "xor",
          maskComposite: "exclude",
        }}
      />
      <div
        aria-hidden
        className="card-border pointer-events-none absolute inset-0 z-10 rounded-[inherit] p-px"
        style={{
          background:
            "conic-gradient(from -45deg, #E8272A 0turn, #E8272A calc(var(--draw) * 1turn), transparent calc(var(--draw) * 1turn))",
          WebkitMask: "linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0)",
          WebkitMaskComposite: "xor",
          maskComposite: "exclude",
        }}
      />
      <div className="relative flex aspect-[16/9.6] flex-col items-center justify-center overflow-hidden p-4 text-center">
        {card.image ? (
          <Image
            src={card.image}
            alt=""
            fill
            sizes="(min-width: 980px) 360px, (min-width: 640px) 50vw, 100vw"
            className="object-cover"
          />
        ) : (
          <div className="absolute inset-0" style={{ background: ART[card.art] }} />
        )}
        <div
          aria-hidden
          className="absolute inset-0 opacity-50"
          style={TEX[card.tex]}
        />
        <div
          aria-hidden
          className="absolute inset-0 bg-[linear-gradient(180deg,rgba(0,0,0,.04),rgba(0,0,0,.34))]"
        />
        <div className="relative z-[2]">
          <p className="font-display text-[clamp(20px,2.5vw,29px)] font-extrabold leading-none tracking-[-0.035em] text-white [text-shadow:0_2px_18px_rgba(0,0,0,.4)]">
            {card.line1}
          </p>
          <p className="mt-0.5 font-serif text-[clamp(17px,2.1vw,25px)] leading-none text-white italic opacity-[0.96] [text-shadow:0_2px_18px_rgba(0,0,0,.4)]">
            {card.line2}
          </p>
        </div>
      </div>
      <div className="flex flex-1 flex-col p-[17px_18px_20px]">
        <div className="flex items-center justify-between gap-2">
          <p className="font-mono text-[10.5px] font-medium uppercase tracking-[0.15em] text-ink">
            {card.label}
          </p>
          <span className="rounded-full bg-red-wash px-2.5 py-[5px] font-mono text-[9.5px] font-medium uppercase tracking-[0.11em] text-red-ink">
            {site.inside.pill}
          </span>
        </div>
        <h3 className="mt-3 font-display text-[18px] font-bold tracking-[-0.022em] text-ink">
          {card.title}
        </h3>
        <p className="mt-[7px] text-[14px] leading-[1.55] text-ink">{card.body}</p>
        {meta}
      </div>
    </article>
  );
}
