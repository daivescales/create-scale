import { AccentHeading } from "@/components/ui/AccentHeading";
import { Button } from "@/components/ui/Button";
import { site } from "@/content/site";

export function FinalCTA() {
  return (
    <section className="border-y border-line bg-surface py-16">
      <div className="mx-auto flex max-w-[1080px] flex-col gap-8 px-[22px] md:flex-row md:items-center md:justify-between md:px-8">
        <div>
          <AccentHeading
            as="h2"
            text={site.final.headline}
            accentWord={site.final.accentWord}
            className="max-w-[16ch] font-display text-[clamp(1.6rem,3vw,2.3rem)] font-bold text-white"
          />
          <p className="mt-2 text-[15px] text-ash">{site.final.sub}</p>
        </div>
        <div className="shrink-0">
          <Button variant="primary" size="lg" href={site.final.cta.href}>
            {site.final.cta.label}
          </Button>
        </div>
      </div>
    </section>
  );
}
