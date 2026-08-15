import { Footer } from "@/components/Footer";
import { SmoothScroll } from "@/components/motion";
import { Navbar } from "@/components/Navbar";
import type { ReactNode } from "react";

export default function MarketingLayout({ children }: { children: ReactNode }) {
  return (
    <SmoothScroll>
      <Navbar />
      <main>{children}</main>
      <Footer />
    </SmoothScroll>
  );
}
