import { getProfile } from "@/lib/access";
import { NextResponse } from "next/server";

export async function GET() {
  const profile = await getProfile();
  return NextResponse.json({ hasAccess: Boolean(profile?.has_access) });
}
