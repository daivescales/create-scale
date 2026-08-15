import { createClient } from "@/lib/supabase/server";
import type {
  LessonResource,
  LessonRow,
  ModuleRow,
  ProgressRow,
} from "@/lib/supabase/types";
import { notFound } from "next/navigation";

export type LessonWithProgress = LessonRow & {
  completed: boolean;
  watched_seconds: number;
};

export type ModuleWithProgress = ModuleRow & {
  lessons: LessonWithProgress[];
  completedCount: number;
};

function asResources(value: unknown): LessonResource[] {
  if (!Array.isArray(value)) return [];
  return value.filter((item): item is LessonResource => {
    return (
      Boolean(item) &&
      typeof item === "object" &&
      typeof (item as LessonResource).label === "string" &&
      typeof (item as LessonResource).url === "string"
    );
  });
}

export async function getModulesWithProgress(userId: string): Promise<ModuleWithProgress[]> {
  const supabase = await createClient();
  const [{ data: modules }, { data: lessons }, { data: progress }] = await Promise.all([
    supabase.from("modules").select("*").order("order_index"),
    supabase.from("lessons").select("*").order("order_index"),
    supabase.from("lesson_progress").select("*").eq("user_id", userId),
  ]);

  const progressByLesson = new Map(
    ((progress ?? []) as ProgressRow[]).map((row) => [row.lesson_id, row]),
  );

  return ((modules ?? []) as ModuleRow[]).map((mod) => {
    const moduleLessons = ((lessons ?? []) as LessonRow[])
      .filter((lesson) => lesson.module_id === mod.id)
      .map((lesson) => {
        const row = progressByLesson.get(lesson.id);
        return {
          ...lesson,
          resources: asResources(lesson.resources),
          completed: Boolean(row?.completed),
          watched_seconds: row?.watched_seconds ?? 0,
        };
      });
    return {
      ...mod,
      lessons: moduleLessons,
      completedCount: moduleLessons.filter((lesson) => lesson.completed).length,
    };
  });
}

export async function getLesson(moduleSlug: string, lessonSlug: string) {
  const supabase = await createClient();
  const { data: mod } = await supabase
    .from("modules")
    .select("*")
    .eq("slug", moduleSlug)
    .maybeSingle();
  if (!mod) notFound();

  const { data: lesson } = await supabase
    .from("lessons")
    .select("*")
    .eq("module_id", mod.id)
    .eq("slug", lessonSlug)
    .maybeSingle();
  if (!lesson) notFound();

  return {
    module: mod as ModuleRow,
    lesson: {
      ...(lesson as LessonRow),
      resources: asResources((lesson as LessonRow).resources),
    },
  };
}

export async function getAdjacentLessons(lessonId: string) {
  const supabase = await createClient();
  const { data: current } = await supabase
    .from("lessons")
    .select("id, module_id, order_index")
    .eq("id", lessonId)
    .maybeSingle();
  if (!current) return { prev: null, next: null };

  const { data: lessons } = await supabase
    .from("lessons")
    .select("id, slug, title, module_id, order_index, modules!inner(slug)")
    .order("order_index");

  type Adjacent = {
    id: string;
    slug: string;
    title: string;
    module_id: string;
    order_index: number;
    modules: { slug: string } | { slug: string }[];
  };

  const all = ((lessons ?? []) as Adjacent[]).sort((a, b) => {
    if (a.module_id === b.module_id) return a.order_index - b.order_index;
    return a.module_id.localeCompare(b.module_id);
  });

  // Stable course order: by module order then lesson order
  const { data: modules } = await supabase
    .from("modules")
    .select("id, slug, order_index")
    .order("order_index");
  const moduleOrder = new Map(
    ((modules ?? []) as { id: string; slug: string; order_index: number }[]).map((m) => [
      m.id,
      m.order_index,
    ]),
  );
  const ordered = all.sort((a, b) => {
    const ao = moduleOrder.get(a.module_id) ?? 0;
    const bo = moduleOrder.get(b.module_id) ?? 0;
    if (ao !== bo) return ao - bo;
    return a.order_index - b.order_index;
  });

  const index = ordered.findIndex((item) => item.id === lessonId);
  const unwrap = (item: Adjacent | undefined) => {
    if (!item) return null;
    const mod = Array.isArray(item.modules) ? item.modules[0] : item.modules;
    return {
      id: item.id,
      slug: item.slug,
      title: item.title,
      moduleSlug: mod?.slug ?? "",
    };
  };

  return {
    prev: unwrap(ordered[index - 1]),
    next: unwrap(ordered[index + 1]),
  };
}

export async function getNextIncompleteLesson(userId: string) {
  const modules = await getModulesWithProgress(userId);
  for (const mod of modules) {
    const lesson = mod.lessons.find((item) => !item.completed);
    if (lesson) {
      return { module: mod, lesson };
    }
  }
  const first = modules[0]?.lessons[0];
  if (!first || !modules[0]) return null;
  return { module: modules[0], lesson: first };
}

export async function getLessonProgress(userId: string, lessonId: string) {
  const supabase = await createClient();
  const { data } = await supabase
    .from("lesson_progress")
    .select("*")
    .eq("user_id", userId)
    .eq("lesson_id", lessonId)
    .maybeSingle();
  return (data as ProgressRow | null) ?? null;
}
