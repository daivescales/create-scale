"use client";

import { ModuleCard } from "@/components/ModuleCard";
import { TraceBorder } from "@/components/motion";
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
      <h1 className="font-display text-[32px] font-extrabold tracking-[-0.033em] text-ink">
        Welcome back, {firstName}.
      </h1>
      {next ? (
        <div className="mt-8 max-w-[560px]">
          <TraceBorder speed={10} innerClassName="bg-card">
            <div className="p-6">
              <p className="font-mono text-[10.5px] font-medium uppercase tracking-[0.15em] text-ink">
                {next.module.title}
              </p>
              <h2 className="mt-2 font-display text-[22px] font-bold tracking-[-0.02em] text-ink">
                {next.lesson.title}
              </h2>
              <p className="mt-1 font-mono text-[10.5px] font-medium text-ink">
                {next.lesson.duration}
              </p>
              <div className="mt-5">
                <Button variant="primary" size="md" href={href}>
                  {started ? site.ui.continueLabel : site.ui.startHere}
                </Button>
              </div>
            </div>
          </TraceBorder>
        </div>
      ) : null}
      <div className="mt-10 grid gap-4 md:grid-cols-2">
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
              className="block"
            >
              <ModuleCard
                card={mod.card}
                meta={
                  <div className="mt-4 flex items-center justify-between">
                    <p className="font-mono text-[10.5px] font-medium uppercase tracking-[0.15em] text-ink">
                      {done}/{mod.lessons.length}
                    </p>
                    <ModuleProgressRing percent={percent} />
                  </div>
                }
              />
            </Link>
          );
        })}
      </div>
    </div>
  );
}
