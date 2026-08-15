import { Wordmark } from "@/components/Wordmark";
import type { ReactNode } from "react";

export default function AuthLayout({ children }: { children: ReactNode }) {
  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden px-5 py-16">
      <div
        aria-hidden
        className="pointer-events-none absolute -top-[140px] left-1/2 h-[520px] w-[min(980px,150vw)] -translate-x-1/2 bg-[radial-gradient(ellipse_at_center,rgba(232,39,42,.09),transparent_66%)]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(rgba(11,11,12,.035)_1px,transparent_1px),linear-gradient(90deg,rgba(11,11,12,.035)_1px,transparent_1px)] bg-[size:56px_56px] [mask-image:radial-gradient(ellipse_65%_48%_at_50%_24%,#000_10%,transparent_76%)]"
      />
      <div className="relative z-10 w-full max-w-[420px]">
        <div className="mb-8 flex justify-center">
          <Wordmark />
        </div>
        {children}
      </div>
    </div>
  );
}
