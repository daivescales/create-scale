import "server-only";
import { readSession, type Session } from "@/lib/session";
import { userHasAccess } from "@/lib/whop";
import { redirect } from "next/navigation";

const cache = new Map<string, { ok: boolean; at: number }>();
const TTL = 60_000;

export async function requireAccess(): Promise<Session> {
  const session = await readSession();
  if (!session) {
    redirect("/login");
  }

  const cached = cache.get(session.sub);
  if (cached && Date.now() - cached.at < TTL) {
    if (!cached.ok) {
      redirect("/login?error=no_access");
    }
    return session;
  }

  const ok = await userHasAccess(session.sub);
  cache.set(session.sub, { ok, at: Date.now() });
  if (!ok) {
    redirect("/login?error=no_access");
  }
  return session;
}
