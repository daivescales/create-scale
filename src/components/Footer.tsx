import { site } from "@/content/site";
import Link from "next/link";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden border-t border-hairline">
      <div className="relative z-10 mx-auto grid max-w-[1200px] gap-10 px-5 py-16 md:grid-cols-3 md:px-8">
        <p className="max-w-sm text-sm leading-relaxed text-muted">
          {site.footer.blurb}
        </p>
        <div>
          <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted">
            Social
          </p>
          <ul className="mt-4 space-y-2">
            {site.footer.socials.map((item) => (
              <li key={item.label}>
                <Link
                  href={item.href === "EDIT" ? "#" : item.href}
                  className="text-sm text-white/80 transition-colors hover:text-red"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted">
            Legal
          </p>
          <ul className="mt-4 space-y-2">
            {site.footer.legal.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="text-sm text-white/80 transition-colors hover:text-red"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div
        aria-hidden
        className="pointer-events-none select-none text-center font-display text-[clamp(4rem,18vw,16rem)] uppercase leading-[0.8] tracking-tight text-white/[0.04]"
      >
        DAIVE
      </div>

      <div className="relative z-10 mx-auto flex max-w-[1200px] flex-col gap-4 px-5 py-8 md:flex-row md:items-end md:justify-between md:px-8">
        <p className="text-xs text-muted">
          © {year} Daive. All rights reserved.
        </p>
        <p className="max-w-xl text-xs text-muted/70">{site.footer.disclaimer}</p>
      </div>
    </footer>
  );
}
