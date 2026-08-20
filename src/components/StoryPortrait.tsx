"use client";

import { site } from "@/content/site";
import { ImageIcon } from "lucide-react";
import Image from "next/image";
import { useState } from "react";

export function StoryPortrait() {
  const [failed, setFailed] = useState(false);
  const src = site.whoAmI.photo?.trim();
  const showImage = Boolean(src) && !failed;

  return (
    <div className="relative aspect-[4/5] overflow-hidden rounded-[10px] border border-line">
      {showImage ? (
        <Image
          src={src}
          alt={site.brand.author}
          fill
          sizes="(min-width: 900px) 380px, 100vw"
          className="object-cover"
          unoptimized
          onError={() => setFailed(true)}
        />
      ) : (
        <div className="flex h-full w-full flex-col items-center justify-center bg-surface-2">
          <ImageIcon className="text-ash-dim" size={32} />
          <p className="mt-3 font-mono text-[10.5px] font-medium uppercase tracking-[0.14em] text-ash-dim">
            {site.ui.photoPlaceholder}
          </p>
        </div>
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
