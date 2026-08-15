"use client";

import { SplitText } from "@/components/motion";
import { Button } from "@/components/ui/Button";
import { site } from "@/content/site";

export function FinalCTA() {
  return (
    <section className="relative overflow-hidden border-t border-hairline py-32 md:py-44">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_bottom,rgba(232,39,42,0.28),transparent_60%)]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -right-24 bottom-0 h-[420px] w-[420px] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(232,39,42,0.18),transparent_65%)] blur-[60px] [animation:float-slow_10s_ease-in-out_infinite]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:64px_64px] [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_75%)]"
      />

      <div className="relative z-10 mx-auto max-w-4xl px-5 text-center md:px-8">
        <SplitText
          as="h2"
          text={site.finalCta.headline}
          className="font-display text-[clamp(2.5rem,7vw,6rem)] uppercase leading-[0.9] text-balance"
        />
        <p className="mt-5 text-lg text-muted">{site.finalCta.sub}</p>
        <div className="mt-10">
          <Button
            variant="primary"
            size="lg"
            magnetic
            href={site.finalCta.cta.href}
            className="px-10 py-5 text-base"
          >
            {site.finalCta.cta.label}
          </Button>
        </div>
        <p className="mt-6 flex flex-wrap items-center justify-center gap-3 font-mono text-[10px] uppercase tracking-[0.2em] text-muted">
          <span>No code required</span>
          <span aria-hidden className="h-1.5 w-1.5 rotate-45 bg-red" />
          <span>Lifetime access</span>
          <span aria-hidden className="h-1.5 w-1.5 rotate-45 bg-red" />
          <span>Instant delivery</span>
        </p>
      </div>
    </section>
  );
}
