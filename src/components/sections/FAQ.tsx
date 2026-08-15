"use client";

import { SplitText } from "@/components/motion";
import { Section } from "@/components/ui/Section";
import { SectionHead } from "@/components/ui/SectionHead";
import { site } from "@/content/site";
import { EASE } from "@/lib/motion";
import { cn } from "@/lib/utils";
import { ChevronDown } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";

export function FAQ() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <Section id="faq" className="pt-0">
      <SectionHead
        eyebrow={site.faq.eyebrow}
        split={
          <SplitText
            as="h2"
            text={site.faq.headline}
            accentWord={site.faq.accentWord}
            className="font-display text-[clamp(1.8rem,3.6vw,2.8rem)] font-extrabold leading-[1.03] tracking-[-0.033em] text-ink"
          />
        }
      />
      <div className="mx-auto max-w-[720px] border-t border-line">
        {site.faq.items.map((item, index) => {
          const expanded = open === index;
          const panelId = `faq-panel-${index}`;
          return (
            <div key={item.q} className="border-b border-line">
              <button
                type="button"
                aria-expanded={expanded}
                aria-controls={panelId}
                onClick={() => setOpen(expanded ? null : index)}
                className="group flex w-full items-center gap-4 py-[19px] text-left transition-transform duration-300 ease-brand hover:translate-x-[6px]"
              >
                <span className="flex-1 font-display text-[16.5px] font-bold tracking-[-0.024em] text-ink">
                  {item.q}
                </span>
                <span
                  className={cn(
                    "flex h-[22px] w-[22px] shrink-0 items-center justify-center rounded-[7px] transition-colors duration-300",
                    expanded ? "bg-red-ink text-white" : "bg-raised text-ink",
                  )}
                >
                  <ChevronDown
                    size={13}
                    className={cn(
                      "transition-transform duration-300",
                      expanded && "rotate-180",
                    )}
                  />
                </span>
              </button>
              {/* Whitelisted height animation inside AnimatePresence */}
              <AnimatePresence initial={false}>
                {expanded ? (
                  <motion.div
                    id={panelId}
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.38, ease: EASE }}
                    className="overflow-hidden"
                  >
                    <p className="max-w-[620px] pb-[19px] text-[15px] leading-[1.62] text-ink">
                      {item.a}
                    </p>
                  </motion.div>
                ) : null}
              </AnimatePresence>
            </div>
          );
        })}
      </div>
    </Section>
  );
}
