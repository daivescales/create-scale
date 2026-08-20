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
        <p className="rounded-[8px] border border-red-line bg-red-wash px-4 py-3 text-[13.5px] text-ash">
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
      <p className="rounded-[8px] border border-red-line bg-red-wash px-4 py-3 text-[13.5px] text-ash">
        Checkout is not configured.
      </p>
    );
  }

  return (
    <div className="relative min-h-[480px]">
      {!ready ? (
        <div
          aria-hidden
          className="absolute inset-0 animate-pulse rounded-[8px] bg-surface-2"
        />
      ) : null}
      <WhopCheckoutEmbed
        planId={planId}
        theme="dark"
        themeOptions={{
          accentColor: "#D91F22",
          backgroundColor: "#26272B",
          borderRadius: 8,
        }}
        returnUrl={`${siteUrl}/welcome`}
        onComplete={() => router.push("/welcome")}
        onStateChange={() => setReady(true)}
      />
    </div>
  );
}
