"use client";

import { WHOP_PLAN_ID } from "@/lib/whop-public";
import { WhopCheckoutEmbed } from "@whop/checkout/react";
import { useRouter } from "next/navigation";

function Skeleton() {
  return (
    <div className="relative min-h-[420px] overflow-hidden rounded-xl bg-surface-2">
      <div className="absolute inset-y-0 w-1/3 -translate-x-full skew-x-[-20deg] bg-gradient-to-r from-transparent via-white/10 to-transparent [animation:shimmer_1.4s_linear_infinite]" />
    </div>
  );
}

export function CheckoutEmbed() {
  const router = useRouter();

  if (!WHOP_PLAN_ID) {
    return (
      <div className="rounded-xl border border-red/40 bg-red/5 p-6 text-sm text-red">
        NEXT_PUBLIC_WHOP_PLAN_ID is missing. Add your Whop plan ID to .env.local to
        render checkout.
      </div>
    );
  }

  return (
    <WhopCheckoutEmbed
      planId={WHOP_PLAN_ID}
      theme="dark"
      themeOptions={{
        accentColor: "#E8272A",
        backgroundColor: "#0E0E0F",
        borderRadius: 12,
      }}
      returnUrl={`${process.env.NEXT_PUBLIC_SITE_URL}/welcome`}
      onComplete={() => router.push("/welcome")}
      fallback={<Skeleton />}
    />
  );
}
