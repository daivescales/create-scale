"use client";

import { Reveal } from "@/components/motion";
import { AccentHeading } from "@/components/ui/AccentHeading";
import { Button } from "@/components/ui/Button";
import { Label } from "@/components/ui/Label";
import { VSL } from "@/components/VSL";
import { site } from "@/content/site";

export function Hero() {
  return (
    <section className="relative overflow-hidden pt-[112px] text-center">
      <div
        aria-hidden
        className="pointer-events-none absolute -top-[150px] left-1/2 h-[500px] w-[min(960px,150vw)] -translate-x-1/2 bg-[radial-gradient(ellipse_at_center,rgba(232,39,42,.08),transparent_66%)]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(rgba(11,11,12,.03)_1px,transparent_1px),linear-gradient(90deg,rgba(11,11,12,.03)_1px,transparent_1px)] bg-[size:54px_54px] [mask-image:radial-gradient(ellipse_62%_46%_at_50%_22%,#000_8%,transparent_76%)]"
      />

      <div className="relative mx-auto w-full max-w-[1120px] px-[22px] md:px-8">
        <div className="flex justify-center">
          <Label>{site.hero.eyebrow}</Label>
        </div>
        <Reveal>
          <AccentHeading
            as="h1"
            text={site.hero.headline}
            accentWord={site.hero.accentWord}
            className="mx-auto mt-5 max-w-[17ch] font-display text-[clamp(2.3rem,5.4vw,4.05rem)] font-extrabold leading-[0.98] tracking-[-0.04em] text-balance text-ink"
          />
        </Reveal>
        <Reveal delay={0.08}>
          <p className="mx-auto mt-5 max-w-[568px] text-[16.5px] leading-[1.66] text-balance text-ink md:text-[17.5px]">
            {site.hero.sub}
          </p>
        </Reveal>
        <Reveal delay={0.16}>
          <div className="mt-7 flex flex-wrap items-center justify-center gap-[11px]">
            <Button variant="primary" size="lg" href={site.hero.primaryCta.href}>
              {site.hero.primaryCta.label}
            </Button>
            <Button variant="quiet" size="lg" href={site.hero.secondaryCta.href}>
              {site.hero.secondaryCta.label}
            </Button>
          </div>
        </Reveal>
        <VSL />
      </div>
    </section>
  );
}
