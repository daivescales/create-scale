import { ModuleCard } from "@/components/ModuleCard";
import { Stagger, StaggerItem } from "@/components/motion";
import { AccentHeading } from "@/components/ui/AccentHeading";
import { Section } from "@/components/ui/Section";
import { SectionHead } from "@/components/ui/SectionHead";
import { site } from "@/content/site";

export function Inside() {
  return (
    <Section id="inside" className="pt-0">
      <SectionHead
        eyebrow={site.inside.eyebrow}
        split={
          <AccentHeading
            as="h2"
            text={site.inside.headline}
            accentWord={site.inside.accentWord}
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
