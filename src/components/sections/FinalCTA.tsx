import { AccentHeading } from "@/components/ui/AccentHeading";
import { Button } from "@/components/ui/Button";
import { site } from "@/content/site";

export function FinalCTA() {
  return (
    <section className="bg-black py-16 text-center">
      <div className="mx-auto max-w-[1120px] px-[22px] md:px-8">
        <AccentHeading
          as="h2"
          text={site.final.headline}
          accentWord={site.final.accentWord}
          className="mx-auto max-w-[18ch] font-display text-[clamp(1.7rem,3.2vw,2.4rem)] font-bold text-balance text-white"
        />
        <p className="mt-3 text-[15.5px] text-ash">{site.final.sub}</p>
        <div className="mt-7">
          <Button variant="primary" size="lg" href={site.final.cta.href}>
            {site.final.cta.label}
          </Button>
        </div>
      </div>
    </section>
  );
}
