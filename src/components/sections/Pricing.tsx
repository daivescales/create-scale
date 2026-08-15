"use client";

import { Counter, GlowBorder, SplitText, Stagger, StaggerItem } from "@/components/motion";
import { Button } from "@/components/ui/Button";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Section } from "@/components/ui/Section";
import { site } from "@/content/site";
import { Check, Lock } from "lucide-react";

export function Pricing() {
  const discount =
    site.pricing.compareAt > 0
      ? Math.round(
          ((site.pricing.compareAt - site.pricing.price) / site.pricing.compareAt) * 100,
        )
      : 0;

  return (
    <Section id="pricing">
      <div className="mx-auto max-w-3xl text-center">
        <Eyebrow dot>{site.pricing.eyebrow}</Eyebrow>
        <SplitText
          as="h2"
          text={site.pricing.headline}
          className="mt-4 font-display text-[clamp(2rem,5vw,4rem)] uppercase leading-[0.95] tracking-[-0.02em]"
        />
        <p className="mx-auto mt-5 max-w-2xl text-balance text-muted">{site.pricing.sub}</p>
      </div>

      <div className="mx-auto mt-12 max-w-lg">
        <GlowBorder radius="1.75rem" speed={8}>
          <div className="bg-surface p-8 md:p-10">
            {site.pricing.compareAt > 0 ? (
              <div className="flex items-center gap-3">
                <span className="text-2xl text-muted line-through">
                  ${site.pricing.compareAt}
                </span>
                <span className="rounded-full bg-red px-2 py-0.5 font-mono text-[10px] uppercase tracking-[0.2em] text-white">
                  {discount}% off
                </span>
              </div>
            ) : null}

            <p className="mt-2 font-display text-[clamp(3.5rem,10vw,5.5rem)] leading-none">
              <span className="align-super text-3xl">$</span>
              <Counter to={site.pricing.price} />
            </p>
            <p className="mt-2 text-xs text-muted">{site.pricing.billingNote}</p>

            <div className="my-8 h-px bg-hairline" />

            <Stagger className="space-y-3">
              {site.pricing.includes.map((item) => (
                <StaggerItem key={item} className="flex items-center gap-3 text-sm">
                  <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-[4px] bg-red/15 text-red">
                    <Check className="h-3.5 w-3.5" />
                  </span>
                  {item}
                </StaggerItem>
              ))}
            </Stagger>

            {site.pricing.urgency ? (
              <p className="mt-8 flex items-center justify-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-red">
                <span className="h-1.5 w-1.5 rounded-full bg-red [animation:pulse-dot_2s_ease-in-out_infinite]" />
                {site.pricing.urgency}
              </p>
            ) : null}

            <Button
              variant="primary"
              size="lg"
              magnetic
              href={site.pricing.cta.href}
              className="mt-8 w-full"
            >
              {site.pricing.cta.label}
            </Button>

            <p className="mt-4 text-center text-xs text-muted">{site.pricing.guarantee}</p>
            <p className="mt-4 flex items-center justify-center gap-2 font-mono text-[10px] uppercase tracking-[0.2em] text-muted">
              <Lock className="h-3 w-3" />
              Secure checkout via Whop
            </p>
          </div>
        </GlowBorder>
      </div>
    </Section>
  );
}
