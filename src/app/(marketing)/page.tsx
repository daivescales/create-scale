import { Curriculum } from "@/components/sections/Curriculum";
import { ForWho } from "@/components/sections/ForWho";
import { Hero } from "@/components/sections/Hero";
import { Model } from "@/components/sections/Model";
import { Paths } from "@/components/sections/Paths";
import { Problem } from "@/components/sections/Problem";
import { TrustBar } from "@/components/sections/TrustBar";
import { site } from "@/content/site";
import dynamic from "next/dynamic";

const Results = dynamic(() =>
  import("@/components/sections/Results").then((mod) => mod.Results),
);
const Pricing = dynamic(() =>
  import("@/components/sections/Pricing").then((mod) => mod.Pricing),
);
const FAQ = dynamic(() => import("@/components/sections/FAQ").then((mod) => mod.FAQ));
const FinalCTA = dynamic(() =>
  import("@/components/sections/FinalCTA").then((mod) => mod.FinalCTA),
);

export default function Home() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Course",
    name: site.brand.product,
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
      <TrustBar />
      <Problem />
      <Model />
      <Paths />
      <Curriculum />
      <ForWho />
      <Results />
      <Pricing />
      <FAQ />
      <FinalCTA />
    </>
  );
}
