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
            className="mt-5 font-display text-[clamp(1.6rem,3vw,2.3rem)] font-bold leading-[1.05] tracking-[-0.025em] text-white"
          />
          <Reveal delay={0.05}>
            <div>
              {site.whoAmI.paragraphs.map((paragraph) => (
                <p
                  key={paragraph}
                  className="mt-[18px] text-[16.5px] leading-[1.68] text-ash"
                >
                  {paragraph}
                </p>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
      <div className="mt-12 flex flex-col items-start">
        <div className="mb-12 h-px w-full max-w-[620px] bg-line" />
        <Button variant="primary" size="lg" href={site.whoAmI.cta.href}>
          {site.whoAmI.cta.label}
        </Button>
      </div>
    </article>
  );
}
