"use client";

import { Marquee } from "@/components/motion";
import { site } from "@/content/site";

export function TrustBar() {
  const items = [...site.trustBar, ...site.trustBar];

  return (
    <div className="border-y border-hairline bg-surface/40 py-6">
      <Marquee speed={35} pauseOnHover>
        <div className="flex items-center gap-12 px-6">
          {items.map((item, index) => (
            <span
              key={`${item}-${index}`}
              className="flex items-center gap-12 font-mono text-xs uppercase tracking-[0.25em] text-muted/70 md:text-sm"
            >
              <span
                aria-hidden
                className="h-[5px] w-[5px] rotate-45 bg-red"
              />
              {item}
            </span>
          ))}
        </div>
      </Marquee>
    </div>
  );
}
