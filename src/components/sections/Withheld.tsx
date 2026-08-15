import { Reveal, SplitText } from "@/components/motion";
import { Redacted } from "@/components/Redacted";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Section } from "@/components/ui/Section";
import { site } from "@/content/site";

export function Withheld() {
  return (
    <Section id="what" className="pt-0">
      <div className="rounded-[22px] border border-line bg-card p-[34px_26px] shadow-md md:p-[46px_48px]">
        <Eyebrow>{site.withheld.eyebrow}</Eyebrow>
        <SplitText
          as="h2"
          text={site.withheld.headline}
          accentWord={site.withheld.accentWord}
          className="mt-[18px] font-display text-[clamp(1.75rem,3.6vw,2.75rem)] font-extrabold leading-[1.03] tracking-[-0.032em]"
        />
        <Reveal delay={0.1}>
          <p className="mt-4 max-w-[620px] text-[16.5px] leading-[1.68] text-ink-2 md:text-[17.5px]">
            {site.withheld.body}
          </p>
        </Reveal>
        <p className="mt-8 font-mono text-[10.5px] uppercase tracking-[0.16em] text-ink-3">
          {site.withheld.isntLabel}
        </p>
        <ul className="mt-3 grid gap-2 min-[600px]:grid-cols-2">
          {site.withheld.isnt.map((item) => (
            <li
              key={item}
              className="rounded-[9px] bg-raised px-3 py-[9px] text-[14.5px] text-ink-3"
            >
              <s className="decoration-[rgba(232,39,42,.6)] decoration-[1.5px]">
                {item}
              </s>
            </li>
          ))}
        </ul>
        <div className="mt-[26px] rounded-r-xl border-l-[2.5px] border-red bg-red-wash px-[22px] py-[18px]">
          <p className="font-mono text-[10.5px] uppercase tracking-[0.16em] text-red-ink">
            {site.withheld.isLabel}
          </p>
          <p className="mt-2 font-display text-[17.5px] font-semibold leading-[1.42] tracking-[-0.02em] text-ink">
            <Redacted text={site.withheld.is} />
          </p>
        </div>
      </div>
    </Section>
  );
}
