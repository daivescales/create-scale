"use client";

import { site } from "@/content/site";
import { ImageIcon } from "lucide-react";
import Image from "next/image";
import { useState } from "react";

export function StoryPortrait() {
  const [failed, setFailed] = useState(false);

  return (
    <div className="relative aspect-[4/5] overflow-hidden rounded-2xl border border-line shadow-lg">
      {failed ? (
        <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#1a1a1c] to-ink">
          <ImageIcon className="text-white/30" size={32} />
          <p className="mt-3 font-mono text-[10.5px] font-medium uppercase tracking-[0.15em] text-white/[0.42]">
            {site.ui.photoPlaceholder}
          </p>
        </div>
      ) : (
        <Image
          src={site.whoAmI.photo}
          alt={site.brand.author}
          fill
          sizes="(min-width: 900px) 380px, 100vw"
          className="object-cover"
          unoptimized
          onError={() => setFailed(true)}
        />
      )}
      <div className="absolute bottom-4 left-4 flex items-center gap-2">
        <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-red" />
        <span className="font-display text-[15px] font-bold text-white">
          {site.brand.author}
        </span>
      </div>
    </div>
  );
}
