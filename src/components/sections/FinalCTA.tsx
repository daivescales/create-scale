import { Mark } from "@/components/Mark";
import { AccentHeading } from "@/components/ui/AccentHeading";
import { Button } from "@/components/ui/Button";
import { site } from "@/content/site";

export function FinalCTA() {
  return (
    <section className="relative overflow-hidden bg-ink py-[86px] text-center text-white">
      <div
        aria-hidden
        className="pointer-events-none absolute -bottom-[230px] left-1/2 h-[450px] w-[min(880px,140vw)] -translate-x-1/2 bg-[radial-gradient(ellipse_at_center,rgba(232,39,42,.35),transparent_62%)]"
      />
      <div className="relative mx-auto max-w-[720px] px-[22px] md:px-8">
        <div className="mb-7 flex justify-center text-white">
          <Mark className="h-9" />
        </div>
        <AccentHeading
          as="h2"
          text={site.final.headline}
          accentWord={site.final.accentWord}
          className="font-display text-[clamp(1.8rem,3.6vw,2.8rem)] font-extrabold text-balance text-white"
        />
        <p className="mt-[14px] text-[16.5px] text-white">{site.final.sub}</p>
        <div className="mt-[26px] flex justify-center">
          <Button variant="primary" size="lg" href={site.final.cta.href}>
            {site.final.cta.label}
          </Button>
        </div>
      </div>
    </section>
  );
}
