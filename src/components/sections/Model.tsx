"use client";

import { SplitText, Stagger, StaggerItem } from "@/components/motion";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Section } from "@/components/ui/Section";
import { site } from "@/content/site";
import { cn } from "@/lib/utils";
import { motion, useMotionValueEvent, useScroll, useTransform } from "motion/react";
import { useRef, useState } from "react";

export function Model() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 70%", "end 60%"],
  });
  const scale = useTransform(scrollYProgress, [0, 1], [0, 1]);
  const [active, setActive] = useState(0);

  useMotionValueEvent(scrollYProgress, "change", (value) => {
    if (value >= 0.75) setActive(3);
    else if (value >= 0.45) setActive(2);
    else if (value >= 0.15) setActive(1);
    else setActive(0);
  });

  return (
    <Section id="model">
      <div className="mx-auto max-w-3xl text-center">
        <Eyebrow dot>{site.model.eyebrow}</Eyebrow>
        <SplitText
          as="h2"
          text={site.model.headline}
          className="mt-4 font-display text-[clamp(2rem,5vw,4rem)] uppercase leading-[0.95] tracking-[-0.02em]"
        />
        <p className="mx-auto mt-5 max-w-2xl text-balance text-muted">{site.model.sub}</p>
      </div>

      <div ref={ref} className="relative mt-16 lg:mt-20">
        <div className="absolute top-7 left-[27px] h-[calc(100%-56px)] w-px bg-hairline lg:top-7 lg:right-16 lg:left-16 lg:h-px lg:w-auto" />
        <motion.div
          className="absolute top-7 left-[27px] h-[calc(100%-56px)] w-px origin-top bg-gradient-to-b from-red to-red-hot lg:hidden"
          style={{ scaleY: scale }}
        />
        <motion.div
          className="absolute top-7 right-16 left-16 hidden h-px origin-left bg-gradient-to-r from-red to-red-hot lg:block"
          style={{ scaleX: scale }}
        />

        <Stagger className="relative grid gap-12 lg:grid-cols-3 lg:gap-8">
          {site.model.steps.map((step, index) => {
            const on = index < active;
            return (
              <StaggerItem key={step.number} className="relative pl-16 lg:pl-0 lg:pt-0">
                <div
                  className={cn(
                    "absolute top-0 left-0 flex h-14 w-14 items-center justify-center rounded-full border bg-black font-mono text-sm transition-all duration-500 lg:relative lg:mx-auto lg:mb-8",
                    on ? "border-red red-glow text-red" : "border-hairline text-muted",
                  )}
                >
                  {step.number}
                </div>
                <h3 className="font-display text-2xl uppercase tracking-tight lg:text-center">
                  {step.title}
                </h3>
                <p className="mt-3 max-w-xs text-sm leading-relaxed text-muted lg:mx-auto lg:text-center">
                  {step.body}
                </p>
              </StaggerItem>
            );
          })}
        </Stagger>
      </div>
    </Section>
  );
}
