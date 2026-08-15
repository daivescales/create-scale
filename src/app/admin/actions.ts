"use server";

import { requireAdmin } from "@/lib/access";
import { createAdminClient } from "@/lib/supabase/admin";
import { revalidatePath } from "next/cache";

export async function grantAccessByEmail(email: string) {
  await requireAdmin();
  const admin = createAdminClient();
  const normalized = email.trim().toLowerCase();
  const { data } = await admin
    .from("profiles")
    .update({ has_access: true })
    .ilike("email", normalized)
    .select("id");
  if (!data?.length) {
    await admin.from("pending_grants").insert({ email: normalized });
  }
  revalidatePath("/admin");
}

export async function grantPending(id: string) {
  await requireAdmin();
  const admin = createAdminClient();
  const { data: grant } = await admin
    .from("pending_grants")
    .select("*")
    .eq("id", id)
    .maybeSingle();
  if (!grant) return;
  await admin
    .from("profiles")
    .update({
      has_access: true,
      whop_membership_id: grant.whop_membership_id,
    })
    .ilike("email", grant.email);
  await admin.from("pending_grants").delete().eq("id", id);
  revalidatePath("/admin");
}

export async function reviewWin(id: string, status: "approved" | "rejected") {
  await requireAdmin();
  const admin = createAdminClient();
  await admin.from("wins").update({ status }).eq("id", id);
  revalidatePath("/admin");
  revalidatePath("/dashboard/leaderboard");
}
