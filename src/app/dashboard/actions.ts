"use server";

import { getSessionUser } from "@/lib/access";
import { createClient } from "@/lib/supabase/server";
import { revalidatePath } from "next/cache";

export async function updateProgress(lessonId: string, watchedSeconds: number) {
  const user = await getSessionUser();
  if (!user) return;
  const supabase = await createClient();
  await supabase.from("lesson_progress").upsert(
    {
      user_id: user.id,
      lesson_id: lessonId,
      watched_seconds: watchedSeconds,
      updated_at: new Date().toISOString(),
    },
    { onConflict: "user_id,lesson_id" },
  );
}

export async function toggleComplete(lessonId: string, completed: boolean) {
  const user = await getSessionUser();
  if (!user) return;
  const supabase = await createClient();
  await supabase.from("lesson_progress").upsert(
    {
      user_id: user.id,
      lesson_id: lessonId,
      completed,
      updated_at: new Date().toISOString(),
    },
    { onConflict: "user_id,lesson_id" },
  );
  revalidatePath("/dashboard");
}

export async function submitWin(form: {
  amount: number;
  clientName: string;
  dealType: "retainer" | "rev_split" | "one_time";
  proofUrl: string;
}) {
  const user = await getSessionUser();
  if (!user) return { ok: false as const, error: "Not signed in" };
  const amountCents = Math.round(form.amount * 100);
  if (amountCents <= 0) return { ok: false as const, error: "Amount must be greater than 0" };
  const supabase = await createClient();
  const { error } = await supabase.from("wins").insert({
    user_id: user.id,
    amount_cents: amountCents,
    client_name: form.clientName,
    deal_type: form.dealType,
    proof_url: form.proofUrl || null,
    status: "pending",
  });
  if (error) return { ok: false as const, error: error.message };
  revalidatePath("/dashboard/leaderboard");
  return { ok: true as const };
}

export async function signOut() {
  const supabase = await createClient();
  await supabase.auth.signOut();
  revalidatePath("/");
}
