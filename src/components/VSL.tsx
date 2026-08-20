"use client";

import { Button } from "@/components/ui/Button";
import { Frame } from "@/components/ui/Frame";
import { site } from "@/content/site";
import { Volume2 } from "lucide-react";
import { useRef, useState } from "react";

export function VSL() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [started, setStarted] = useState(false);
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
    <div className="mx-auto mt-12 max-w-[900px]">
      <Frame flush>
        <div className="relative aspect-video w-full bg-black">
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
              {!started ? (
                <button
                  type="button"
                  aria-label="Play the video"
                  onClick={play}
                  className="absolute inset-0 z-10 flex items-center justify-center"
                >
                  <span className="relative flex h-[68px] w-[68px] items-center justify-center rounded-full bg-red-ink transition-transform duration-200 hover:scale-[1.04]">
                    <span className="ml-1 h-0 w-0 border-y-[9px] border-l-[14px] border-y-transparent border-l-white" />
                  </span>
                  <span className="absolute inset-x-0 bottom-0 flex items-center justify-between bg-gradient-to-t from-black/75 to-transparent px-4 py-3">
                    <span className="inline-flex items-center gap-1.5 font-mono text-[10.5px] text-white/70">
                      <Volume2 size={13} />
                      {site.ui.soundOn}
                    </span>
                    <span className="font-mono text-[10.5px] text-white/70">
                      {site.hero.video.duration}
                    </span>
                  </span>
                </button>
              ) : null}
            </>
          )}
        </div>
      </Frame>

      <p className="mt-4 text-center font-mono text-[10.5px] font-medium uppercase tracking-[0.14em] text-ash-dim">
        {site.hero.videoBadge}
      </p>
      <div className="mt-7 flex justify-center">
        <Button variant="primary" size="lg" href={site.hero.primaryCta.href}>
          {site.hero.primaryCta.label}
        </Button>
      </div>
    </div>
  );
}
