"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { loadProgress, saveProgressPatch } from "@/app/course/actions";
import type { Progress } from "@/lib/progress-types";

export type { Progress };

function storageKey(userId: string) {
  return `cs:progress:${userId}`;
}

function readLocal(userId: string): Progress {
  try {
    const raw = localStorage.getItem(storageKey(userId));
    if (!raw) return {};
    return JSON.parse(raw) as Progress;
  } catch {
    return {};
  }
}

function writeLocal(userId: string, progress: Progress) {
  localStorage.setItem(storageKey(userId), JSON.stringify(progress));
}

export async function getProgress(userId: string): Promise<Progress> {
  if (typeof window !== "undefined") {
    return readLocal(userId);
  }
  return {};
}

export async function setProgress(
  userId: string,
  lessonId: string,
  patch: Partial<Progress[string]>,
): Promise<void> {
  if (typeof window === "undefined") return;
  const current = readLocal(userId);
  const next = {
    ...current,
    [lessonId]: {
      completed: current[lessonId]?.completed ?? false,
      watchedSeconds: current[lessonId]?.watchedSeconds ?? 0,
      ...patch,
    },
  };
  writeLocal(userId, next);
}

export function useProgress(userId: string) {
  const [progress, setState] = useState<Progress>({});
  const [source, setSource] = useState<"local" | "db">("local");
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let cancelled = false;
    void (async () => {
      const loaded = await loadProgress();
      if (cancelled) return;
      if (loaded.source === "db") {
        setSource("db");
        setState(loaded.progress);
      } else {
        setSource("local");
        setState(readLocal(userId));
      }
      setReady(true);
    })();
    return () => {
      cancelled = true;
    };
  }, [userId]);

  const patchLesson = useCallback(
    async (id: string, patch: Partial<Progress[string]>) => {
      setState((current) => {
        const next = {
          ...current,
          [id]: {
            completed: current[id]?.completed ?? false,
            watchedSeconds: current[id]?.watchedSeconds ?? 0,
            ...patch,
          },
        };
        if (source === "local") writeLocal(userId, next);
        return next;
      });
      if (source === "db") {
        await saveProgressPatch(id, patch);
      }
    },
    [source, userId],
  );

  const stats = useMemo(() => progress, [progress]);

  return { progress: stats, patchLesson, ready, source };
}
