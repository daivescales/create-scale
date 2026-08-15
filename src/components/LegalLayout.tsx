import type { ReactNode } from "react";

export function LegalLayout({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <article className="mx-auto min-h-screen max-w-2xl px-5 py-24">
      <p className="font-mono text-xs uppercase tracking-[0.2em] text-red">Legal</p>
      <h1 className="mt-4 font-display text-5xl uppercase">{title}</h1>
      <div className="prose-legal mt-10 space-y-4 text-sm leading-relaxed text-muted">
        {children}
      </div>
    </article>
  );
}
