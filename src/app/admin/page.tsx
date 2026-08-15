import { AdminPanel } from "@/components/admin/AdminPanel";
import { requireAdmin } from "@/lib/access";
import { createAdminClient } from "@/lib/supabase/admin";
import type { PendingGrant, WinRow } from "@/lib/supabase/types";

export const dynamic = "force-dynamic";

export default async function AdminPage() {
  await requireAdmin();
  const admin = createAdminClient();
  const [{ data: grants }, { data: wins }] = await Promise.all([
    admin
      .from("pending_grants")
      .select("*")
      .order("created_at", { ascending: false })
      .limit(20),
    admin
      .from("wins")
      .select("*")
      .eq("status", "pending")
      .order("created_at", { ascending: false }),
  ]);

  return (
    <AdminPanel
      grants={(grants ?? []) as PendingGrant[]}
      wins={(wins ?? []) as WinRow[]}
    />
  );
}
