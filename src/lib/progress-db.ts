import "server-only";
import { getServiceClient, hasServiceRole } from "@/lib/db";
import type { Progress } from "@/lib/progress-types";

let warned = false;

function warnFallback() {
  if (warned) return;
  warned = true;
  console.warn("[progress] SUPABASE_SERVICE_ROLE_KEY is absent; using localStorage");
}

export async function getProgress(whopUserId: string): Promise<Progress> {
  if (!hasServiceRole()) {
    warnFallback();
    return {};
  }
  const db = getServiceClient();
  if (!db) return {};
  const { data, error } = await db
    .from("lesson_progress")
    .select("lesson_id, completed, watched_seconds")
    .eq("whop_user_id", whopUserId);
  if (error || !data) {
    console.error("[progress] getProgress failed", error);
    return {};
  }
  const map: Progress = {};
  for (const row of data) {
    map[row.lesson_id as string] = {
      completed: Boolean(row.completed),
      watchedSeconds: Number(row.watched_seconds) || 0,
    };
  }
  return map;
}

export async function setProgress(
  whopUserId: string,
  lessonId: string,
  patch: Partial<Progress[string]>,
): Promise<void> {
  if (!hasServiceRole()) {
    warnFallback();
    return;
  }
  const db = getServiceClient();
  if (!db) return;
  const current = await getProgress(whopUserId);
  const next = {
    completed: current[lessonId]?.completed ?? false,
    watchedSeconds: current[lessonId]?.watchedSeconds ?? 0,
    ...patch,
  };
  const { error } = await db.from("lesson_progress").upsert(
    {
      whop_user_id: whopUserId,
      lesson_id: lessonId,
      completed: next.completed,
      watched_seconds: next.watchedSeconds,
      updated_at: new Date().toISOString(),
    },
    { onConflict: "whop_user_id,lesson_id" },
  );
  if (error) {
    console.error("[progress] setProgress failed", error);
  }
}
