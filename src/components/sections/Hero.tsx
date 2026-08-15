"use client";

import { Reveal, SplitText, Stagger, StaggerItem } from "@/components/motion";
import { Button } from "@/components/ui/Button";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { VSL } from "@/components/VSL";
import { site } from "@/content/site";

export function Hero() {
  return (
    <section className="relative min-h-screen overflow-hidden pt-28 pb-16 md:pt-36 md:pb-24">
      <div
        aria-hidden
        className="pointer-events-none absolute -top-40 left-1/2 h-[600px] w-[900px] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(232,39,42,0.22),transparent_65%)] blur-[80px] [animation:float-slow_8s_ease-in-out_infinite]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:64px_64px] [mask-image:radial-gradient(ellipse_at_center,black_40%,transparent_75%)]"
      />

      <div className="relative z-10 mx-auto flex max-w-[1100px] flex-col items-center px-5 text-center md:px-8">
        <Reveal delay={0}>
          <div className="glass inline-flex rounded-full px-4 py-1.5">
            <Eyebrow dot>{site.hero.eyebrow}</Eyebrow>
          </div>
        </Reveal>

        <SplitText
          as="h1"
          text={site.hero.headline}
          accentWord={site.hero.headlineAccentWord}
          delay={0.1}
          className="mt-6 font-display text-[clamp(2.75rem,7.5vw,7rem)] uppercase leading-[0.88] tracking-[-0.02em]"
        />

        <Reveal delay={0.35}>
          <p className="mx-auto mt-7 max-w-2xl text-center text-base leading-relaxed text-balance text-muted md:text-lg">
            {site.hero.sub}
          </p>
        </Reveal>

        <Stagger delay={0.5} className="mt-8 flex flex-col items-center gap-3 sm:flex-row">
          <StaggerItem>
            <Button variant="primary" size="lg" magnetic href={site.hero.primaryCta.href}>
              {site.hero.primaryCta.label}
            </Button>
          </StaggerItem>
          <StaggerItem>
            <Button variant="outline" size="lg" href={site.hero.secondaryCta.href}>
              {site.hero.secondaryCta.label}
            </Button>
          </StaggerItem>
        </Stagger>

        <div className="mt-14 w-full md:mt-20">
          <VSL />
        </div>

        <Reveal delay={0.15}>
          <p className="mt-5 text-sm text-muted">{site.hero.underVideo}</p>
        </Reveal>

        <div className="mt-8">
          <Button variant="primary" size="lg" magnetic href={site.hero.primaryCta.href}>
            {site.hero.primaryCta.label}
          </Button>
        </div>
      </div>

      <div className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-3 md:flex">
        <span className="font-mono text-[10px] tracking-[0.3em] text-muted">SCROLL</span>
        <span className="relative h-14 w-px overflow-hidden bg-gradient-to-b from-red to-transparent">
          <span className="absolute left-1/2 h-1.5 w-1.5 -translate-x-1/2 rounded-full bg-red [animation:pulse-dot_2s_linear_infinite]" />
        </span>
      </div>
    </section>
  );
}
