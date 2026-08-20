import { Wordmark } from "@/components/Wordmark";
import { site } from "@/content/site";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";

export function Footer() {
  const year = new Date().getFullYear();
  const socials = site.footer.socials.filter((item) => item.href);

  return (
    <footer className="border-t border-line bg-black">
      <div className="mx-auto grid max-w-[1120px] gap-10 px-[22px] py-14 md:grid-cols-[2fr_1fr_1fr] md:px-8">
        <div>
          <Wordmark />
          <p className="mt-3 max-w-[300px] text-[13.5px] leading-relaxed text-ash">
            {site.footer.blurb}
          </p>
        </div>
        <div>
          <p className="font-mono text-[10px] font-medium uppercase tracking-[0.14em] text-ash-dim">
            {site.footer.headings.follow}
          </p>
          <ul className="mt-4 space-y-0.5">
            <li>
              <Link
                href="/who-am-i"
                className="block py-[5px] text-[14px] text-ash transition-colors duration-200 hover:text-white"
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
                  className="flex items-center gap-2 py-[5px] text-[14px] text-ash transition-colors duration-200 hover:text-white"
                >
                  {item.label}
                  <ArrowUpRight size={11} className="opacity-55" />
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="font-mono text-[10px] font-medium uppercase tracking-[0.14em] text-ash-dim">
            {site.footer.headings.legal}
          </p>
          <ul className="mt-4 space-y-0.5">
            {site.footer.legal.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="block py-[5px] text-[14px] text-ash transition-colors duration-200 hover:text-white"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="mx-auto flex max-w-[1120px] flex-col gap-3 border-t border-line-2 px-[22px] pt-5 pb-6 md:flex-row md:items-center md:justify-between md:px-8">
        <p className="text-[11.5px] text-ash-dim">
          © {year} {site.brand.name}. {site.footer.copyright}
        </p>
        <div className="flex flex-wrap items-center gap-3 text-[11.5px] text-ash-dim">
          <p className="max-w-[420px]">{site.footer.disclaimer}</p>
          <span aria-hidden className="hidden h-2.5 w-px bg-line md:inline-block" />
          <Link
            href="/login"
            className="whitespace-nowrap transition-colors duration-200 hover:text-white"
          >
            Student login
          </Link>
        </div>
      </div>
    </footer>
  );
}
