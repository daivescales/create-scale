"use client";

import { SplitText } from "@/components/motion";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Section } from "@/components/ui/Section";
import { site } from "@/content/site";
import { EASE } from "@/lib/motion";
import { cn } from "@/lib/utils";
import { AnimatePresence, motion } from "motion/react";
import { PlayCircle } from "lucide-react";
import { useMemo, useState } from "react";

export function Curriculum() {
  const [open, setOpen] = useState(0);
  const lessonCount = useMemo(
    () => site.curriculum.modules.reduce((sum, mod) => sum + mod.lessons.length, 0),
    [],
  );

  return (
    <Section id="curriculum">
      <div className="mx-auto max-w-3xl text-center">
        <Eyebrow dot>{site.curriculum.eyebrow}</Eyebrow>
        <SplitText
          as="h2"
          text={site.curriculum.headline}
          className="mt-4 font-display text-[clamp(2rem,5vw,4rem)] uppercase leading-[0.95] tracking-[-0.02em]"
        />
        <p className="mx-auto mt-5 max-w-2xl text-balance text-muted">
          {site.curriculum.sub}
        </p>
      </div>

      <div className="mt-10 flex flex-wrap items-center justify-center gap-4 font-mono text-xs uppercase tracking-[0.2em] text-muted">
        <span>8 MODULES</span>
        <span aria-hidden className="h-1.5 w-1.5 rotate-45 bg-red" />
        <span>{lessonCount} LESSONS</span>
        <span aria-hidden className="h-1.5 w-1.5 rotate-45 bg-red" />
        <span>LIFETIME ACCESS</span>
      </div>

      <div className="mt-12">
        {site.curriculum.modules.map((mod, index) => {
          const isOpen = open === index;
          const panelId = `module-panel-${mod.number}`;
          return (
            <div key={mod.number} className="border-b border-hairline">
              <button
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpen(isOpen ? -1 : index)}
                className="group flex w-full items-center py-6 text-left"
              >
                <span className="w-12 font-mono text-sm text-red">{mod.number}</span>
                <span className="font-display text-xl uppercase tracking-tight transition-all duration-300 group-hover:translate-x-2 group-hover:text-red md:text-2xl">
                  {mod.title}
                </span>
                <span className="ml-auto mr-6 hidden max-w-sm text-right text-sm text-muted md:block">
                  {mod.summary}
                </span>
                <span className="relative h-3 w-3 shrink-0" aria-hidden>
                  <span className="absolute top-1/2 left-0 h-px w-3 -translate-y-1/2 bg-red" />
                  <span
                    className={cn(
                      "absolute top-0 left-1/2 h-3 w-px -translate-x-1/2 bg-red transition-transform duration-300",
                      isOpen && "rotate-90 opacity-0",
                    )}
                  />
                </span>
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
                    <ul className="pb-6">
                      {mod.lessons.map((lesson, lessonIndex) => (
                        <motion.li
                          key={lesson}
                          initial={{ opacity: 0, y: 8 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: lessonIndex * 0.04, duration: 0.3, ease: EASE }}
                          className="ml-12 flex items-center gap-4 border-l border-hairline py-2.5 pl-5 text-sm text-muted transition-colors hover:text-white"
                        >
                          <PlayCircle className="h-4 w-4 shrink-0 text-red" />
                          <span>
                            {String(lessonIndex + 1).padStart(2, "0")} — {lesson}
                          </span>
                        </motion.li>
                      ))}
                    </ul>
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
