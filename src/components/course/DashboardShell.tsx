"use client";

import { signOut } from "@/app/dashboard/actions";
import type { ModuleWithProgress } from "@/lib/course";
import { cn } from "@/lib/utils";
import { AnimatePresence, motion } from "motion/react";
import { CheckCircle2, Trophy } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState, type ReactNode } from "react";

export function DashboardShell({
  modules,
  percent,
  name,
  avatar,
  children,
}: {
  modules: ModuleWithProgress[];
  percent: number;
  name: string;
  avatar: string | null;
  children: ReactNode;
}) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const currentTitle =
    modules
      .flatMap((mod) => mod.lessons.map((lesson) => ({ ...lesson, moduleSlug: mod.slug })))
      .find((lesson) => pathname?.includes(`/${lesson.moduleSlug}/${lesson.slug}`))?.title ??
    "Course";

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const nav = (
    <aside className="flex h-full w-[280px] flex-col border-r border-hairline bg-surface">
      <Link
        href="/dashboard"
        onClick={() => setOpen(false)}
        className="px-5 py-5 font-display text-2xl uppercase tracking-tight"
      >
        DAIV<span className="text-red">E</span>
      </Link>
      <nav className="flex-1 overflow-y-auto px-3 pb-6">
        {modules.map((mod) => (
          <details key={mod.id} className="group mb-1" open>
            <summary className="flex cursor-pointer list-none items-center justify-between rounded-lg px-2 py-2 text-sm hover:bg-white/5">
              <span className="font-medium">{mod.title}</span>
              <span className="font-mono text-[10px] text-muted">
                {mod.completedCount}/{mod.lessons.length}
              </span>
            </summary>
            <ul className="mb-2 ml-2">
              {mod.lessons.map((lesson) => {
                const href = `/dashboard/${mod.slug}/${lesson.slug}`;
                const active = pathname === href;
                return (
                  <li key={lesson.id}>
                    <Link
                      href={href}
                      onClick={() => setOpen(false)}
                      className={cn(
                        "relative flex items-center gap-2 rounded-md py-1.5 pl-3 text-sm text-muted hover:text-white",
                        active && "bg-white/5 text-white",
                      )}
                    >
                      {active ? (
                        <span className="absolute top-1 bottom-1 left-0 w-0.5 bg-red" />
                      ) : null}
                      {lesson.completed ? (
                        <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-red" />
                      ) : (
                        <span className="h-3.5 w-3.5 shrink-0 rounded-full border border-hairline" />
                      )}
                      <span className="truncate">{lesson.title}</span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </details>
        ))}
        <Link
          href="/dashboard/leaderboard"
          onClick={() => setOpen(false)}
          className="mt-4 flex items-center gap-2 rounded-lg px-2 py-2 text-sm text-muted hover:text-white"
        >
          <Trophy className="h-4 w-4 text-red" />
          Leaderboard
        </Link>
      </nav>
      <div className="border-t border-hairline p-4">
        <div className="mb-3 h-1 overflow-hidden rounded-full bg-black">
          <div className="h-full bg-red" style={{ width: `${percent}%` }} />
        </div>
        <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted">
          {percent}% complete
        </p>
        <div className="mt-4 flex items-center justify-between gap-3">
          <div className="flex min-w-0 items-center gap-2">
            <span className="flex h-8 w-8 items-center justify-center overflow-hidden rounded-full bg-surface-2 text-xs">
              {avatar ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={avatar} alt="" className="h-full w-full object-cover" />
              ) : (
                name.slice(0, 1).toUpperCase()
              )}
            </span>
            <span className="truncate text-sm">{name}</span>
          </div>
          <button
            type="button"
            onClick={() => signOut()}
            className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted hover:text-red"
          >
            Sign out
          </button>
        </div>
      </div>
    </aside>
  );

  return (
    <div className="min-h-screen bg-black">
      <div className="hidden lg:fixed lg:inset-y-0 lg:flex">{nav}</div>
      <div className="lg:hidden flex items-center justify-between border-b border-hairline px-4 py-3">
        <button
          type="button"
          aria-label="Open course menu"
          onClick={() => setOpen(true)}
          className="flex h-10 w-10 items-center justify-center"
        >
          <span className="flex h-3.5 w-5 flex-col justify-between">
            <span className="h-px w-full bg-white" />
            <span className="h-px w-full bg-white" />
            <span className="h-px w-full bg-white" />
          </span>
        </button>
        <p className="truncate font-display uppercase">{currentTitle}</p>
        <span className="w-10" />
      </div>
      <AnimatePresence>
        {open ? (
          <>
            <motion.div
              className="fixed inset-0 z-40 bg-black/70 lg:hidden"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setOpen(false)}
            />
            <motion.div
              className="fixed inset-y-0 left-0 z-50 lg:hidden"
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            >
              {nav}
            </motion.div>
          </>
        ) : null}
      </AnimatePresence>
      <div className="lg:pl-[280px]">
        <div className="min-h-screen px-5 py-8 md:px-10 md:py-12">{children}</div>
      </div>
    </div>
  );
}
