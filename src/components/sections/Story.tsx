import { Reveal, SplitText } from "@/components/motion";
import { StoryPortrait } from "@/components/StoryPortrait";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Section } from "@/components/ui/Section";
import { site } from "@/content/site";

export function Story() {
  return (
    <Section id="story">
      <div className="grid items-center gap-10 min-[900px]:grid-cols-[.85fr_1.15fr] min-[900px]:gap-14">
        <StoryPortrait />
        <div>
          <Eyebrow>{site.story.eyebrow}</Eyebrow>
          <SplitText
            as="h2"
            text={site.story.headline}
            accentWord={site.story.accentWord}
            className="mt-[18px] font-display text-[clamp(1.75rem,3.6vw,2.75rem)] font-extrabold leading-[1.03] tracking-[-0.032em]"
          />
          <Reveal delay={0.14}>
            <div>
              {site.story.paragraphs.map((paragraph) => (
                <p
                  key={paragraph}
                  className="mt-[15px] text-[16.5px] leading-[1.68] text-ink-2 md:text-[17.5px]"
                >
                  {paragraph}
                </p>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </Section>
  );
}
