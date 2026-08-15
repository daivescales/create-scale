import { Wordmark } from "@/components/Wordmark";
import { site } from "@/content/site";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";

export function Footer() {
  const year = new Date().getFullYear();
  const socials = site.footer.socials.filter((item) => item.href);

  return (
    <footer className="border-t border-white/[0.09] bg-ink text-white">
      <div className="mx-auto grid max-w-[1120px] gap-10 px-[22px] py-14 md:grid-cols-[2fr_1fr_1fr] md:px-8">
        <div>
          <Wordmark className="text-[19px] text-white" />
          <p className="mt-3 max-w-[300px] text-[13.5px] leading-relaxed text-white/[0.86]">
            {site.footer.blurb}
          </p>
        </div>
        <div>
          <p className="font-mono text-[9.5px] uppercase tracking-[0.17em] text-white/55">
            {site.footer.headings.follow}
          </p>
          {socials.length > 0 || true ? (
            <ul className="mt-4 space-y-0.5">
              <li>
                <Link
                  href="/who-am-i"
                  className="flex items-center gap-2 py-[5px] text-[14px] text-white hover:text-[#FF6B6D]"
                >
                  {site.ui.whoAmI}
                </Link>
              </li>
              {socials.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 py-[5px] text-[14px] text-white hover:text-[#FF6B6D]"
                  >
                    {item.label}
                    <ArrowUpRight size={11} className="opacity-55" />
                  </a>
                </li>
              ))}
            </ul>
          ) : null}
        </div>
        <div>
          <p className="font-mono text-[9.5px] uppercase tracking-[0.17em] text-white/55">
            {site.footer.headings.legal}
          </p>
          <ul className="mt-4 space-y-0.5">
            {site.footer.legal.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="flex items-center gap-2 py-[5px] text-[14px] text-white hover:text-[#FF6B6D]"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="mx-auto flex max-w-[1120px] flex-col gap-3 border-t border-white/[0.09] px-[22px] py-6 md:flex-row md:items-end md:justify-between md:px-8">
        <p className="text-[12px] text-white/[0.86]">
          © {year} {site.brand.name}. {site.footer.copyright}
        </p>
        <p className="max-w-[520px] text-[11.5px] text-white/[0.62]">
          {site.footer.disclaimer}
        </p>
      </div>
    </footer>
  );
}
