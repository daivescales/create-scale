"use client";

import { EASE, VIEWPORT } from "@/lib/motion";
import { cn } from "@/lib/utils";
import { motion } from "motion/react";
import { usePrefersReducedMotion } from "./usePrefersReducedMotion";

type SplitTextProps = {
  text: string;
  className?: string;
  delay?: number;
  as?: "h1" | "h2" | "p";
  accentWord?: string;
};

function stripPunctuation(word: string) {
  return word.replace(/[^\p{L}\p{N}]+/gu, "");
}

export function SplitText({
  text,
  className,
  delay = 0,
  as: Tag = "p",
  accentWord,
}: SplitTextProps) {
  const reduced = usePrefersReducedMotion();
  const words = text.split(" ");
  const MotionTag = motion[Tag];

  return (
    <MotionTag className={cn("text-balance", className)}>
      {words.map((word, index) => {
        const isAccent =
          Boolean(accentWord) &&
          stripPunctuation(word).toLowerCase() ===
            stripPunctuation(accentWord ?? "").toLowerCase();

        if (reduced) {
          return (
            <span key={`${word}-${index}`}>
              <span className={isAccent ? "text-red red-text-glow" : undefined}>
                {word}
              </span>
              {index < words.length - 1 ? " " : null}
            </span>
          );
        }

        return (
          <span
            key={`${word}-${index}`}
            className="inline-block overflow-hidden align-bottom pb-[0.12em] -mb-[0.12em]"
          >
            <motion.span
              className={cn(
                "inline-block",
                isAccent && "text-red red-text-glow",
              )}
              initial={{ y: "110%", opacity: 0 }}
              whileInView={{ y: "0%", opacity: 1 }}
              viewport={VIEWPORT}
              transition={{
                duration: 0.85,
                delay: delay + index * 0.045,
                ease: EASE,
              }}
            >
              {word}
              {index < words.length - 1 ? "\u00A0" : null}
            </motion.span>
          </span>
        );
      })}
    </MotionTag>
  );
}
