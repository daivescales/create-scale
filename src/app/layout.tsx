import type { Metadata } from "next";
import {
  Instrument_Serif,
  Inter,
  Inter_Tight,
  JetBrains_Mono,
} from "next/font/google";
import type { ReactNode } from "react";
import { site } from "@/content/site";
import "./globals.css";

const interTight = Inter_Tight({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  variable: "--font-inter-tight",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-inter",
  display: "swap",
});

const instrument = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: "italic",
  variable: "--font-instrument",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-jetbrains",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.brand.domain),
  title: {
    default: site.brand.name,
    template: `%s | ${site.brand.name}`,
  },
  description: site.hero.sub,
  openGraph: {
    type: "website",
    siteName: site.brand.name,
    title: site.brand.name,
    description: site.hero.sub,
    images: [{ url: "/opengraph-image", width: 1200, height: 630 }],
  },
  twitter: { card: "summary_large_image" },
  icons: { icon: "/favicon.ico" },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang="en"
      className={`${interTight.variable} ${inter.variable} ${instrument.variable} ${jetbrainsMono.variable}`}
    >
      <body className="bg-paper text-ink font-sans antialiased selection:bg-red-ink selection:text-white">
        {children}
      </body>
    </html>
  );
}
