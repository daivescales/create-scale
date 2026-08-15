import { GlowBorder, SplitText, Stagger, StaggerItem } from "@/components/motion";
import { Button } from "@/components/ui/Button";
import { Section } from "@/components/ui/Section";
import { SectionHead } from "@/components/ui/SectionHead";
import { site } from "@/content/site";
import { formatMoney, priceParts } from "@/lib/money";
import { Check, Lock } from "lucide-react";

export function Pricing() {
  const checkout = process.env.NEXT_PUBLIC_WHOP_CHECKOUT_URL;
  const { hidePrice, price, compareAt, currency } = site.pricing;
  const parts = priceParts(price, currency);
  const discount =
    !hidePrice && compareAt > 0
      ? Math.round((1 - price / compareAt) * 100)
      : 0;

  return (
    <Section id="pricing" className="pt-0">
      <SectionHead
        eyebrow={site.pricing.eyebrow}
        split={
          <SplitText
            as="h2"
            text={site.pricing.headline}
            accentWord={site.pricing.accentWord}
            className="font-display text-[clamp(1.75rem,3.6vw,2.75rem)] font-extrabold leading-[1.03] tracking-[-0.032em]"
          />
        }
      />
      <div className="mx-auto max-w-[440px]">
        <GlowBorder
          radius="22px"
          inner="20px"
          speed={6.5}
          innerClassName="bg-card"
        >
          <div className="p-8 md:p-[38px_34px]">
            {hidePrice ? (
              <p className="font-display text-[56px] font-extrabold leading-none tracking-[-0.045em]">
                {site.ui.applicationOnly}
              </p>
            ) : (
              <>
                {compareAt > 0 ? (
                  <div className="mb-3 flex items-center gap-3">
                    <span className="text-[19px] font-semibold text-ink-3 line-through">
                      {formatMoney(compareAt, currency)}
                    </span>
                    <span className="rounded-md bg-red-ink px-2 py-1 font-mono text-[9.5px] uppercase tracking-[0.16em] text-white">
                      {discount}% off
                    </span>
                  </div>
                ) : null}
                <p className="font-display text-[56px] font-extrabold leading-none tracking-[-0.045em]">
                  <sup className="relative -top-[0.4em] mr-0.5 text-[0.4em] font-bold">
                    {parts.symbol}
                  </sup>
                  {parts.value}
                </p>
              </>
            )}
            <p className="mt-3 text-[12.5px] text-ink-3">{site.pricing.note}</p>
            <div className="my-6 h-px bg-line" />
            <Stagger className="space-y-2.5">
              {site.pricing.includes.map((item) => (
                <StaggerItem key={item} className="flex items-center gap-3">
                  <span className="flex h-[19px] w-[19px] items-center justify-center rounded-md bg-red-wash">
                    <Check size={10} className="text-red-ink" />
                  </span>
                  <span className="text-[14.5px] text-ink">{item}</span>
                </StaggerItem>
              ))}
            </Stagger>
            <div className="mt-7">
              {checkout ? (
                <Button variant="primary" size="lg" block href={checkout}>
                  {site.pricing.cta.label}
                </Button>
              ) : process.env.NODE_ENV !== "production" ? (
                <p className="rounded-[10px] border border-red/40 bg-red-wash px-4 py-3 text-[13.5px] text-red-ink">
                  NEXT_PUBLIC_WHOP_CHECKOUT_URL is missing.
                </p>
              ) : (
                <Button variant="primary" size="lg" block disabled>
                  {site.pricing.cta.label}
                </Button>
              )}
            </div>
            <p className="mt-4 flex items-center justify-center gap-1.5 font-mono text-[10.5px] uppercase tracking-[0.16em] text-ink-3">
              <Lock size={11} />
              {site.pricing.secure}
            </p>
            {site.pricing.guarantee ? (
              <p className="mt-3 text-center text-[12.5px] text-ink-2">
                {site.pricing.guarantee}
              </p>
            ) : null}
          </div>
        </GlowBorder>
      </div>
    </Section>
  );
}
