import { Stagger, StaggerItem } from "@/components/motion";
import { AccentHeading } from "@/components/ui/AccentHeading";
import { Section } from "@/components/ui/Section";
import { SectionHead } from "@/components/ui/SectionHead";
import { site } from "@/content/site";

export function Steps() {
  return (
    <Section id="steps">
      <SectionHead
        eyebrow={site.steps.eyebrow}
        split={
          <AccentHeading
            as="h2"
            text={site.steps.headline}
            accentWord={site.steps.accentWord}
          />
        }
      />
      <Stagger className="grid gap-4 md:grid-cols-3">
        {site.steps.items.map((item) => (
          <StaggerItem key={item.n}>
            <article className="rounded-[8px] border border-line bg-surface p-6 transition-[border-color,transform] duration-200 ease-brand hover:-translate-y-[2px] hover:border-red-line">
              <span className="flex h-[30px] w-[30px] items-center justify-center rounded-[6px] bg-red-ink font-mono text-[11px] font-medium text-white">
                {item.n}
              </span>
              <h3 className="mt-4 font-display text-[16px] font-semibold text-white">
                {item.title}
              </h3>
              <p className="mt-2 text-[13.5px] leading-[1.55] text-ash">{item.body}</p>
            </article>
          </StaggerItem>
        ))}
      </Stagger>
    </Section>
  );
}
