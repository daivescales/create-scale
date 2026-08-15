import { FAQ } from "@/components/sections/FAQ";
import { FinalCTA } from "@/components/sections/FinalCTA";
import { Hero } from "@/components/sections/Hero";
import { Inside } from "@/components/sections/Inside";
import { Pricing } from "@/components/sections/Pricing";
import { Proof } from "@/components/sections/Proof";
import { Steps } from "@/components/sections/Steps";
import { Story } from "@/components/sections/Story";
import { Strip } from "@/components/sections/Strip";
import { Withheld } from "@/components/sections/Withheld";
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
      price: site.pricing.price,
      priceCurrency: site.pricing.currency,
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Hero />
      <Strip />
      <Story />
      <Withheld />
      <Inside />
      <Proof />
      <Steps />
      <Pricing />
      <FAQ />
      <FinalCTA />
    </>
  );
}
