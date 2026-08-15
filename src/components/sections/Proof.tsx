import { SplitText, Stagger, StaggerItem } from "@/components/motion";
import { Section } from "@/components/ui/Section";
import { SectionHead } from "@/components/ui/SectionHead";
import { site } from "@/content/site";
import Image from "next/image";

export function Proof() {
  return (
    <Section id="proof" className="pt-0">
      <SectionHead
        eyebrow={site.proof.eyebrow}
        split={
          <SplitText
            as="h2"
            text={site.proof.headline}
            accentWord={site.proof.accentWord}
            className="font-display text-[clamp(1.75rem,3.6vw,2.75rem)] font-extrabold leading-[1.03] tracking-[-0.032em]"
          />
        }
      />
      {/* TODO: DELETE THIS BANNER AND FILL IN REAL PROOF BEFORE LAUNCH */}
      <div className="mx-auto mb-7 max-w-[640px] rounded-[10px] border border-dashed border-red/50 bg-red-wash px-4 py-[11px] text-center">
        <p className="font-mono text-[10.5px] uppercase tracking-[0.16em] text-red-ink">
          {site.proof.warning}
        </p>
      </div>
      <Stagger className="grid gap-4 sm:grid-cols-2 md:grid-cols-3">
        {site.proof.items.map((item, index) => (
          <StaggerItem key={`${item.handle}-${index}`}>
            <article className="rounded-[14px] border border-line bg-card p-5 shadow-sm">
              <p className="text-[14.5px] leading-[1.62] text-ink">{item.quote}</p>
              <div className="mt-4 flex items-center gap-3 border-t border-line-2 pt-4">
                {item.avatar ? (
                  <Image
                    src={item.avatar}
                    alt=""
                    width={34}
                    height={34}
                    className="h-[34px] w-[34px] rounded-full object-cover ring-2 ring-red"
                  />
                ) : (
                  <span
                    aria-hidden
                    className="h-[34px] w-[34px] rounded-full bg-gradient-to-br from-red to-[#8E0F12]"
                  />
                )}
                <div>
                  <p className="text-[13.5px] font-semibold">{item.name}</p>
                  <p className="font-mono text-[10.5px] uppercase tracking-[0.16em] text-ink-3">
                    {item.handle}
                  </p>
                </div>
              </div>
            </article>
          </StaggerItem>
        ))}
      </Stagger>
    </Section>
  );
}
