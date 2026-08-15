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
            className="font-display text-[clamp(1.75rem,3.6vw,2.75rem)] font-extrabold leading-[1.03] tracking-[-0.032em]"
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
                className="group flex w-full items-center gap-4 py-5 text-left transition-transform duration-300 ease-brand hover:translate-x-[6px]"
              >
                <span
                  className={cn(
                    "flex-1 font-display text-[16px] font-bold tracking-[-0.022em]",
                    expanded ? "text-red-ink" : "group-hover:text-red-ink",
                  )}
                >
                  {item.q}
                </span>
                <span
                  className={cn(
                    "flex h-[22px] w-[22px] shrink-0 items-center justify-center rounded-[7px] transition-colors duration-300",
                    expanded ? "bg-red-ink text-white" : "bg-raised text-ink-3",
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
              {/* Permitted height animation inside AnimatePresence */}
              <AnimatePresence initial={false}>
                {expanded ? (
                  <motion.div
                    id={panelId}
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.4, ease: EASE }}
                    className="overflow-hidden"
                  >
                    <p className="max-w-[620px] pb-5 text-[14.5px] leading-[1.68] text-ink-2">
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
