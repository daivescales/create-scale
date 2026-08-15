"use client";

import { toggleComplete, updateProgress } from "@/app/dashboard/actions";
import { cn } from "@/lib/utils";
import { Clapperboard } from "lucide-react";
import { useMemo, useRef, useState } from "react";

type LessonPlayerProps = {
  lessonId: string;
  videoUrl: string | null;
  initialWatched: number;
  completed: boolean;
};

function embedFromUrl(url: string) {
  try {
    const parsed = new URL(url);
    const host = parsed.hostname.replace("www.", "");
    if (host.includes("youtube.com")) {
      const id = parsed.searchParams.get("v");
      return id ? `https://www.youtube.com/embed/${id}` : url;
    }
    if (host === "youtu.be") {
      return `https://www.youtube.com/embed${parsed.pathname}`;
    }
    if (host.includes("vimeo.com")) {
      const id = parsed.pathname.split("/").filter(Boolean).pop();
      return id ? `https://player.vimeo.com/video/${id}` : url;
    }
    if (host.includes("wistia.com") || host.includes("wistia.net")) {
      return url;
    }
    if (host.includes("mux.com") || parsed.pathname.endsWith(".m3u8")) {
      return null;
    }
    return null;
  } catch {
    return null;
  }
}

function isNative(url: string) {
  return (
    url.endsWith(".mp4") ||
    url.endsWith(".webm") ||
    url.endsWith(".m3u8") ||
    url.includes("mux.com")
  );
}

export function LessonPlayer({
  lessonId,
  videoUrl,
  initialWatched,
  completed,
}: LessonPlayerProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const lastSent = useRef(0);
  const [localDone, setLocalDone] = useState(false);
  const done = completed || localDone;
  const embed = useMemo(
    () => (videoUrl && !isNative(videoUrl) ? embedFromUrl(videoUrl) : null),
    [videoUrl],
  );

  const onTime = () => {
    const video = videoRef.current;
    if (!video) return;
    const now = Date.now();
    if (now - lastSent.current < 5000) return;
    lastSent.current = now;
    void updateProgress(lessonId, Math.floor(video.currentTime));
    if (!done && video.duration && video.currentTime / video.duration >= 0.9) {
      setLocalDone(true);
      void toggleComplete(lessonId, true);
    }
  };

  return (
    <div className="aspect-video w-full overflow-hidden rounded-2xl border border-hairline bg-black">
      {!videoUrl ? (
        <div className="relative flex h-full w-full flex-col items-center justify-center">
          <Clapperboard className="h-10 w-10 text-red" />
          <p className="mt-4 font-mono text-xs uppercase tracking-[0.3em] text-muted">
            Coming soon
          </p>
          <span
            aria-hidden
            className="pointer-events-none absolute inset-y-0 w-1/4 bg-gradient-to-r from-transparent via-red/20 to-transparent [animation:shimmer_3s_linear_infinite]"
          />
        </div>
      ) : embed ? (
        <iframe
          src={embed}
          title="Lesson video"
          allow="autoplay; fullscreen; picture-in-picture"
          allowFullScreen
          className="h-full w-full"
        />
      ) : (
        <video
          ref={videoRef}
          src={videoUrl}
          controls
          playsInline
          preload="metadata"
          className="h-full w-full"
          onTimeUpdate={onTime}
          onLoadedMetadata={() => {
            if (videoRef.current && initialWatched) {
              videoRef.current.currentTime = initialWatched;
            }
          }}
        />
      )}
    </div>
  );
}

export function CompleteToggle({
  lessonId,
  completed,
}: {
  lessonId: string;
  completed: boolean;
}) {
  const [on, setOn] = useState(completed);
  const [burst, setBurst] = useState(false);

  const toggle = async () => {
    const next = !on;
    setOn(next);
    if (next) {
      setBurst(true);
      window.setTimeout(() => setBurst(false), 600);
    }
    await toggleComplete(lessonId, next);
  };

  return (
    <button
      type="button"
      onClick={toggle}
      className={cn(
        "relative mt-8 inline-flex items-center gap-2 rounded-full border px-5 py-2.5 text-sm transition-colors",
        on
          ? "border-red bg-red text-white"
          : "border-hairline bg-transparent text-white hover:border-red",
      )}
    >
      {burst ? (
        <span className="absolute inset-0 rounded-full border border-red [animation:pulse-dot_0.6s_ease-out]" />
      ) : null}
      <span className={cn("transition-transform", on && "scale-110")}>
        {on ? "Completed" : "Mark as complete"}
      </span>
    </button>
  );
}
