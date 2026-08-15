import { SplitText, Stagger, StaggerItem, TraceBorder } from "@/components/motion";
import { Button } from "@/components/ui/Button";
import { Section } from "@/components/ui/Section";
import { SectionHead } from "@/components/ui/SectionHead";
import { site } from "@/content/site";
import { priceParts } from "@/lib/money";
import { Check, Lock } from "lucide-react";

export function Offer() {
  const checkout = process.env.NEXT_PUBLIC_WHOP_CHECKOUT_URL;
  const parts = priceParts(site.offer.price, site.offer.currency);

  return (
    <Section id="offer" className="pt-0">
      <SectionHead
        eyebrow={site.offer.eyebrow}
        split={
          <SplitText
            as="h2"
            text={site.offer.headline}
            accentWord={site.offer.accentWord}
            className="font-display text-[clamp(1.8rem,3.6vw,2.8rem)] font-extrabold leading-[1.03] tracking-[-0.033em] text-ink"
          />
        }
      />
      <div className="mx-auto max-w-[600px]">
        <TraceBorder
          radius="22px"
          inner="20px"
          speed={9}
          innerClassName="bg-card"
        >
          <div className="p-8 md:p-10">
            <div className="flex flex-wrap items-end gap-[11px]">
              <p className="font-display text-[60px] font-extrabold leading-[0.92] tracking-[-0.048em] text-ink">
                <sup className="relative -top-[0.38em] mr-0.5 text-[0.38em] font-bold">
                  {parts.symbol}
                </sup>
                {parts.value}
              </p>
              <p className="pb-[7px] text-[14.5px] font-semibold text-ink">
                {site.offer.note}
              </p>
            </div>
            <div className="my-6 h-px bg-line" />
            <Stagger className="grid gap-[13px]">
              {site.offer.includes.map((item) => (
                <StaggerItem key={item.lead} className="flex items-start gap-3">
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md bg-red-wash">
                    <Check size={10} className="text-red-ink" />
                  </span>
                  <p className="text-[15px] leading-[1.5] text-ink">
                    <b className="font-semibold">{item.lead}</b> {item.rest}
                  </p>
                </StaggerItem>
              ))}
            </Stagger>
            <div className="mt-[26px]">
              {checkout ? (
                <Button variant="primary" size="lg" block href={checkout}>
                  {site.offer.cta}
                </Button>
              ) : process.env.NODE_ENV !== "production" ? (
                <p className="rounded-[10px] border border-red/40 bg-red-wash px-4 py-3 text-[13.5px] text-ink">
                  NEXT_PUBLIC_WHOP_CHECKOUT_URL is missing.
                </p>
              ) : (
                <Button variant="primary" size="lg" block disabled>
                  {site.offer.cta}
                </Button>
              )}
            </div>
            <p className="mt-4 flex items-center justify-center gap-1.5 font-mono text-[10.5px] font-medium uppercase tracking-[0.15em] text-ink">
              <Lock size={11} />
              {site.offer.secure}
            </p>
          </div>
        </TraceBorder>
      </div>
    </Section>
  );
}
