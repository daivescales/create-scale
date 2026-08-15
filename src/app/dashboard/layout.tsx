import { DashboardShell } from "@/components/course/DashboardShell";
import { requireAccess } from "@/lib/access";
import { getModulesWithProgress } from "@/lib/course";
import type { ReactNode } from "react";

export const dynamic = "force-dynamic";

export default async function DashboardLayout({ children }: { children: ReactNode }) {
  const { user, profile } = await requireAccess();
  const modules = await getModulesWithProgress(user.id);
  const total = modules.reduce((sum, mod) => sum + mod.lessons.length, 0);
  const completed = modules.reduce((sum, mod) => sum + mod.completedCount, 0);

  return (
    <DashboardShell
      modules={modules}
      percent={total === 0 ? 0 : Math.round((completed / total) * 100)}
      name={profile.full_name ?? profile.email}
      avatar={profile.avatar_url}
    >
      {children}
    </DashboardShell>
  );
}
