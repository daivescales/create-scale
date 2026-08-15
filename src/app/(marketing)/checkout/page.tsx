import { CheckoutEmbed } from "@/components/CheckoutEmbed";
import { TraceBorder } from "@/components/motion";
import { site } from "@/content/site";
import { priceParts } from "@/lib/money";
import { Check, Info, Lock } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Checkout",
  robots: { index: false, follow: false },
};

export default function CheckoutPage() {
  const parts = priceParts(site.offer.price, site.offer.currency);
  const [termsBefore, termsAfter] = site.checkout.terms.split("Terms of Service");
  const planId = process.env.NEXT_PUBLIC_WHOP_PLAN_ID;
  const checkoutUrl = process.env.NEXT_PUBLIC_WHOP_CHECKOUT_URL;
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || site.brand.domain;

  return (
    <div className="relative min-h-screen overflow-hidden bg-paper">
      <div
        aria-hidden
        className="pointer-events-none absolute -top-[150px] left-1/2 h-[500px] w-[min(960px,150vw)] -translate-x-1/2 bg-[radial-gradient(ellipse_at_center,rgba(232,39,42,.08),transparent_66%)]"
      />
      <div className="relative mx-auto max-w-[1040px] px-[22px] pt-[112px] pb-24 md:px-8">
        <div className="grid gap-11 min-[960px]:grid-cols-[1fr_1.05fr] min-[960px]:gap-11">
          <TraceBorder radius="20px" inner="18px" innerClassName="bg-card">
            <div className="p-7 md:p-8">
              <h1 className="font-display text-[24px] font-extrabold tracking-[-0.03em] text-ink">
                {site.checkout.title}
              </h1>
              <p className="mt-1 text-[14.5px] text-ink">{site.checkout.sub}</p>
              <div className="my-6 h-px bg-line" />
              <ul className="grid gap-4">
                {site.checkout.lineItems.map((item) => (
                  <li key={item.name} className="flex items-start gap-3">
                    <span className="mt-0.5 flex h-[22px] w-[22px] shrink-0 items-center justify-center rounded-md bg-red-wash">
                      <Check size={11} className="text-red-ink" />
                    </span>
                    <div>
                      <p className="text-[15px] font-semibold text-ink">{item.name}</p>
                      <p className="mt-1 text-[13.5px] leading-[1.55] text-ink">{item.detail}</p>
                    </div>
                  </li>
                ))}
              </ul>
              <div className="my-6 h-px bg-line" />
              <div className="flex items-end justify-between gap-4">
                <p className="text-[15px] font-semibold text-ink">{site.checkout.total}</p>
                <p className="font-display text-[34px] font-extrabold leading-none tracking-[-0.04em] text-ink">
                  <sup className="relative -top-[0.42em] mr-0.5 text-[0.42em] font-bold">
                    {parts.symbol}
                  </sup>
                  {parts.value}
                </p>
              </div>
              <div className="mt-5 flex items-start gap-2.5 rounded-[10px] border border-red/30 bg-red-wash px-4 py-3">
                <Info size={14} className="mt-0.5 shrink-0 text-red-ink" />
                <div>
                  <p className="text-[13.5px] font-semibold text-ink">
                    {site.checkout.refundNotice}
                  </p>
                  <p className="mt-1 text-[12.5px] text-ink">
                    {site.offer.refundDetail} {site.offer.statutory}
                  </p>
                </div>
              </div>
              <p className="mt-4 text-[12px] text-ink">
                {termsBefore}
                <Link
                  href="/terms"
                  className="underline decoration-red-ink/40 underline-offset-2"
                >
                  Terms of Service
                </Link>
                {termsAfter}
              </p>
            </div>
          </TraceBorder>

          <div className="rounded-[20px] border border-line bg-card p-5 shadow-md md:p-6">
            <CheckoutEmbed
              planId={planId}
              checkoutUrl={checkoutUrl}
              siteUrl={siteUrl}
            />
          </div>
        </div>

        <div className="mx-auto mt-14 max-w-[760px] text-center">
          <h2 className="font-display text-[17px] font-bold tracking-[-0.02em] text-ink">
            {site.checkout.afterTitle}
          </h2>
          <ol className="mt-6 grid gap-5 sm:grid-cols-3">
            {site.checkout.after.map((step, index) => (
              <li key={step} className="flex flex-col items-center gap-3">
                <span className="flex h-[26px] w-[26px] items-center justify-center rounded-lg bg-ink font-mono text-[11px] font-medium text-white">
                  {index + 1}
                </span>
                <p className="text-[14px] leading-[1.55] text-ink">{step}</p>
              </li>
            ))}
          </ol>
          <p className="mt-8 flex items-center justify-center gap-1.5 font-mono text-[10.5px] font-medium uppercase tracking-[0.15em] text-ink">
            <Lock size={11} />
            {site.checkout.secure}
          </p>
        </div>
      </div>
    </div>
  );
}
