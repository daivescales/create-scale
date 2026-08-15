import { Reveal, SplitText } from "@/components/motion";
import { StoryPortrait } from "@/components/StoryPortrait";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Section } from "@/components/ui/Section";
import { site } from "@/content/site";

export function Story() {
  return (
    <Section id="story" className="pt-[78px]">
      <div className="grid items-center gap-10 min-[900px]:grid-cols-[.8fr_1.2fr] min-[900px]:gap-[52px]">
        <StoryPortrait />
        <div>
          <Eyebrow>{site.story.eyebrow}</Eyebrow>
          <SplitText
            as="h2"
            text={site.story.headline}
            accentWord={site.story.accentWord}
            className="mt-[18px] font-display text-[clamp(1.8rem,3.6vw,2.8rem)] font-extrabold leading-[1.03] tracking-[-0.033em] text-ink"
          />
          <Reveal delay={0.1}>
            <div>
              {site.story.paragraphs.map((paragraph) => (
                <p
                  key={paragraph}
                  className="mt-[14px] text-[16.5px] leading-[1.66] text-ink md:text-[17.5px]"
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
