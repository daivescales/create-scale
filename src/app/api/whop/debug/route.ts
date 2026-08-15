import { requireAdmin } from "@/lib/access";
import { createAdminClient } from "@/lib/supabase/admin";
import { NextResponse } from "next/server";

export async function GET() {
  await requireAdmin();
  const admin = createAdminClient();
  const [{ data: events }, { data: grants }] = await Promise.all([
    admin
      .from("webhook_events")
      .select("id, event_type, email, created_at")
      .order("created_at", { ascending: false })
      .limit(20),
    admin
      .from("pending_grants")
      .select("*")
      .order("created_at", { ascending: false }),
  ]);

  return NextResponse.json({ events: events ?? [], pendingGrants: grants ?? [] });
}
