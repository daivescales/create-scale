import { FAQ } from "@/components/sections/FAQ";
import { FinalCTA } from "@/components/sections/FinalCTA";
import { Hero } from "@/components/sections/Hero";
import { Inside } from "@/components/sections/Inside";
import { Offer } from "@/components/sections/Offer";
import { Story } from "@/components/sections/Story";
import { site } from "@/content/site";

export default function Home() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Course",
    name: site.brand.name,
    description: site.hero.sub,
    provider: {
      "@type": "Organization",
      name: site.brand.name,
      url: site.brand.domain,
    },
    offers: {
      "@type": "Offer",
      price: site.offer.price,
      priceCurrency: site.offer.currency,
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Hero />
      <Story />
      <Inside />
      <Offer />
      <FAQ />
      <FinalCTA />
    </>
  );
}
