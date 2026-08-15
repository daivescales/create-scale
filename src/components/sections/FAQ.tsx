"use client";

import { SplitText } from "@/components/motion";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Section } from "@/components/ui/Section";
import { site } from "@/content/site";
import { EASE } from "@/lib/motion";
import { cn } from "@/lib/utils";
import { AnimatePresence, motion } from "motion/react";
import { ChevronDown } from "lucide-react";
import { useState } from "react";

export function FAQ() {
  const [open, setOpen] = useState<Record<number, boolean>>({});

  return (
    <Section id="faq">
      <div className="mx-auto max-w-3xl text-center">
        <Eyebrow dot>{site.faq.eyebrow}</Eyebrow>
        <SplitText
          as="h2"
          text={site.faq.headline}
          className="mt-4 font-display text-[clamp(2rem,5vw,4rem)] uppercase leading-[0.95] tracking-[-0.02em]"
        />
      </div>

      <div className="mx-auto mt-12 max-w-3xl">
        {site.faq.items.map((item, index) => {
          const isOpen = Boolean(open[index]);
          const panelId = `faq-panel-${index}`;
          return (
            <div key={item.q} className="border-b border-hairline">
              <button
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() =>
                  setOpen((current) => ({ ...current, [index]: !current[index] }))
                }
                className="flex w-full items-center justify-between gap-6 py-6 text-left"
              >
                <span className="font-display text-lg uppercase md:text-xl">{item.q}</span>
                <ChevronDown
                  className={cn(
                    "h-5 w-5 shrink-0 text-red transition-transform duration-300",
                    isOpen && "rotate-180",
                  )}
                />
              </button>
              <AnimatePresence initial={false}>
                {isOpen ? (
                  <motion.div
                    id={panelId}
                    role="region"
                    // Permitted exception: accordion height must animate for a usable open/close.
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.4, ease: EASE }}
                    className="overflow-hidden"
                  >
                    <p className="pr-10 pb-6 text-sm leading-relaxed text-muted">{item.a}</p>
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
