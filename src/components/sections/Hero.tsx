"use client";

import { Reveal, SplitText } from "@/components/motion";
import { Button } from "@/components/ui/Button";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { VSL } from "@/components/VSL";
import { site } from "@/content/site";

export function Hero() {
  return (
    <section className="relative overflow-hidden pt-[118px] text-center">
      <div
        aria-hidden
        className="pointer-events-none absolute -top-[140px] left-1/2 h-[520px] w-[min(980px,150vw)] -translate-x-1/2 bg-[radial-gradient(ellipse_at_center,rgba(232,39,42,.09),transparent_66%)]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(rgba(11,11,12,.035)_1px,transparent_1px),linear-gradient(90deg,rgba(11,11,12,.035)_1px,transparent_1px)] bg-[size:56px_56px] [mask-image:radial-gradient(ellipse_65%_48%_at_50%_24%,#000_10%,transparent_76%)]"
      />

      <div className="relative mx-auto w-full max-w-[1080px] px-[22px] md:px-8">
        <div className="flex justify-center">
          <Eyebrow>{site.hero.eyebrow}</Eyebrow>
        </div>
        <SplitText
          as="h1"
          text={site.hero.headline}
          accentWord={site.hero.accentWord}
          className="balance mx-auto mt-[22px] max-w-[16ch] font-display text-[clamp(2.25rem,5.4vw,4rem)] font-extrabold leading-[0.99] tracking-[-0.038em]"
        />
        <Reveal delay={0.1}>
          <p className="balance mx-auto mt-[22px] max-w-[560px] text-[16.5px] leading-[1.68] text-ink-2 md:text-[17.5px]">
            {site.hero.sub}
          </p>
        </Reveal>
        <Reveal delay={0.18}>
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
        <div
          aria-hidden
          className="mx-auto mt-10 hidden h-[44px] w-px bg-gradient-to-b from-red to-transparent md:block"
        >
          <span className="mx-auto block h-1.5 w-1.5 rounded-full bg-red [animation:scroll-cue_2.1s_ease-in-out_infinite]" />
        </div>
      </div>
    </section>
  );
}
