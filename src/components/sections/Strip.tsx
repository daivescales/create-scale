import { Marquee } from "@/components/motion";
import { site } from "@/content/site";

export function Strip() {
  return (
    <div className="mt-14 border-y border-line bg-card py-[17px]">
      <Marquee speed={34} className="mask-fade-x">
        {site.strip.map((item) => (
          <span
            key={item}
            className="inline-flex items-center gap-4 pr-8 font-mono text-[10.5px] uppercase tracking-[0.16em] text-ink-3"
          >
            {item}
            <span aria-hidden className="h-1 w-1 rotate-45 bg-red" />
          </span>
        ))}
      </Marquee>
    </div>
  );
}
