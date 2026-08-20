import { Frame } from "@/components/ui/Frame";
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
  const startHref = next
    ? `/api/auth/whop/start?next=${encodeURIComponent(next)}`
    : "/api/auth/whop/start";

  return (
    <>
      <Frame>
        <div className="p-8">
          <h1 className="font-display text-[24px] font-bold text-white">
            {site.ui.login.heading}
          </h1>
          <p className="mt-2 text-[14.5px] leading-[1.62] text-ash">
            Log in with the Whop account you bought with.
          </p>

          {error === "no_access" ? (
            <div className="mt-5 rounded-[8px] border border-red-line bg-red-wash px-4 py-3 text-[13.5px] text-ash">
              <p className="font-semibold text-white">
                {site.ui.login.noAccessTitle}
              </p>
              <p className="mt-1">{site.ui.login.noAccessBody}</p>
              <a
                href="/checkout"
                className="mt-3 inline-block text-red-text underline-offset-2 hover:underline"
              >
                {site.ui.login.getAccess}
              </a>
            </div>
          ) : null}

          {error === "state" || error === "unknown" ? (
            <div className="mt-5 rounded-[8px] border border-red-line bg-red-wash px-4 py-3 text-[13.5px] text-ash">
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
      </Frame>
      <p className="mt-6 text-center text-[13.5px] text-ash-dim">
        {site.ui.login.noAccessYet}{" "}
        <a
          href="/checkout"
          className="text-ash underline-offset-2 transition-colors hover:text-white hover:underline"
        >
          {site.ui.login.getAccess}
        </a>
      </p>
    </>
  );
}
