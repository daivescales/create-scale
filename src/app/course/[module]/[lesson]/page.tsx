import { LessonView } from "@/components/course/LessonView";
import { getAdjacent, getLesson, lessonId } from "@/content/course";
import { requireAccess } from "@/lib/access";
import { notFound } from "next/navigation";

type LessonPageProps = {
  params: Promise<{ module: string; lesson: string }>;
};

export default async function LessonPage({ params }: LessonPageProps) {
  const session = await requireAccess();
  const { module: moduleSlug, lesson: lessonSlug } = await params;
  const resolved = getLesson(moduleSlug, lessonSlug);
  if (!resolved) notFound();
  const adjacent = getAdjacent(moduleSlug, lessonSlug);
  const lessonIndex = resolved.module.lessons.findIndex((item) => item.slug === lessonSlug);

  return (
    <LessonView
      userId={session.sub}
      lessonId={lessonId(moduleSlug, lessonSlug)}
      moduleTitle={resolved.module.title}
      lessonNumber={String(lessonIndex + 1).padStart(2, "0")}
      lesson={resolved.lesson}
      prev={
        adjacent.prev
          ? {
              href: `/course/${adjacent.prev.module.slug}/${adjacent.prev.lesson.slug}`,
              title: adjacent.prev.lesson.title,
            }
          : null
      }
      next={
        adjacent.next
          ? {
              href: `/course/${adjacent.next.module.slug}/${adjacent.next.lesson.slug}`,
              title: adjacent.next.lesson.title,
            }
          : null
      }
    />
  );
}
