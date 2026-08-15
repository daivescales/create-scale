import { LeaderboardView } from "@/components/course/LeaderboardView";
import { requireAccess } from "@/lib/access";
import { createClient } from "@/lib/supabase/server";
import type { LeaderboardRow } from "@/lib/supabase/types";

export default async function LeaderboardPage() {
  const { user } = await requireAccess();
  const supabase = await createClient();
  const { data } = await supabase.from("leaderboard").select("*");
  const rows = ((data ?? []) as LeaderboardRow[]).sort(
    (a, b) => b.total_cents - a.total_cents,
  );

  return <LeaderboardView rows={rows} userId={user.id} />;
}
