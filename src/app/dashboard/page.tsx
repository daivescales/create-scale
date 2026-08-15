import { GlowBorder, Stagger, StaggerItem } from "@/components/motion";
import { Button } from "@/components/ui/Button";
import { requireAccess } from "@/lib/access";
import { getModulesWithProgress, getNextIncompleteLesson } from "@/lib/course";
import Link from "next/link";
import { ModuleProgressRing } from "@/components/course/ModuleProgressRing";

export default async function DashboardPage() {
  const { user, profile } = await requireAccess();
  const firstName = (profile.full_name ?? profile.email).split(" ")[0];
  const next = await getNextIncompleteLesson(user.id);
  const modules = await getModulesWithProgress(user.id);
  const started = modules.some((mod) => mod.completedCount > 0);

  return (
    <div>
      <h1 className="font-display text-4xl uppercase">Welcome back, {firstName}.</h1>
      {next ? (
        <div className="mt-8 max-w-3xl">
          <GlowBorder radius="1.25rem" speed={10}>
            <div className="bg-surface p-6 md:p-8">
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted">
                {started ? "Continue" : "Start here"}
              </p>
              <p className="mt-2 font-mono text-xs uppercase tracking-[0.2em] text-red">
                {next.module.title}
              </p>
              <h2 className="mt-2 font-display text-3xl uppercase">{next.lesson.title}</h2>
              <Button
                variant="primary"
                size="md"
                className="mt-6"
                href={`/dashboard/${next.module.slug}/${next.lesson.slug}`}
              >
                Continue
              </Button>
            </div>
          </GlowBorder>
        </div>
      ) : null}

      <Stagger className="mt-12 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {modules.map((mod) => {
          const nextLesson =
            mod.lessons.find((lesson) => !lesson.completed) ?? mod.lessons[0];
          const href = nextLesson
            ? `/dashboard/${mod.slug}/${nextLesson.slug}`
            : "/dashboard";
          const ratio = mod.lessons.length
            ? mod.completedCount / mod.lessons.length
            : 0;
          return (
            <StaggerItem key={mod.id}>
              <Link
                href={href}
                className="group relative block overflow-hidden rounded-2xl border border-hairline p-6 glass transition-all duration-300 hover:border-red/40"
              >
                <span className="absolute -right-2 -top-4 font-display text-7xl text-white/[0.05]">
                  {String(mod.order_index).padStart(2, "0")}
                </span>
                <div className="relative flex items-start justify-between gap-4">
                  <div>
                    <h2 className="font-display text-2xl uppercase">{mod.title}</h2>
                    <p className="mt-2 text-sm text-muted">{mod.summary}</p>
                    <p className="mt-4 font-mono text-[10px] uppercase tracking-[0.2em] text-muted">
                      {mod.lessons.length} lessons
                    </p>
                  </div>
                  <ModuleProgressRing value={ratio} />
                </div>
              </Link>
            </StaggerItem>
          );
        })}
      </Stagger>
    </div>
  );
}
