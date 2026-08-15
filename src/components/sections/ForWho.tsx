"use client";

import { SplitText, Stagger, StaggerItem } from "@/components/motion";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Section } from "@/components/ui/Section";
import { site } from "@/content/site";
import { Check, X } from "lucide-react";

export function ForWho() {
  return (
    <Section id="for-who">
      <div className="mx-auto max-w-3xl text-center">
        <Eyebrow dot>{site.forWho.eyebrow}</Eyebrow>
        <SplitText
          as="h2"
          text={site.forWho.headline}
          className="mt-4 font-display text-[clamp(2rem,5vw,4rem)] uppercase leading-[0.95] tracking-[-0.02em]"
        />
      </div>

      <div className="mt-12 grid gap-6 md:grid-cols-2">
        <article className="rounded-2xl border border-red/25 p-8 glass red-glow lg:-translate-y-3">
          <div className="flex items-center gap-3">
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-red text-white">
              <Check className="h-4 w-4" />
            </span>
            <h3 className="font-display text-2xl uppercase">{site.forWho.for.title}</h3>
          </div>
          <Stagger className="mt-6 space-y-4">
            {site.forWho.for.items.map((item) => (
              <StaggerItem key={item} className="flex items-start gap-3 text-sm">
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-red" />
                {item}
              </StaggerItem>
            ))}
          </Stagger>
        </article>

        <article className="rounded-2xl border border-hairline bg-surface/40 p-8">
          <div className="flex items-center gap-3">
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-surface-2 text-muted">
              <X className="h-4 w-4" />
            </span>
            <h3 className="font-display text-2xl uppercase text-muted">
              {site.forWho.notFor.title}
            </h3>
          </div>
          <Stagger className="mt-6 space-y-4">
            {site.forWho.notFor.items.map((item) => (
              <StaggerItem key={item} className="flex items-start gap-3 text-sm text-muted">
                <X className="mt-0.5 h-4 w-4 shrink-0 text-muted" />
                {item}
              </StaggerItem>
            ))}
          </Stagger>
        </article>
      </div>
    </Section>
  );
}
