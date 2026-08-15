import type { Metadata } from "next";
import { Anton, Inter, JetBrains_Mono } from "next/font/google";
import { site } from "@/content/site";
import "./globals.css";

const anton = Anton({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-anton",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.brand.domain),
  title: {
    default: `${site.brand.product} | ${site.brand.name}`,
    template: `%s | ${site.brand.name}`,
  },
  description: site.hero.sub,
  keywords: [
    "Creator Product Scaling",
    "Daive",
    "Whop",
    "Shopify",
    "creator products",
    "vibecoding",
  ],
  openGraph: {
    type: "website",
    siteName: site.brand.name,
    title: `${site.brand.product} | ${site.brand.name}`,
    description: site.hero.sub,
    images: [{ url: "/opengraph-image", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
  },
  robots: { index: true, follow: true },
  icons: {
    icon: "/favicon.ico",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${anton.variable} ${inter.variable} ${jetbrainsMono.variable}`}
      suppressHydrationWarning
    >
      <body className="bg-black text-white font-sans antialiased selection:bg-red selection:text-white">
        {children}
      </body>
    </html>
  );
}
