"use client";

import { Reveal } from "@/components/motion";
import { AccentHeading } from "@/components/ui/AccentHeading";
import { Button } from "@/components/ui/Button";
import { Label } from "@/components/ui/Label";
import { VSL } from "@/components/VSL";
import { site } from "@/content/site";

export function Hero() {
  return (
    <section className="relative pt-[108px] pb-2 text-center">
      <div className="relative mx-auto w-full max-w-[1120px] px-[22px] md:px-8">
        <Label center>{site.hero.eyebrow}</Label>
        <Reveal>
          <AccentHeading
            as="h1"
            text={site.hero.headline}
            accentWord={site.hero.accentWord}
            className="mx-auto mt-5 max-w-[17ch] font-display text-[clamp(2.2rem,4.8vw,3.6rem)] font-bold leading-[1.04] tracking-[-0.03em] text-balance text-white"
          />
        </Reveal>
        <Reveal delay={0.05}>
          <p className="mx-auto mt-5 max-w-[580px] text-[16.5px] leading-[1.62] text-ash">
            {site.hero.sub}
          </p>
        </Reveal>
        <Reveal delay={0.1}>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Button variant="primary" size="lg" href={site.hero.primaryCta.href}>
              {site.hero.primaryCta.label}
            </Button>
            <Button variant="quiet" size="lg" href={site.hero.secondaryCta.href}>
              {site.hero.secondaryCta.label}
            </Button>
          </div>
        </Reveal>
        <Reveal delay={0.15}>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-3 font-mono text-[10.5px] font-medium uppercase tracking-[0.14em] text-ash-dim">
            {site.hero.micro.map((item, index) => (
              <span key={item} className="inline-flex items-center gap-3">
                {index > 0 ? (
                  <span aria-hidden className="h-2.5 w-px bg-line" />
                ) : null}
                {item}
              </span>
            ))}
          </div>
        </Reveal>
        <VSL />
      </div>
    </section>
  );
}
