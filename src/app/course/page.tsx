import { CourseHome } from "@/components/course/CourseHome";
import { requireAccess } from "@/lib/access";

export default async function CoursePage() {
  const session = await requireAccess();
  const firstName = session.name.split(" ")[0] || "there";
  return <CourseHome userId={session.sub} firstName={firstName} />;
}
