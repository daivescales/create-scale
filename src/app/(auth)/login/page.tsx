import { TraceBorder } from "@/components/motion";
import { Button } from "@/components/ui/Button";
import { site } from "@/content/site";
import { ArrowRight } from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Log in",
  robots: { index: false, follow: false },
};

type LoginPageProps = {
  searchParams: Promise<{ error?: string; next?: string }>;
};

export default async function LoginPage({ searchParams }: LoginPageProps) {
  const { error, next } = await searchParams;
  const checkout = process.env.NEXT_PUBLIC_WHOP_CHECKOUT_URL;
  const startHref = next
    ? `/api/auth/whop/start?next=${encodeURIComponent(next)}`
    : "/api/auth/whop/start";

  return (
    <>
      <TraceBorder
        radius="20px"
        inner="18px"
        speed={10}
        thickness={1}
        innerClassName="bg-card"
      >
        <div className="p-7 md:p-8">
          <h1 className="font-display text-[28px] font-extrabold tracking-[-0.033em] text-ink">
            {site.ui.login.heading}
          </h1>
          <p className="mt-2 text-[14.5px] leading-[1.68] text-ink">
            {site.ui.login.sub}
          </p>

          {error === "no_access" ? (
            <div className="mt-5 rounded-[10px] border border-red/40 bg-red-wash px-4 py-3 text-[13.5px] text-ink">
              <p className="font-semibold">{site.ui.login.noAccessTitle}</p>
              <p className="mt-1 text-ink">{site.ui.login.noAccessBody}</p>
              {checkout ? (
                <a
                  href={checkout}
                  className="mt-3 inline-block text-red-ink underline-offset-2 hover:underline"
                >
                  {site.ui.login.getAccess}
                </a>
              ) : null}
            </div>
          ) : null}

          {error === "state" || error === "unknown" ? (
            <div className="mt-5 rounded-[10px] border border-red/40 bg-red-wash px-4 py-3 text-[13.5px] text-ink">
              {site.ui.login.genericError}
            </div>
          ) : null}

          <div className="mt-6">
            <Button variant="primary" size="lg" block href={startHref}>
              {site.ui.login.cta}
              <ArrowRight size={16} />
            </Button>
          </div>
        </div>
      </TraceBorder>
      <p className="mt-6 text-center text-[13.5px] text-ink">
        {site.ui.login.noAccessYet}{" "}
        {checkout ? (
          <a href={checkout} className="text-ink underline-offset-2 hover:underline">
            {site.ui.login.getAccess}
          </a>
        ) : null}
      </p>
    </>
  );
}
