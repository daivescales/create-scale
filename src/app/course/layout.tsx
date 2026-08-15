import { CourseShell } from "@/components/course/CourseShell";
import { requireAccess } from "@/lib/access";
import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "Course",
  robots: { index: false, follow: false },
};

export default async function CourseLayout({ children }: { children: ReactNode }) {
  const session = await requireAccess();
  const discordUrl = process.env.NEXT_PUBLIC_DISCORD_INVITE_URL || undefined;

  return (
    <CourseShell session={session} discordUrl={discordUrl}>
      {children}
    </CourseShell>
  );
}
