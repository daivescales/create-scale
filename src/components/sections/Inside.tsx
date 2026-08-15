import { ModuleCard } from "@/components/ModuleCard";
import { SplitText, Stagger, StaggerItem } from "@/components/motion";
import { Section } from "@/components/ui/Section";
import { SectionHead } from "@/components/ui/SectionHead";
import { site } from "@/content/site";

export function Inside() {
  return (
    <Section id="inside" className="pt-0">
      <SectionHead
        eyebrow={site.inside.eyebrow}
        split={
          <SplitText
            as="h2"
            text={site.inside.headline}
            accentWord={site.inside.accentWord}
            className="font-display text-[clamp(1.8rem,3.6vw,2.8rem)] font-extrabold leading-[1.03] tracking-[-0.033em] text-ink"
          />
        }
        lead={site.inside.sub}
      />
      <Stagger className="grid gap-4 sm:grid-cols-2 min-[980px]:grid-cols-3">
        {site.inside.cards.map((card) => (
          <StaggerItem key={card.title}>
            <ModuleCard card={card} />
          </StaggerItem>
        ))}
      </Stagger>
    </Section>
  );
}
