"use client";

import { GlowBorder } from "@/components/motion";
import { Button } from "@/components/ui/Button";
import { site } from "@/content/site";
import { cn } from "@/lib/utils";
import { Volume2 } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useRef, useState } from "react";
import { usePrefersReducedMotion } from "@/components/motion/usePrefersReducedMotion";

export function VSL() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [started, setStarted] = useState(false);
  const reduced = usePrefersReducedMotion();
  const embed = site.hero.video.embedUrl;

  const play = () => {
    setStarted(true);
    const video = videoRef.current;
    if (!video) return;
    void video.play().catch(() => {
      /* missing local file in dev is fine; overlay still dismisses */
    });
  };

  return (
    <div className="relative mx-auto mt-[52px] max-w-[880px]">
      <div
        className={cn(
          "absolute -top-[15px] left-1/2 z-20 flex items-center gap-2 whitespace-nowrap rounded-full bg-red-ink px-4 py-[7px] shadow-[0_10px_26px_-10px_rgba(217,31,34,.75)]",
          reduced
            ? "-translate-x-1/2"
            : "[animation:badge-float_3.2s_ease-in-out_infinite]",
        )}
      >
        <span
          aria-hidden
          className="h-1.5 w-1.5 rounded-full bg-white [animation:pulse-dot_2s_ease-in-out_infinite]"
        />
        <span className="font-mono text-[9.5px] uppercase tracking-[0.19em] text-white">
          {site.hero.videoBadge}
        </span>
      </div>

      <GlowBorder radius="22px" inner="20px" speed={6.5} thickness={2} glow>
        <div className="relative aspect-video w-full bg-ink bg-[radial-gradient(ellipse_at_50%_42%,rgba(232,39,42,.2),transparent_62%)]">
          {embed ? (
            <iframe
              src={embed}
              allow="autoplay; fullscreen; picture-in-picture"
              allowFullScreen
              title="Create&Scale"
              className="absolute inset-0 h-full w-full"
            />
          ) : (
            <>
              {site.hero.video.poster ? (
                // Poster must not use next/image above the fold.
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={site.hero.video.poster}
                  alt=""
                  fetchPriority="high"
                  className="absolute inset-0 h-full w-full object-cover"
                />
              ) : null}
              <video
                ref={videoRef}
                src={site.hero.video.src}
                poster={site.hero.video.poster}
                playsInline
                preload="metadata"
                controls={started}
                className="absolute inset-0 h-full w-full object-cover"
              />
              <AnimatePresence>
                {!started ? (
                  <motion.button
                    type="button"
                    aria-label="Play the video"
                    onClick={play}
                    initial={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.35 }}
                    className="absolute inset-0 z-10 flex items-center justify-center"
                  >
                    <span
                      aria-hidden
                      className="absolute h-[82px] w-[82px] rounded-full border border-white/30 [animation:ripple_2.4s_ease-out_infinite]"
                    />
                    <span
                      aria-hidden
                      className="absolute h-[82px] w-[82px] rounded-full border border-white/30 [animation:ripple_2.4s_ease-out_1.3s_infinite]"
                    />
                    <span className="relative flex h-[82px] w-[82px] items-center justify-center rounded-full bg-red shadow-[0_0_44px_-6px_rgba(232,39,42,.85)] transition-transform duration-300 hover:scale-[1.07]">
                      <span className="ml-1 h-0 w-0 border-y-[11px] border-l-[18px] border-y-transparent border-l-white" />
                    </span>
                    <span className="absolute inset-x-0 bottom-0 flex items-center justify-between px-[18px] py-[14px]">
                      <span className="inline-flex items-center gap-1.5 font-mono text-[10.5px] text-white/[0.62]">
                        <Volume2 size={12} />
                        {site.ui.soundOn}
                      </span>
                      <span className="font-mono text-[10.5px] text-white/[0.62]">
                        {site.hero.video.duration}
                      </span>
                    </span>
                  </motion.button>
                ) : null}
              </AnimatePresence>
            </>
          )}
        </div>
      </GlowBorder>

      <div className="mt-[22px] flex justify-center">
        <Button variant="primary" size="lg" href={site.hero.primaryCta.href}>
          {site.hero.primaryCta.label}
        </Button>
      </div>
      <div className="mt-4 flex flex-wrap items-center justify-center gap-3 font-mono text-[10.5px] uppercase tracking-[0.16em] text-ink-3">
        {site.hero.micro.map((item, index) => (
          <span key={item} className="inline-flex items-center gap-3">
            {index > 0 ? (
              <span aria-hidden className="h-1 w-1 rotate-45 bg-red" />
            ) : null}
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}
