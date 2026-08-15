import { Footer } from "@/components/Footer";
import { Grain } from "@/components/Grain";
import { Navbar } from "@/components/Navbar";
import { SmoothScroll } from "@/components/SmoothScroll";
import { Spotlight } from "@/components/Spotlight";
import type { ReactNode } from "react";

export default function MarketingLayout({ children }: { children: ReactNode }) {
  return (
    <SmoothScroll>
      <Grain />
      <Spotlight />
      <Navbar />
      <main className="relative z-10">{children}</main>
      <Footer />
    </SmoothScroll>
  );
}
