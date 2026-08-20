import { SESSION_COOKIE } from "@/lib/session";
import { NextResponse } from "next/server";

export async function GET(request: Request) {
  const origin = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";
  const url = new URL(request.url);
  const next = url.searchParams.get("next");
  const target =
    next && next.startsWith("/") && !next.startsWith("//") ? next : "/";
  const response = NextResponse.redirect(new URL(target, origin));
  response.cookies.set(SESSION_COOKIE, "", { path: "/", maxAge: 0 });
  return response;
}
