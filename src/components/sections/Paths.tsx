"use client";

import { SplitText, Stagger, StaggerItem } from "@/components/motion";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Section } from "@/components/ui/Section";
import { site } from "@/content/site";
import type { PathContent } from "@/content/types";
import { cn } from "@/lib/utils";
import { Check, Zap } from "lucide-react";
import { useState, type MouseEvent } from "react";

type Accent = "physical" | "digital";

function PathCard({
  path,
  accent,
}: {
  path: PathContent;
  accent: Accent;
}) {
  const [glow, setGlow] = useState({ x: 50, y: 50, on: false });

  const onMove = (event: MouseEvent<HTMLDivElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    setGlow({
      x: ((event.clientX - rect.left) / rect.width) * 100,
      y: ((event.clientY - rect.top) / rect.height) * 100,
      on: true,
    });
  };

  return (
    <div
      onMouseMove={onMove}
      onMouseLeave={() => setGlow((g) => ({ ...g, on: false }))}
      className="group relative h-full overflow-hidden p-8 transition-transform duration-300 hover:-translate-y-0.5 md:p-10"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        style={{
          background: `radial-gradient(420px circle at ${glow.x}% ${glow.y}%, rgba(232,39,42,0.12), transparent 55%)`,
        }}
      />
      <div className="relative flex h-full flex-col">
        <span
          className={cn(
            "inline-flex w-fit rounded-full px-3 py-1 font-mono text-[10px] uppercase tracking-[0.2em]",
            accent === "digital"
              ? "bg-red text-white"
              : "border border-hairline text-muted",
          )}
        >
          {path.tag}
        </span>
        <h3 className="mt-5 font-display text-[clamp(1.75rem,3vw,2.75rem)] uppercase leading-none">
          {path.title}
        </h3>
        <p className="mt-2 text-sm text-muted">{path.subtitle}</p>

        <div className="mt-8 grid grid-cols-2 gap-3">
          <div className="glass rounded-xl border border-hairline p-4">
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted">
              Rail
            </p>
            <p className="mt-1 font-display text-lg uppercase">{path.rail}</p>
          </div>
          <div className="glass rounded-xl border border-hairline p-4">
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted">
              Your deal
            </p>
            <p className="mt-1 font-display text-lg uppercase">{path.deal}</p>
            <p className="mt-1 text-xs text-muted">{path.dealDetail}</p>
          </div>
        </div>

        <blockquote className="mt-8 border-l-2 border-red pl-5">
          <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted">
            Why this rail
          </p>
          <p className="mt-2 text-sm leading-relaxed text-muted">{path.why}</p>
        </blockquote>

        <Stagger delay={0.05} className="mt-8 space-y-3">
          {path.deliverables.map((item) => (
            <StaggerItem key={item} className="flex items-center gap-3 text-sm">
              <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-[4px] bg-red/15 text-red">
                <Check className="h-3.5 w-3.5" />
              </span>
              {item}
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </div>
  );
}

export function Paths() {
  return (
    <Section id="paths">
      <div className="mx-auto max-w-3xl text-center">
        <Eyebrow dot>{site.paths.eyebrow}</Eyebrow>
        <SplitText
          as="h2"
          text={site.paths.headline}
          className="mt-4 font-display text-[clamp(2rem,5vw,4rem)] uppercase leading-[0.95] tracking-[-0.02em]"
        />
        <p className="mx-auto mt-5 max-w-2xl text-balance text-muted">{site.paths.sub}</p>
      </div>

      <div className="relative mt-14 grid items-stretch lg:grid-cols-2 lg:gap-0">
        <div className="border-b border-hairline lg:border-r lg:border-b-0">
          <PathCard path={site.paths.physical} accent="physical" />
        </div>
        <div className="relative">
          <div
            aria-hidden
            className="absolute top-1/2 left-0 hidden h-24 w-px -translate-y-1/2 bg-gradient-to-b from-transparent via-red to-transparent lg:block"
          />
          <PathCard path={site.paths.digital} accent="digital" />
        </div>
        <div className="absolute top-1/2 left-1/2 z-10 flex h-14 w-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-red/40 bg-black font-display text-sm red-glow">
          OR
        </div>
      </div>

      <div className="mx-auto mt-14 flex max-w-3xl items-start gap-3 rounded-2xl border border-hairline px-6 py-5 text-sm text-balance text-muted glass">
        <Zap className="mt-0.5 h-4 w-4 shrink-0 text-red" />
        <p>{site.paths.footnote}</p>
      </div>
    </Section>
  );
}
