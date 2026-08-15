"use client";

import { Counter, SplitText, Stagger, StaggerItem } from "@/components/motion";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Section } from "@/components/ui/Section";
import { site } from "@/content/site";
import { Quote } from "lucide-react";
import Image from "next/image";

export function Results() {
  return (
    <Section id="results">
      <div className="mx-auto max-w-3xl text-center">
        <Eyebrow dot>{site.results.eyebrow}</Eyebrow>
        <SplitText
          as="h2"
          text={site.results.headline}
          className="mt-4 font-display text-[clamp(2rem,5vw,4rem)] uppercase leading-[0.95] tracking-[-0.02em]"
        />
        {/* TODO: DELETE THIS BANNER BEFORE LAUNCH */}
        <p className="mt-6 rounded-xl border border-red/40 bg-red/5 px-5 py-3 font-mono text-xs text-red">
          {site.results.sub}
        </p>
      </div>

      <div className="mt-14 grid grid-cols-2 gap-8 md:grid-cols-4">
        {site.results.stats.map((stat, index) => (
          <div
            key={stat.label}
            className={index < site.results.stats.length - 1 ? "md:border-r md:border-hairline" : ""}
          >
            <p className="font-display text-[clamp(2.5rem,6vw,4.5rem)] leading-none red-text-glow">
              <Counter
                to={stat.value}
                prefix={"prefix" in stat ? stat.prefix : undefined}
                suffix={"suffix" in stat ? stat.suffix : undefined}
              />
            </p>
            <p className="mt-2 font-mono text-[11px] uppercase tracking-[0.2em] text-muted">
              {stat.label}
            </p>
          </div>
        ))}
      </div>

      <Stagger className="mt-14 grid gap-4 lg:grid-cols-3">
        {site.results.testimonials.map((item, index) => (
          <StaggerItem key={`${item.handle}-${index}`}>
            <article className="relative rounded-2xl border border-hairline p-7 glass">
              <Quote className="absolute top-6 left-6 h-6 w-6 text-red opacity-40" />
              <p className="mt-8 text-sm leading-relaxed">{item.quote}</p>
              <div className="mt-6 flex items-center gap-3">
                <Image
                  src={item.avatar}
                  alt=""
                  width={48}
                  height={48}
                  className="h-12 w-12 rounded-full ring-2 ring-red object-cover"
                />
                <div>
                  <p className="font-semibold">{item.name}</p>
                  <p className="text-xs text-muted">{item.handle}</p>
                </div>
              </div>
            </article>
          </StaggerItem>
        ))}
      </Stagger>
    </Section>
  );
}
