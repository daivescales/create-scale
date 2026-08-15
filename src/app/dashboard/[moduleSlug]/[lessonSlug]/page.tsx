import { CompleteToggle, LessonPlayer } from "@/components/course/LessonPlayer";
import { LessonKeyboard } from "@/components/course/LessonKeyboard";
import { Button } from "@/components/ui/Button";
import { requireAccess } from "@/lib/access";
import { getAdjacentLessons, getLesson, getLessonProgress } from "@/lib/course";
import { Download } from "lucide-react";
import Link from "next/link";

export default async function LessonPage({
  params,
}: {
  params: Promise<{ moduleSlug: string; lessonSlug: string }>;
}) {
  const { user } = await requireAccess();
  const { moduleSlug, lessonSlug } = await params;
  const { module: mod, lesson } = await getLesson(moduleSlug, lessonSlug);
  const progress = await getLessonProgress(user.id, lesson.id);
  const adjacent = await getAdjacentLessons(lesson.id);

  return (
    <div>
      <LessonKeyboard
        prevHref={
          adjacent.prev
            ? `/dashboard/${adjacent.prev.moduleSlug}/${adjacent.prev.slug}`
            : null
        }
        nextHref={
          adjacent.next
            ? `/dashboard/${adjacent.next.moduleSlug}/${adjacent.next.slug}`
            : null
        }
      />
      <LessonPlayer
        lessonId={lesson.id}
        videoUrl={lesson.video_url}
        initialWatched={progress?.watched_seconds ?? 0}
        completed={Boolean(progress?.completed)}
      />
      <p className="mt-8 font-mono text-[10px] uppercase tracking-[0.2em] text-muted">
        {mod.title} · Lesson {String(lesson.order_index + 1).padStart(2, "0")}
      </p>
      <h1 className="mt-2 font-display text-3xl uppercase">{lesson.title}</h1>
      {lesson.description ? (
        <p className="mt-4 max-w-3xl leading-relaxed text-muted">{lesson.description}</p>
      ) : null}
      <CompleteToggle lessonId={lesson.id} completed={Boolean(progress?.completed)} />

      {lesson.resources && lesson.resources.length > 0 ? (
        <div className="mt-10">
          <h2 className="font-display text-xl uppercase">Resources</h2>
          <ul className="mt-4 grid gap-3 md:grid-cols-2">
            {lesson.resources.map((resource) => (
              <li key={resource.url}>
                <a
                  href={resource.url}
                  className="flex items-center gap-3 rounded-xl border border-hairline bg-surface p-4 text-sm hover:border-red/40"
                >
                  <Download className="h-4 w-4 text-red" />
                  {resource.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      ) : null}

      <div className="mt-12 grid gap-3 md:grid-cols-2">
        {adjacent.prev ? (
          <Link
            href={`/dashboard/${adjacent.prev.moduleSlug}/${adjacent.prev.slug}`}
            className="rounded-2xl border border-hairline p-5 hover:border-red/40"
          >
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted">
              Previous lesson
            </p>
            <p className="mt-2 font-display uppercase">{adjacent.prev.title}</p>
          </Link>
        ) : (
          <div />
        )}
        {adjacent.next ? (
          <Button
            variant="primary"
            size="lg"
            href={`/dashboard/${adjacent.next.moduleSlug}/${adjacent.next.slug}`}
            className="h-full rounded-2xl px-5 py-5"
          >
            Next lesson → {adjacent.next.title}
          </Button>
        ) : null}
      </div>
    </div>
  );
}
