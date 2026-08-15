"use client";

import { EASE } from "@/lib/motion";
import {
  animate,
  useInView,
  useMotionValue,
  useMotionValueEvent,
} from "motion/react";
import { useEffect, useRef } from "react";

type CounterProps = {
  to: number;
  from?: number;
  duration?: number;
  prefix?: string;
  suffix?: string;
  decimals?: number;
  className?: string;
};

export function Counter({
  to,
  from = 0,
  duration = 1.8,
  prefix = "",
  suffix = "",
  decimals = 0,
  className,
}: CounterProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const value = useMotionValue(from);
  const hasRun = useRef(false);

  const format = (n: number) => {
    const formatted = new Intl.NumberFormat("en-US", {
      minimumFractionDigits: decimals,
      maximumFractionDigits: decimals,
    }).format(n);
    return `${prefix}${formatted}${suffix}`;
  };

  useMotionValueEvent(value, "change", (latest) => {
    if (ref.current) {
      ref.current.textContent = format(latest);
    }
  });

  useEffect(() => {
    if (!isInView || hasRun.current) return;
    hasRun.current = true;
    const controls = animate(value, to, { duration, ease: EASE });
    return () => controls.stop();
  }, [isInView, to, duration, value]);

  return (
    <span ref={ref} className={className}>
      {format(from)}
    </span>
  );
}
