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
      <p className="font-mono text-[10.5px] font-medium uppercase tracking-[0.15em] text-ink">
        Legal
      </p>
      <h1 className="mt-4 font-display text-[clamp(1.8rem,3.6vw,2.8rem)] font-extrabold tracking-[-0.033em] text-ink">
        {title}
      </h1>
      <div className="mt-8 space-y-4 text-[15px] leading-[1.66] text-ink">{children}</div>
    </article>
  );
}
