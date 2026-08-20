import { Button } from "@/components/ui/Button";
import { site } from "@/content/site";
import type { ReactNode } from "react";

export function LegalCallout({ children }: { children: ReactNode }) {
  return (
    <div className="mb-4 rounded-[8px] border border-red-line bg-red-wash px-5 py-4 text-[15.5px] leading-[1.72] text-ash">
      {children}
    </div>
  );
}

export function LegalLayout({
  title,
  updated,
  children,
}: {
  title: string;
  updated: string;
  children: ReactNode;
}) {
  return (
    <article className="mx-auto max-w-[760px] px-[22px] pt-[128px] pb-24 md:px-8">
      <h1 className="font-display text-[clamp(2rem,4vw,2.6rem)] font-bold tracking-[-0.025em] text-white">
        {title}
      </h1>
      <p className="mt-3 font-mono text-[10.5px] font-medium uppercase tracking-[0.14em] text-ash-dim">
        {site.ui.lastUpdated}: {updated}
      </p>
      <div className="mt-8 text-ash [&_a]:text-ash [&_a]:underline [&_a]:decoration-red-line [&_a]:underline-offset-2 hover:[&_a]:text-white [&_h2]:mt-11 [&_h2]:mb-3 [&_h2]:font-display [&_h2]:text-[20px] [&_h2]:font-bold [&_h2]:text-white [&_h3]:mt-7 [&_h3]:mb-2 [&_h3]:text-[16px] [&_h3]:font-semibold [&_h3]:text-white [&_li]:text-[15.5px] [&_li]:leading-[1.7] [&_p]:mb-4 [&_p]:text-[15.5px] [&_p]:leading-[1.72] [&_strong]:text-white [&_ul]:mb-4 [&_ul]:list-disc [&_ul]:space-y-2 [&_ul]:pl-5">
        {children}
      </div>
      <div className="mt-14">
        <Button variant="quiet" size="sm" href="/">
          {site.ui.backHome}
        </Button>
      </div>
    </article>
  );
}
