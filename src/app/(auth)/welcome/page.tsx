import { Frame } from "@/components/ui/Frame";
import { Button } from "@/components/ui/Button";
import { site } from "@/content/site";
import { readSession } from "@/lib/session";
import { userHasAccess } from "@/lib/whop";
import { Check } from "lucide-react";
import type { Metadata } from "next";
import { redirect } from "next/navigation";

export const metadata: Metadata = {
  title: "Welcome",
  robots: { index: false, follow: false },
};

export default async function WelcomePage() {
  const session = await readSession();

  if (session) {
    const ok = await userHasAccess(session.sub);
    if (ok) {
      redirect("/course");
    }

    return (
      <Frame>
        <div className="p-8">
          <span className="flex h-10 w-10 items-center justify-center rounded-full border border-red-line bg-red-wash">
            <Check size={18} className="text-red" />
          </span>
          <h1 className="mt-5 font-display text-[24px] font-bold text-white">
            We can&apos;t find a purchase on that account.
          </h1>
          <p className="mt-2 text-[14.5px] text-ash">
            You may have paid with a different Whop account. Log out and try the
            one you bought with.
          </p>
          <div className="mt-6 grid gap-3">
            <Button
              variant="primary"
              size="lg"
              block
              href="/api/auth/logout?next=/welcome"
            >
              Try another account
            </Button>
            <Button variant="quiet" size="lg" block href="/">
              {site.ui.backHome}
            </Button>
          </div>
        </div>
      </Frame>
    );
  }

  return (
    <Frame>
      <div className="p-8">
        <span className="flex h-10 w-10 items-center justify-center rounded-full border border-red-line bg-red-wash">
          <Check size={18} className="text-red" />
        </span>
        <h1 className="mt-5 font-display text-[24px] font-bold text-white">
          Payment received.
        </h1>
        <p className="mt-2 text-[14.5px] text-ash">
          Log in with the Whop account you just paid with and your course unlocks.
        </p>
        <div className="mt-6">
          <Button
            variant="primary"
            size="lg"
            block
            href="/api/auth/whop/start?next=/course"
          >
            Continue with Whop
          </Button>
        </div>
        <p className="mt-4 text-[12.5px] text-ash-dim">
          Just paid and it isn&apos;t recognising you? Give it a minute and try
          again — Whop can take a moment to register the purchase.
        </p>
      </div>
    </Frame>
  );
}
