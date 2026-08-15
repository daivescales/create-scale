"use client";

import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";

export function MarketingChrome({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const checkoutMode = pathname.startsWith("/checkout");

  return (
    <>
      <Navbar checkoutMode={checkoutMode} />
      <main>{children}</main>
      {checkoutMode ? null : <Footer />}
    </>
  );
}
