import { Reveal } from "@/components/motion";
import { StoryPortrait } from "@/components/StoryPortrait";
import { AccentHeading } from "@/components/ui/AccentHeading";
import { Button } from "@/components/ui/Button";
import { Label } from "@/components/ui/Label";
import { site } from "@/content/site";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Who am I",
  description: site.whoAmI.paragraphs[0],
};

export default function WhoAmIPage() {
  return (
    <article className="mx-auto w-full max-w-[1120px] px-[22px] pt-[128px] pb-24 md:px-8">
      <div className="grid items-start gap-10 min-[900px]:grid-cols-[.75fr_1.25fr] min-[900px]:gap-14">
        <div className="lg:sticky lg:top-[110px]">
          <StoryPortrait />
        </div>
        <div className="max-w-[620px]">
          <Label>{site.whoAmI.eyebrow}</Label>
          <AccentHeading
            as="h2"
            text={site.whoAmI.headline}
            accentWord={site.whoAmI.accentWord}
            className="mt-[18px] font-display text-[clamp(1.8rem,3.6vw,2.8rem)] font-extrabold leading-[1.03] tracking-[-0.033em] text-ink"
          />
          <Reveal delay={0.08}>
            <div>
              {site.whoAmI.paragraphs.map((paragraph) => (
                <p
                  key={paragraph}
                  className="mt-[18px] text-[17px] leading-[1.7] text-ink md:text-[18px]"
                >
                  {paragraph}
                </p>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
      <div className="mt-12 flex flex-col items-center">
        <div className="mb-12 h-px w-full max-w-[620px] bg-line" />
        <Button variant="primary" size="lg" href={site.whoAmI.cta.href}>
          {site.whoAmI.cta.label}
        </Button>
      </div>
    </article>
  );
}
