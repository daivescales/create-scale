import { SplitText } from "@/components/motion";
import { Button } from "@/components/ui/Button";
import { site } from "@/content/site";

export function FinalCTA() {
  return (
    <section className="relative overflow-hidden bg-ink py-[92px] text-center text-white">
      <div
        aria-hidden
        className="pointer-events-none absolute -bottom-[220px] left-1/2 h-[460px] w-[min(900px,140vw)] -translate-x-1/2 bg-[radial-gradient(ellipse_at_center,rgba(232,39,42,.35),transparent_62%)]"
      />
      <div className="relative mx-auto max-w-[720px] px-[22px] md:px-8">
        <SplitText
          as="h2"
          text={site.final.headline}
          accentWord={site.final.accentWord}
          className="balance font-display text-[clamp(1.75rem,3.6vw,2.75rem)] font-extrabold text-white"
        />
        <p className="mt-4 text-white/[0.62]">{site.final.sub}</p>
        <div className="mt-7 flex justify-center">
          <Button variant="primary" size="lg" href={site.final.cta.href}>
            {site.final.cta.label}
          </Button>
        </div>
      </div>
    </section>
  );
}
