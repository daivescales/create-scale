"use server";

import { requireAccess } from "@/lib/access";
import { hasServiceRole } from "@/lib/db";
import { getProgress, setProgress } from "@/lib/progress-db";
import type { Progress } from "@/lib/progress-types";

export async function loadProgress(): Promise<{
  source: "db" | "local";
  progress: Progress;
}> {
  const session = await requireAccess();
  if (!hasServiceRole()) {
    await getProgress(session.sub);
    return { source: "local", progress: {} };
  }
  return { source: "db", progress: await getProgress(session.sub) };
}

export async function saveProgressPatch(
  lessonId: string,
  patch: Partial<Progress[string]>,
) {
  const session = await requireAccess();
  await setProgress(session.sub, lessonId, patch);
}

export async function toggleComplete(lessonId: string, completed: boolean) {
  const session = await requireAccess();
  await setProgress(session.sub, lessonId, { completed });
}

export async function saveWatched(lessonId: string, seconds: number, duration?: number) {
  const session = await requireAccess();
  const patch: Partial<Progress[string]> = { watchedSeconds: seconds };
  if (duration && duration > 0 && seconds / duration >= 0.9) {
    patch.completed = true;
  }
  await setProgress(session.sub, lessonId, patch);
}
