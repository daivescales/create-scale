import { GlowBorder } from "@/components/motion";
import { site } from "@/content/site";
import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "Join",
  robots: { index: false, follow: false },
};

export default function AuthLayout({ children }: { children: ReactNode }) {
  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden px-5 py-16">
      <div
        aria-hidden
        className="pointer-events-none absolute -top-40 left-1/2 h-[600px] w-[900px] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(232,39,42,0.22),transparent_65%)] blur-[80px]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:64px_64px] [mask-image:radial-gradient(ellipse_at_center,black_40%,transparent_75%)]"
      />
      <div className="relative z-10 w-full max-w-md">
        <Link
          href="/"
          className="mb-8 block text-center font-display text-3xl uppercase tracking-tight"
        >
          DAIV<span className="text-red">E</span>
        </Link>
        <GlowBorder radius="1.5rem" speed={10} thickness={1}>
          <div className="bg-surface p-6 md:p-8">{children}</div>
        </GlowBorder>
        <p className="mt-6 text-center text-xs text-muted">
          {site.brand.product}
        </p>
      </div>
    </div>
  );
}
