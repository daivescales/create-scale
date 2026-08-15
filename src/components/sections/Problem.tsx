"use client";

import { Reveal, SplitText, Stagger, StaggerItem } from "@/components/motion";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Section } from "@/components/ui/Section";
import { site } from "@/content/site";

export function Problem() {
  return (
    <Section id="problem">
      <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
        <div className="lg:sticky lg:top-32 lg:self-start">
          <Eyebrow dot>{site.problem.eyebrow}</Eyebrow>
          <SplitText
            as="h2"
            text={site.problem.headline}
            className="mt-4 font-display text-[clamp(2rem,4.5vw,3.75rem)] uppercase leading-[0.95] tracking-[-0.02em]"
          />
          <Reveal delay={0.2}>
            <p className="mt-6 max-w-xl leading-relaxed text-muted">
              {site.problem.body}
            </p>
          </Reveal>
        </div>

        <Stagger className="flex flex-col gap-4">
          {site.problem.points.map((point, index) => (
            <StaggerItem key={point.title}>
              <article className="group relative overflow-hidden rounded-2xl border border-hairline p-7 glass transition-all duration-[400ms] hover:-translate-y-1 hover:border-red/40">
                <span
                  aria-hidden
                  className="absolute top-4 right-5 font-display text-7xl text-white/[0.04]"
                >
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span
                  aria-hidden
                  className="absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100 bg-[radial-gradient(ellipse_at_top_left,rgba(232,39,42,0.16),transparent_60%)]"
                />
                <span
                  aria-hidden
                  className="absolute top-0 left-0 h-full w-px origin-top scale-y-0 bg-red transition-transform duration-500 group-hover:scale-y-100"
                />
                <h3 className="relative font-display text-xl uppercase tracking-tight">
                  {point.title}
                </h3>
                <p className="relative mt-3 text-sm leading-relaxed text-muted">
                  {point.body}
                </p>
              </article>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </Section>
  );
}
