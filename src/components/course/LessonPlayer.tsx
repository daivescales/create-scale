"use client";

import { saveWatched } from "@/app/course/actions";
import { site } from "@/content/site";
import { Clapperboard } from "lucide-react";
import { useMemo, useRef } from "react";

type LessonPlayerProps = {
  lessonId: string;
  videoUrl: string;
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
    if (host.includes("wistia.com") || host.includes("wistia.net")) return url;
    if (host.includes("mux.com")) return url;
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

export function LessonPlayer({ lessonId, videoUrl }: LessonPlayerProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const lastSent = useRef(0);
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
    void saveWatched(lessonId, Math.floor(video.currentTime), video.duration || undefined);
  };

  return (
    <div className="relative aspect-video w-full overflow-hidden rounded-[10px] border border-line bg-[#08080A]">
      {!videoUrl ? (
        <div className="relative flex h-full w-full flex-col items-center justify-center overflow-hidden bg-surface-2">
          <div
            aria-hidden
            className="absolute inset-0 opacity-50"
            style={{
              backgroundImage:
                "linear-gradient(#26262C 1px,transparent 1px),linear-gradient(90deg,#26262C 1px,transparent 1px)",
              backgroundSize: "22px 22px",
            }}
          />
          <Clapperboard size={36} className="relative text-red" />
          <p className="relative mt-4 font-mono text-[10.5px] font-medium uppercase tracking-[0.14em] text-ash-dim">
            {site.ui.comingSoon}
          </p>
        </div>
      ) : embed ? (
        <iframe
          src={embed}
          title="Lesson"
          allow="autoplay; fullscreen; picture-in-picture"
          allowFullScreen
          className="absolute inset-0 h-full w-full"
        />
      ) : (
        <video
          ref={videoRef}
          src={videoUrl}
          controls
          playsInline
          preload="metadata"
          onTimeUpdate={onTime}
          className="absolute inset-0 h-full w-full object-cover"
        />
      )}
    </div>
  );
}
