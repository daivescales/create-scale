import { CheckoutEmbed } from "@/components/CheckoutEmbed";
import { GlowBorder } from "@/components/motion";
import { site } from "@/content/site";
import { getProfile, getSessionUser } from "@/lib/access";
import { Check, Lock } from "lucide-react";
import type { Metadata } from "next";
import { redirect } from "next/navigation";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Checkout",
  robots: { index: false, follow: false },
};

export default async function CheckoutPage() {
  const user = await getSessionUser();
  if (!user) {
    redirect("/join?next=/checkout");
  }
  const profile = await getProfile();
  if (profile?.has_access) {
    redirect("/dashboard");
  }

  return (
    <div className="relative min-h-screen overflow-hidden px-5 py-16 md:px-8 md:py-24">
      <div
        aria-hidden
        className="pointer-events-none absolute -top-40 left-1/2 h-[600px] w-[900px] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(232,39,42,0.22),transparent_65%)] blur-[80px]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:64px_64px] [mask-image:radial-gradient(ellipse_at_center,black_40%,transparent_75%)]"
      />
      <div className="relative z-10 mx-auto grid max-w-5xl gap-10 lg:grid-cols-2">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-muted">
            Order summary
          </p>
          <h1 className="mt-3 font-display text-4xl uppercase">
            {site.brand.product}
          </h1>
          <p className="mt-2 font-display text-5xl">
            <span className="align-super text-2xl">$</span>
            {site.pricing.price}
          </p>
          <div className="mt-6 rounded-xl border border-red/40 bg-red/5 px-4 py-3 text-sm">
            Pay with {profile?.email ?? user.email} so your access unlocks automatically.
          </div>
          <ul className="mt-8 space-y-3">
            {site.pricing.includes.map((item) => (
              <li key={item} className="flex items-center gap-3 text-sm">
                <span className="flex h-5 w-5 items-center justify-center rounded-[4px] bg-red/15 text-red">
                  <Check className="h-3.5 w-3.5" />
                </span>
                {item}
              </li>
            ))}
          </ul>
          <p className="mt-8 flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.2em] text-muted">
            <Lock className="h-3 w-3" />
            Secure checkout via Whop
          </p>
        </div>
        <GlowBorder radius="1.25rem" speed={9}>
          <div className="bg-surface p-2 md:p-4">
            <CheckoutEmbed />
          </div>
        </GlowBorder>
      </div>
    </div>
  );
}
