"use client";

import { AccentHeading } from "@/components/ui/AccentHeading";
import { Section } from "@/components/ui/Section";
import { SectionHead } from "@/components/ui/SectionHead";
import { site } from "@/content/site";
import { EASE } from "@/lib/motion";
import { cn } from "@/lib/utils";
import { Plus } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";

export function FAQ() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <Section id="faq">
      <SectionHead
        eyebrow={site.faq.eyebrow}
        split={
          <AccentHeading
            as="h2"
            text={site.faq.headline}
            accentWord={site.faq.accentWord}
          />
        }
      />
      <div className="mx-auto max-w-[720px]">
        {site.faq.items.map((item, index) => {
          const expanded = open === index;
          const panelId = `faq-panel-${index}`;
          return (
            <div
              key={item.q}
              className="mb-2 rounded-[8px] border border-line bg-surface transition-colors duration-200 hover:border-red-line"
            >
              <button
                type="button"
                aria-expanded={expanded}
                aria-controls={panelId}
                onClick={() => setOpen(expanded ? null : index)}
                className="flex w-full items-center gap-4 px-5 py-4 text-left"
              >
                <span className="flex-1 font-display text-[15.5px] font-semibold text-white">
                  {item.q}
                </span>
                <span aria-hidden>
                  <Plus
                    size={20}
                    className={cn(
                      "text-ash-dim transition-transform duration-200",
                      expanded && "rotate-45",
                    )}
                  />
                </span>
              </button>
              <AnimatePresence initial={false}>
                {expanded ? (
                  <motion.div
                    id={panelId}
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: EASE }}
                    className="overflow-hidden"
                  >
                    <p className="max-w-[620px] px-5 pb-4 text-[14.5px] leading-[1.6] text-ash">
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
