import type { ReactNode } from "react";

export function LegalLayout({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <article className="mx-auto min-h-screen max-w-[720px] px-[22px] py-28 md:px-8">
      <p className="font-mono text-[10.5px] uppercase tracking-[0.16em] text-ink-3">Legal</p>
      <h1 className="mt-4 font-display text-[clamp(1.75rem,3.6vw,2.75rem)] font-extrabold tracking-[-0.032em]">
        {title}
      </h1>
      <div className="mt-8 space-y-4 text-[15px] leading-[1.68] text-ink-2">{children}</div>
    </article>
  );
}
