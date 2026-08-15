import { SplitText, Stagger, StaggerItem } from "@/components/motion";
import { Section } from "@/components/ui/Section";
import { SectionHead } from "@/components/ui/SectionHead";
import { site } from "@/content/site";

export function Steps() {
  return (
    <Section id="steps" className="pt-0">
      <SectionHead
        eyebrow={site.steps.eyebrow}
        split={
          <SplitText
            as="h2"
            text={site.steps.headline}
            accentWord={site.steps.accentWord}
            className="font-display text-[clamp(1.75rem,3.6vw,2.75rem)] font-extrabold leading-[1.03] tracking-[-0.032em]"
          />
        }
      />
      <Stagger className="grid gap-4 md:grid-cols-3">
        {site.steps.items.map((item) => (
          <StaggerItem key={item.n}>
            <article className="rounded-2xl border border-line bg-card p-6 shadow-sm">
              <span className="inline-flex h-[30px] w-[30px] items-center justify-center rounded-[9px] bg-red-ink font-mono text-[11px] text-white">
                {item.n}
              </span>
              <h3 className="mt-[14px] font-display text-[17px] font-bold tracking-[-0.02em]">
                {item.title}
              </h3>
              <p className="mt-[7px] text-[13.8px] leading-[1.6] text-ink-2">{item.body}</p>
            </article>
          </StaggerItem>
        ))}
      </Stagger>
    </Section>
  );
}
