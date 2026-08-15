import { SplitText, Stagger, StaggerItem } from "@/components/motion";
import { Section } from "@/components/ui/Section";
import { SectionHead } from "@/components/ui/SectionHead";
import { site } from "@/content/site";

export function Inside() {
  return (
    <Section id="inside">
      <SectionHead
        eyebrow={site.inside.eyebrow}
        split={
          <SplitText
            as="h2"
            text={site.inside.headline}
            accentWord={site.inside.accentWord}
            className="font-display text-[clamp(1.75rem,3.6vw,2.75rem)] font-extrabold leading-[1.03] tracking-[-0.032em]"
          />
        }
        lead={site.inside.sub}
      />
      <Stagger className="grid gap-[14px] sm:grid-cols-2 min-[960px]:grid-cols-3">
        {site.inside.modules.map((mod) => (
          <StaggerItem key={mod.n}>
            <article className="group relative overflow-hidden rounded-2xl border border-line bg-card p-[22px] shadow-sm transition-all duration-300 ease-brand hover:-translate-y-[3px] hover:border-red/35 hover:shadow-md">
              <span
                aria-hidden
                className="absolute inset-y-0 left-0 w-0.5 origin-top scale-y-0 bg-red transition-transform duration-[400ms] ease-brand group-hover:scale-y-100"
              />
              <p className="font-mono text-[10.5px] uppercase tracking-[0.16em] text-red-ink">
                MODULE {mod.n}
              </p>
              <h3 className="mt-[11px] font-display text-[17px] font-bold tracking-[-0.02em]">
                {mod.title}
              </h3>
              <p className="mt-2 text-[13.8px] leading-[1.6] text-ink-2">{mod.body}</p>
            </article>
          </StaggerItem>
        ))}
        <StaggerItem className="sm:col-span-2 min-[960px]:col-span-3">
          <article className="flex flex-col justify-center gap-3 rounded-2xl border border-ink bg-ink p-[22px] sm:flex-row sm:items-center sm:justify-between sm:gap-10">
            <div>
              <p className="font-mono text-[10.5px] uppercase tracking-[0.16em] text-[#FF5A5C]">
                {site.inside.bonus.n}
              </p>
              <h3 className="mt-[11px] font-display text-[17px] font-bold tracking-[-0.02em] text-white">
                {site.inside.bonus.title}
              </h3>
            </div>
            <p className="max-w-xl text-[13.8px] leading-[1.6] text-white/[0.62] sm:text-right">
              {site.inside.bonus.body}
            </p>
          </article>
        </StaggerItem>
      </Stagger>
    </Section>
  );
}
