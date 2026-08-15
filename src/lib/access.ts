import { createClient } from "@/lib/supabase/server";
import type { Profile } from "@/lib/supabase/types";
import { redirect } from "next/navigation";

export async function getSessionUser() {
  try {
    const supabase = await createClient();
    const {
      data: { user },
    } = await supabase.auth.getUser();
    return user;
  } catch {
    return null;
  }
}

export async function getProfile(): Promise<Profile | null> {
  const user = await getSessionUser();
  if (!user) return null;
  try {
    const supabase = await createClient();
    const { data } = await supabase
      .from("profiles")
      .select("*")
      .eq("id", user.id)
      .maybeSingle();
    return (data as Profile | null) ?? null;
  } catch {
    return null;
  }
}

export async function requireAccess() {
  const user = await getSessionUser();
  if (!user) {
    redirect("/join?next=/dashboard");
  }
  const profile = await getProfile();
  if (!profile?.has_access) {
    redirect("/checkout");
  }
  return { user, profile };
}

export async function requireAdmin() {
  const { user, profile } = await requireAccess();
  if (!profile.is_admin) {
    redirect("/dashboard");
  }
  return { user, profile };
}
