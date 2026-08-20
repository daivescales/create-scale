import { CheckoutEmbed } from "@/components/CheckoutEmbed";
import { Frame } from "@/components/ui/Frame";
import { site } from "@/content/site";
import { priceParts } from "@/lib/money";
import { GraduationCap, Info, MessagesSquare, ShieldCheck } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Checkout",
  robots: { index: false, follow: false },
};

const ICONS = [GraduationCap, MessagesSquare] as const;

export default function CheckoutPage() {
  const parts = priceParts(site.offer.price, site.offer.currency);
  const [termsBefore, termsAfter] = site.checkout.terms.split("Terms of Service");
  const planId = process.env.NEXT_PUBLIC_WHOP_PLAN_ID;
  const checkoutUrl = process.env.NEXT_PUBLIC_WHOP_CHECKOUT_URL;
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || site.brand.domain;

  return (
    <div className="min-h-screen bg-bg pt-[92px] pb-20">
      <div className="mx-auto max-w-[1060px] px-[22px] md:px-8">
        <div className="grid gap-10 min-[980px]:grid-cols-[1fr_1.1fr]">
          <Frame>
            <div className="p-7">
              <h1 className="font-display text-[22px] font-bold text-white">
                {site.checkout.title}
              </h1>
              <p className="mt-1 text-[14px] text-ash">{site.checkout.sub}</p>
              <div className="my-6 border-t border-line-2" />
              <ul className="space-y-5">
                {site.checkout.lineItems.map((item, index) => {
                  const Icon = ICONS[index] ?? GraduationCap;
                  return (
                    <li key={item.name} className="flex items-start gap-3">
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[8px] border border-line bg-surface-2">
                        <Icon size={16} className="text-red" />
                      </span>
                      <div>
                        <p className="text-[15px] font-semibold text-white">
                          {item.name}
                        </p>
                        <p className="mt-1 text-[13.5px] leading-[1.5] text-ash">
                          {item.detail}
                        </p>
                      </div>
                    </li>
                  );
                })}
              </ul>
              <div className="my-6 border-t border-line-2" />
              <div className="flex items-end justify-between gap-4">
                <p className="text-[15px] text-ash">{site.checkout.total}</p>
                <div className="text-right">
                  <p className="font-display text-[36px] font-bold leading-none tracking-[-0.04em] text-white">
                    <sup className="relative -top-[0.4em] mr-0.5 text-[0.4em] font-bold">
                      {parts.symbol}
                    </sup>
                    {parts.value}
                  </p>
                  <p className="mt-2 font-mono text-[10.5px] font-medium uppercase tracking-[0.14em] text-ash-dim">
                    {site.offer.note}
                  </p>
                </div>
              </div>
              <div className="mt-5 flex items-start gap-3 rounded-[8px] border border-red-line bg-red-wash px-4 py-3">
                <Info size={14} className="mt-0.5 shrink-0 text-red-text" />
                <div>
                  <p className="text-[13.5px] font-semibold text-white">
                    {site.checkout.refundNotice}
                  </p>
                  <p className="mt-1 text-[12.5px] text-ash">
                    {site.offer.refundDetail} {site.offer.statutory}
                  </p>
                </div>
              </div>
              <p className="mt-4 text-[12px] text-ash-dim">
                {termsBefore}
                <Link
                  href="/terms"
                  className="underline decoration-red-line underline-offset-2 transition-colors hover:text-white"
                >
                  Terms of Service
                </Link>
                {termsAfter}
              </p>
            </div>
          </Frame>

          <div className="rounded-[10px] border border-line bg-surface p-5 md:p-6">
            <div className="mb-5 flex items-center justify-between gap-3">
              <p className="font-display text-[15px] font-semibold text-white">
                Payment
              </p>
              <span className="inline-flex items-center gap-1.5 font-mono text-[10.5px] font-medium uppercase tracking-[0.14em] text-ash-dim">
                <ShieldCheck size={14} />
                Whop
              </span>
            </div>
            <CheckoutEmbed
              planId={planId}
              checkoutUrl={checkoutUrl}
              siteUrl={siteUrl}
            />
          </div>
        </div>

        <div className="mt-12 border-t border-line pt-8">
          <h2 className="mb-5 font-display text-[15px] font-semibold text-white">
            {site.checkout.afterTitle}
          </h2>
          <ol className="grid gap-6 md:grid-cols-3">
            {site.checkout.after.map((step, index) => (
              <li key={step}>
                <p className="font-mono text-[10px] font-medium uppercase tracking-[0.14em] text-red-text">
                  {String(index + 1).padStart(2, "0")}
                </p>
                <p className="mt-2 text-[13.5px] leading-[1.5] text-ash">{step}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </div>
  );
}
