import { Button } from "@/components/ui/Button";
import { site } from "@/content/site";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Welcome",
  robots: { index: false, follow: false },
};

export default function WelcomePage() {
  return (
    <div className="mx-auto flex min-h-[70vh] max-w-[520px] flex-col items-center justify-center px-[22px] py-28 text-center">
      <h1 className="font-display text-[32px] font-extrabold tracking-[-0.033em] text-ink">
        {site.ui.login.heading}
      </h1>
      <p className="mt-3 text-[16.5px] leading-[1.66] text-ink">{site.ui.login.sub}</p>
      <div className="mt-8">
        <Button variant="primary" size="lg" href="/login">
          {site.ui.login.cta}
        </Button>
      </div>
    </div>
  );
}
