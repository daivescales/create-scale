import { Wordmark } from "@/components/Wordmark";
import { site } from "@/content/site";
import Link from "next/link";

export function Footer() {
  const year = new Date().getFullYear();
  const socials = site.footer.socials.filter((item) => item.href);

  return (
    <footer className="border-t border-white/8 bg-ink text-white/50">
      <div className="mx-auto grid max-w-[1080px] gap-10 px-[22px] py-14 md:grid-cols-[2fr_1fr_1fr] md:px-8">
        <div>
          <Wordmark className="text-white text-[19px]" />
          <p className="mt-3 max-w-sm text-[13.5px] leading-relaxed text-white/55">
            {site.footer.blurb}
          </p>
        </div>
        <div>
          <p className="font-mono text-[9.5px] uppercase tracking-[0.18em] text-white/40">
            {site.footer.columnHeadings.follow}
          </p>
          <ul className="mt-4 space-y-2">
            {socials.map((item) => (
              <li key={item.label}>
                <Link
                  href={item.href}
                  className="text-[13.5px] text-white/55 hover:text-[#FF5A5C]"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="font-mono text-[9.5px] uppercase tracking-[0.18em] text-white/40">
            {site.footer.columnHeadings.legal}
          </p>
          <ul className="mt-4 space-y-2">
            {site.footer.legal.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="text-[13.5px] text-white/55 hover:text-[#FF5A5C]"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="mx-auto flex max-w-[1080px] flex-col gap-3 border-t border-white/8 px-[22px] py-6 md:flex-row md:items-end md:justify-between md:px-8">
        <p className="text-[12px] text-white/40">
          © {year} {site.brand.name}. {site.footer.copyright}
        </p>
        <p className="max-w-[520px] text-[11.5px] text-white/[0.36]">
          {site.footer.disclaimer}
        </p>
      </div>
    </footer>
  );
}
