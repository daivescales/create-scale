"use client";

import { Button } from "@/components/ui/Button";
import { LessonPlayer } from "@/components/course/LessonPlayer";
import { site } from "@/content/site";
import type { Lesson } from "@/content/course";
import { useProgress } from "@/lib/progress";
import { cn } from "@/lib/utils";
import { Check } from "lucide-react";
import { motion } from "motion/react";
import { useEffect } from "react";
import { useRouter } from "next/navigation";

type Adjacent = {
  href: string;
  title: string;
} | null;

export function LessonView({
  userId,
  lessonId,
  moduleTitle,
  lessonNumber,
  lesson,
  prev,
  next,
}: {
  userId: string;
  lessonId: string;
  moduleTitle: string;
  lessonNumber: string;
  lesson: Lesson;
  prev: Adjacent;
  next: Adjacent;
}) {
  const { progress, patchLesson } = useProgress(userId);
  const done = Boolean(progress[lessonId]?.completed);
  const router = useRouter();

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      const tag = (event.target as HTMLElement | null)?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA" || (event.target as HTMLElement)?.isContentEditable) {
        return;
      }
      if (event.key === "n" && next) router.push(next.href);
      if (event.key === "p" && prev) router.push(prev.href);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [next, prev, router]);

  return (
    <div>
      <LessonPlayer lessonId={lessonId} videoUrl={lesson.videoUrl} />
      <p className="mt-6 font-mono text-[10.5px] font-medium uppercase tracking-[0.15em] text-ink">
        {moduleTitle} · {lessonNumber}
      </p>
      <h1 className="mt-2 font-display text-[28px] font-extrabold tracking-[-0.033em] text-ink">
        {lesson.title}
      </h1>
      <p className="mt-3 max-w-[640px] leading-[1.66] text-ink">{lesson.description}</p>
      <button
        type="button"
        onClick={() => void patchLesson(lessonId, { completed: !done })}
        className={cn(
          "mt-6 inline-flex items-center gap-2 rounded-xl px-[18px] py-[10px] text-sm font-semibold transition-all duration-300",
          done
            ? "bg-red-ink text-white"
            : "border border-line bg-card text-ink hover:border-[rgba(11,11,12,.2)]",
        )}
      >
        <motion.span
          animate={{ scale: done ? 1 : 0.85 }}
          transition={{ type: "spring", stiffness: 420, damping: 22 }}
        >
          <Check size={14} />
        </motion.span>
        {done ? site.ui.completed : site.ui.markComplete}
      </button>
      <div className="mt-10 grid gap-3 sm:grid-cols-2">
        {prev ? (
          <Button variant="quiet" href={prev.href} className="h-auto justify-start py-4">
            <span className="text-left">
              <span className="block font-mono text-[10.5px] font-medium uppercase tracking-[0.15em] text-ink">
                ← {site.ui.previousLesson}
              </span>
              <span className="mt-1 block">{prev.title}</span>
            </span>
          </Button>
        ) : (
          <span />
        )}
        {next ? (
          <Button variant="primary" href={next.href} className="h-auto justify-end py-4">
            <span className="text-right">
              <span className="block font-mono text-[10.5px] font-medium uppercase tracking-[0.15em] text-white">
                {site.ui.nextLesson} →
              </span>
              <span className="mt-1 block">{next.title}</span>
            </span>
          </Button>
        ) : null}
      </div>
    </div>
  );
}
