import { AccentHeading } from "@/components/ui/AccentHeading";
import { Button } from "@/components/ui/Button";
import { Frame } from "@/components/ui/Frame";
import { Section } from "@/components/ui/Section";
import { SectionHead } from "@/components/ui/SectionHead";
import { site } from "@/content/site";
import { priceParts } from "@/lib/money";
import { Check, Lock } from "lucide-react";

export function Offer() {
  const parts = priceParts(site.offer.price, site.offer.currency);

  return (
    <Section id="offer">
      <SectionHead
        eyebrow={site.offer.eyebrow}
        split={
          <AccentHeading
            as="h2"
            text={site.offer.headline}
            accentWord={site.offer.accentWord}
          />
        }
      />
      <div className="max-w-[560px]">
        <Frame>
          <div className="p-7 md:p-8">
            <div className="flex flex-wrap items-end gap-3">
              <p className="font-display text-[52px] font-bold leading-none tracking-[-0.04em] text-white">
                <sup className="relative -top-[0.4em] mr-0.5 text-[0.4em] font-bold">
                  {parts.symbol}
                </sup>
                {parts.value}
              </p>
              <p className="pb-2 text-[14px] text-ash-dim">{site.offer.note}</p>
            </div>
            <div className="my-6 border-t border-line-2" />
            <ul className="space-y-3.5">
              {site.offer.includes.map((item) => (
                <li key={item.lead} className="flex items-start gap-3">
                  <Check size={14} className="mt-1 shrink-0 text-red" />
                  <p className="text-[14.5px] leading-[1.5] text-ash">
                    <b className="font-semibold text-white">{item.lead}</b>{" "}
                    {item.rest}
                  </p>
                </li>
              ))}
            </ul>
            <div className="mt-7">
              <Button variant="primary" size="lg" block href="/checkout">
                {site.offer.cta}
              </Button>
            </div>
            <p className="mt-4 text-center text-[13px] font-semibold text-white">
              {site.offer.refund}
            </p>
            <p className="mt-1 text-center text-[12.5px] text-ash-dim">
              {site.offer.refundDetail} {site.offer.statutory}
            </p>
            <p className="mt-4 flex items-center justify-center gap-1.5 font-mono text-[10.5px] font-medium uppercase tracking-[0.14em] text-ash-dim">
              <Lock size={12} />
              {site.offer.secure}
            </p>
          </div>
        </Frame>
      </div>
    </Section>
  );
}
