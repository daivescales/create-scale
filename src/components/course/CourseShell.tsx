"use client";

import { Wordmark } from "@/components/Wordmark";
import { allLessons, modules, type CourseModule } from "@/content/course";
import { site } from "@/content/site";
import { useProgress } from "@/lib/progress";
import type { Session } from "@/lib/session";
import { cn } from "@/lib/utils";
import { CheckCircle2, LogOut, Menu, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, type ReactNode } from "react";

type CourseShellProps = {
  session: Session;
  children: ReactNode;
  discordUrl?: string;
};

export function CourseShell({ session, children, discordUrl }: CourseShellProps) {
  const pathname = usePathname();
  const { progress } = useProgress(session.sub);
  const [open, setOpen] = useState(false);
  const drawerRef = useRef<HTMLElement>(null);
  const lessons = allLessons();
  const total = lessons.length;
  const done = lessons.filter((item) => progress[item.id]?.completed).length;
  const percent = total ? Math.round((done / total) * 100) : 0;
  const current = lessons.find(
    (item) => pathname === `/course/${item.module.slug}/${item.lesson.slug}`,
  );
  const [seenPath, setSeenPath] = useState(pathname);
  if (seenPath !== pathname) {
    setSeenPath(pathname);
    setOpen(false);
  }

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    const root = drawerRef.current;
    const focusable = root?.querySelectorAll<HTMLElement>(
      'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
    );
    focusable?.[0]?.focus();
    const trap = (event: KeyboardEvent) => {
      if (event.key !== "Tab" || !focusable?.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", trap);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("keydown", trap);
    };
  }, [open]);

  const firstName = session.name.split(" ")[0] || site.brand.author;

  return (
    <div className="min-h-screen bg-bg text-ash">
      <div className="flex min-h-screen">
        <aside className="hidden w-[280px] shrink-0 border-r border-line bg-surface lg:flex lg:flex-col">
          <SidebarBody
            progress={progress}
            percent={percent}
            session={session}
            discordUrl={discordUrl}
            pathname={pathname}
          />
        </aside>
        <div className="flex min-w-0 flex-1 flex-col">
          <div className="flex items-center gap-3 border-b border-line bg-surface px-4 py-3 lg:hidden">
            <button
              type="button"
              aria-label="Open course menu"
              onClick={() => setOpen(true)}
              className="rounded-lg p-2 hover:bg-ink/[0.045]"
            >
              <Menu size={18} />
            </button>
            <p className="truncate text-[14px] font-semibold">
              {current?.lesson.title ?? `Welcome back, ${firstName}.`}
            </p>
          </div>
          <div className="flex-1 px-[22px] py-8 md:px-8 md:py-10">{children}</div>
        </div>
      </div>

      <AnimatePresence>
        {open ? (
          <>
            <motion.button
              type="button"
              aria-label="Close menu"
              className="fixed inset-0 z-40 bg-ink/40 lg:hidden"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.22 }}
              onClick={() => setOpen(false)}
            />
            <motion.aside
              ref={drawerRef}
              className="fixed inset-y-0 left-0 z-50 flex w-[280px] flex-col border-r border-line bg-surface lg:hidden"
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            >
              <div className="flex items-center justify-between px-4 py-3">
                <Wordmark href="/course" />
                <button
                  type="button"
                  aria-label="Close course menu"
                  onClick={() => setOpen(false)}
                  className="rounded-lg p-2 hover:bg-ink/[0.045]"
                >
                  <X size={16} />
                </button>
              </div>
              <SidebarBody
                progress={progress}
                percent={percent}
                session={session}
                discordUrl={discordUrl}
                pathname={pathname}
              />
            </motion.aside>
          </>
        ) : null}
      </AnimatePresence>
    </div>
  );
}

function SidebarBody({
  progress,
  percent,
  session,
  discordUrl,
  pathname,
}: {
  progress: Record<string, { completed: boolean; watchedSeconds: number }>;
  percent: number;
  session: Session;
  discordUrl?: string;
  pathname: string;
}) {
  return (
    <>
      <div className="hidden border-b border-line px-5 py-4 lg:block">
        <Wordmark href="/course" />
      </div>
      <nav className="flex-1 overflow-y-auto px-3 py-4">
        {modules.map((mod) => (
          <ModuleGroup
            key={mod.slug}
            mod={mod}
            progress={progress}
            pathname={pathname}
          />
        ))}
      </nav>
      <div className="border-t border-line px-4 py-4">
        <div className="mb-3 h-[3px] overflow-hidden rounded-full bg-surface-2">
          <div
            className="h-full origin-left bg-red-ink transition-transform duration-300"
            style={{ transform: `scaleX(${percent / 100})` }}
          />
        </div>
        <p className="font-mono text-[10.5px] font-medium uppercase tracking-[0.15em] text-ash">
          {percent}% complete
        </p>
        <div className="mt-3 flex items-center gap-2">
          {session.picture ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={session.picture}
              alt=""
              className="h-7 w-7 rounded-full object-cover"
            />
          ) : (
            <span className="h-7 w-7 rounded-full bg-gradient-to-br from-red to-[#8E0F12]" />
          )}
          <p className="truncate text-[13px] font-semibold">{session.name || "Member"}</p>
        </div>
        <div className="mt-3 flex items-center gap-3">
          <Link
            href="/api/auth/logout"
            className="inline-flex items-center gap-1.5 text-[13px] font-medium text-ash"
          >
            <LogOut size={13} />
            {site.ui.logOut}
          </Link>
          {discordUrl ? (
            <a
              href={discordUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[13px] font-medium text-ash"
            >
              {site.ui.community}
            </a>
          ) : null}
        </div>
      </div>
    </>
  );
}

function ModuleGroup({
  mod,
  progress,
  pathname,
}: {
  mod: CourseModule;
  progress: Record<string, { completed: boolean; watchedSeconds: number }>;
  pathname: string;
}) {
  const done = mod.lessons.filter(
    (lesson) => progress[`${mod.slug}/${lesson.slug}`]?.completed,
  ).length;
  const active = pathname.startsWith(`/course/${mod.slug}`);
  const [open, setOpen] = useState(true);
  const expanded = open || active;

  return (
    <div className="mb-2">
      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        className="flex w-full items-center justify-between rounded-lg px-2 py-2 text-left hover:bg-ink/[0.045]"
      >
        <span className="text-[13.5px] font-semibold">{mod.title}</span>
        <span className="font-mono text-[10.5px] font-medium text-ash">
          {done}/{mod.lessons.length}
        </span>
      </button>
      {expanded ? (
        <ul className="mt-1 space-y-0.5 pl-1">
          {mod.lessons.map((lesson) => {
            const id = `${mod.slug}/${lesson.slug}`;
            const href = `/course/${mod.slug}/${lesson.slug}`;
            const current = pathname === href;
            const completed = Boolean(progress[id]?.completed);
            return (
              <li key={lesson.slug}>
                <Link
                  href={href}
                  className={cn(
                    "flex items-center gap-2 rounded-md py-1.5 pr-2 pl-2 text-[13px]",
                    current
                      ? "border-l-2 border-red bg-red-wash text-ash"
                      : "text-ash hover:bg-ink/[0.045]",
                  )}
                >
                  {completed ? (
                    <CheckCircle2 size={14} className="shrink-0 text-red-ink" />
                  ) : (
                    <span className="h-3.5 w-3.5 shrink-0 rounded-full border border-line" />
                  )}
                  <span className="truncate">{lesson.title}</span>
                </Link>
              </li>
            );
          })}
        </ul>
      ) : null}
    </div>
  );
}
