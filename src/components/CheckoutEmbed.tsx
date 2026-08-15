"use client";

import { Button } from "@/components/ui/Button";
import { site } from "@/content/site";
import { WhopCheckoutEmbed } from "@whop/checkout/react";
import { useRouter } from "next/navigation";
import { useState } from "react";

export function CheckoutEmbed({
  planId,
  checkoutUrl,
  siteUrl,
}: {
  planId?: string;
  checkoutUrl?: string;
  siteUrl: string;
}) {
  const router = useRouter();
  const [ready, setReady] = useState(false);
  const missing = !planId || planId.includes("xxxxxxxx");

  if (missing) {
    if (process.env.NODE_ENV !== "production") {
      return (
        <p className="rounded-[10px] border border-red/40 bg-red-wash px-4 py-3 text-[13.5px] text-ink">
          NEXT_PUBLIC_WHOP_PLAN_ID is missing.
        </p>
      );
    }
    if (checkoutUrl) {
      return (
        <Button variant="primary" size="lg" block href={checkoutUrl}>
          {site.offer.cta}
        </Button>
      );
    }
    return (
      <p className="rounded-[10px] border border-red/40 bg-red-wash px-4 py-3 text-[13.5px] text-ink">
        Checkout is not configured.
      </p>
    );
  }

  return (
    <div className="relative min-h-[480px]">
      {!ready ? (
        <div
          aria-hidden
          className="absolute inset-0 overflow-hidden rounded-[12px] bg-raised"
        >
          <span className="absolute inset-y-0 left-0 w-1/2 -translate-x-full skew-x-[-20deg] bg-gradient-to-r from-transparent via-white/50 to-transparent [animation:shimmer_1.4s_ease_infinite]" />
        </div>
      ) : null}
      <WhopCheckoutEmbed
        planId={planId}
        theme="light"
        themeOptions={{
          accentColor: "#D91F22",
          backgroundColor: "#FFFFFF",
          borderRadius: 12,
        }}
        returnUrl={`${siteUrl}/welcome`}
        onComplete={() => router.push("/welcome")}
        onStateChange={() => setReady(true)}
      />
    </div>
  );
}
