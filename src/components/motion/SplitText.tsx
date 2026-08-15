"use client";

import { EASE, VIEWPORT } from "@/lib/motion";
import { cn } from "@/lib/utils";
import { motion } from "motion/react";
import { usePrefersReducedMotion } from "./usePrefersReducedMotion";

type SplitTextProps = {
  text: string;
  accentWord?: string;
  as?: "h1" | "h2" | "p";
  className?: string;
  delay?: number;
};

function strip(word: string) {
  return word.replace(/[^\p{L}\p{N}]+/gu, "").toLowerCase();
}

export function SplitText({
  text,
  accentWord,
  as: Tag = "p",
  className,
  delay = 0,
}: SplitTextProps) {
  const reduced = usePrefersReducedMotion();
  const words = text.split(" ");
  const MotionTag = motion[Tag];
  const accent = accentWord ? strip(accentWord) : "";

  return (
    <MotionTag className={cn("text-balance", className)}>
      {words.map((word, index) => {
        const isAccent = Boolean(accent) && strip(word) === accent;
        if (reduced) {
          return (
            <span key={`${word}-${index}`}>
              <span className={isAccent ? "text-red" : undefined}>{word}</span>
              {index < words.length - 1 ? " " : null}
            </span>
          );
        }
        return (
          <span
            key={`${word}-${index}`}
            className="inline-block overflow-hidden align-bottom pb-[0.08em] -mb-[0.08em]"
          >
            <motion.span
              className={cn("inline-block", isAccent && "text-red")}
              initial={{ y: "108%", opacity: 0 }}
              whileInView={{ y: "0%", opacity: 1 }}
              viewport={VIEWPORT}
              transition={{
                duration: 0.8,
                delay: delay + index * 0.042,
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
