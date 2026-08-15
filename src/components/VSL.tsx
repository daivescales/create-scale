"use client";

import { GlowBorder, usePrefersReducedMotion } from "@/components/motion";
import { site } from "@/content/site";
import { AnimatePresence, motion } from "motion/react";
import { Play, Volume2 } from "lucide-react";
import { useRef, useState } from "react";

const EASE = [0.16, 1, 0.3, 1] as const;

function CornerBrackets() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-3 z-10">
      <span className="absolute top-0 left-0 h-7 w-7 border-t border-l border-red-hot opacity-60" />
      <span className="absolute top-0 right-0 h-7 w-7 border-t border-r border-red-hot opacity-60" />
      <span className="absolute bottom-0 left-0 h-7 w-7 border-b border-l border-red-hot opacity-60" />
      <span className="absolute bottom-0 right-0 h-7 w-7 border-b border-r border-red-hot opacity-60" />
    </div>
  );
}

function Ripple({ reduced }: { reduced: boolean }) {
  if (reduced) return null;
  return (
    <>
      <motion.span
        aria-hidden
        className="absolute inset-0 rounded-full border border-red"
        initial={{ scale: 1, opacity: 0.6 }}
        animate={{ scale: 1.8, opacity: 0 }}
        transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
      />
      <motion.span
        aria-hidden
        className="absolute inset-0 rounded-full border border-red"
        initial={{ scale: 1, opacity: 0.6 }}
        animate={{ scale: 1.8, opacity: 0 }}
        transition={{ duration: 2, repeat: Infinity, ease: "linear", delay: 1 }}
      />
    </>
  );
}

export function VSL() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [hasStarted, setHasStarted] = useState(false);
  const reduced = usePrefersReducedMotion();
  const embedUrl = site.hero.video.embedUrl;

  const startPlayback = () => {
    setHasStarted(true);
    const video = videoRef.current;
    if (!video) return;
    video.muted = false;
    video.controls = true;
    void video.play();
  };

  return (
    <div className="relative">
      <div className="absolute -top-4 left-1/2 z-20 -translate-x-1/2">
        <div
          className="flex items-center gap-2 rounded-full border border-red bg-black px-5 py-2 [animation:float-slow_4s_ease-in-out_infinite]"
        >
          <span
            aria-hidden
            className="h-1.5 w-1.5 rounded-full bg-red [animation:pulse-dot_2s_ease-in-out_infinite]"
          />
          <span className="font-mono text-[11px] uppercase tracking-[0.2em]">
            {site.hero.videoBadge}
          </span>
        </div>
      </div>

      <GlowBorder radius="1.5rem" speed={6} thickness={2} glow>
        <div className="relative aspect-video w-full bg-black">
          {embedUrl ? (
            <iframe
              src={embedUrl}
              allow="autoplay; fullscreen; picture-in-picture"
              allowFullScreen
              className="absolute inset-0 h-full w-full"
              title="Daive VSL"
            />
          ) : (
            <video
              ref={videoRef}
              src={site.hero.video.src}
              poster={site.hero.video.poster}
              playsInline
              preload="metadata"
              className="absolute inset-0 h-full w-full object-cover"
            />
          )}

          <CornerBrackets />

          {!hasStarted && !reduced ? (
            <motion.div
              aria-hidden
              className="pointer-events-none absolute inset-y-0 w-[30%] -skew-x-12 bg-gradient-to-r from-transparent via-white/[0.06] to-transparent mix-blend-overlay"
              initial={{ x: "-120%" }}
              animate={{ x: "320%" }}
              transition={{ duration: 7, repeat: Infinity, ease: "linear" }}
            />
          ) : null}

          <AnimatePresence>
            {!embedUrl && !hasStarted ? (
              <motion.button
                type="button"
                aria-label="Play the video"
                onClick={startPlayback}
                initial={{ opacity: 1 }}
                exit={{ opacity: 0, scale: 1.05 }}
                transition={{ duration: 0.4, ease: EASE }}
                className="absolute inset-0 z-20 flex items-center justify-center bg-black/40 backdrop-blur-[2px]"
              >
                <span className="relative flex h-24 w-24 items-center justify-center">
                  <Ripple reduced={reduced} />
                  <span className="relative flex h-24 w-24 items-center justify-center rounded-full bg-red shadow-[0_0_40px_-8px_rgba(232,39,42,0.8)] transition-transform duration-300 hover:scale-[1.08] hover:shadow-[0_0_28px_-4px_rgba(232,39,42,1)]">
                    <Play className="ml-1 h-8 w-8 fill-white text-white" />
                  </span>
                </span>
                <span className="absolute bottom-4 left-4 flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-white/70">
                  <Volume2 className="h-3.5 w-3.5" />
                  {site.hero.soundHint}
                </span>
              </motion.button>
            ) : null}
          </AnimatePresence>
        </div>
      </GlowBorder>
    </div>
  );
}
