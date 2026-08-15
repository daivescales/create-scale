"use client";

import { GlowBorder } from "@/components/motion";
import { ModuleProgressRing } from "@/components/course/ModuleProgressRing";
import { Button } from "@/components/ui/Button";
import { allLessons, lessonId, modules } from "@/content/course";
import { site } from "@/content/site";
import { useProgress } from "@/lib/progress";
import Link from "next/link";

export function CourseHome({
  userId,
  firstName,
}: {
  userId: string;
  firstName: string;
}) {
  const { progress } = useProgress(userId);
  const list = allLessons();
  const next = list.find((item) => !progress[item.id]?.completed) ?? list[0];
  const started = list.some((item) => progress[item.id]);
  const href = next ? `/course/${next.module.slug}/${next.lesson.slug}` : "/course";

  return (
    <div>
      <h1 className="font-display text-[32px] font-extrabold tracking-[-0.032em]">
        Welcome back, {firstName}.
      </h1>
      {next ? (
        <div className="mt-8 max-w-[560px]">
          <GlowBorder speed={10} innerClassName="bg-card">
            <div className="p-6">
              <p className="font-mono text-[10.5px] uppercase tracking-[0.16em] text-ink-3">
                {next.module.title}
              </p>
              <h2 className="mt-2 font-display text-[22px] font-bold tracking-[-0.02em]">
                {next.lesson.title}
              </h2>
              <p className="mt-1 font-mono text-[10.5px] text-ink-3">
                {next.lesson.duration}
              </p>
              <div className="mt-5">
                <Button variant="primary" size="md" href={href}>
                  {started ? site.ui.continueLabel : site.ui.startHere}
                </Button>
              </div>
            </div>
          </GlowBorder>
        </div>
      ) : null}
      <div className="mt-10 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {modules.map((mod) => {
          const done = mod.lessons.filter(
            (lesson) => progress[lessonId(mod.slug, lesson.slug)]?.completed,
          ).length;
          const percent = Math.round((done / mod.lessons.length) * 100);
          const target =
            mod.lessons.find(
              (lesson) => !progress[lessonId(mod.slug, lesson.slug)]?.completed,
            ) ?? mod.lessons[0];
          return (
            <Link
              key={mod.slug}
              href={`/course/${mod.slug}/${target.slug}`}
              className="rounded-2xl border border-line bg-card p-6 shadow-sm transition-all duration-300 ease-brand hover:-translate-y-[3px] hover:shadow-md"
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="font-mono text-[10.5px] uppercase tracking-[0.16em] text-red-ink">
                    MODULE {mod.n}
                  </p>
                  <h3 className="mt-2 font-display text-[17px] font-bold tracking-[-0.02em]">
                    {mod.title}
                  </h3>
                </div>
                <ModuleProgressRing percent={percent} />
              </div>
              <p className="mt-3 text-[13.8px] leading-[1.6] text-ink-2">{mod.summary}</p>
              <p className="mt-4 font-mono text-[10.5px] uppercase tracking-[0.16em] text-ink-3">
                {done}/{mod.lessons.length}
              </p>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
