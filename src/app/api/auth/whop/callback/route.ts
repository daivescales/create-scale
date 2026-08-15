import { sealSession, SESSION_COOKIE, sessionCookieOptions } from "@/lib/session";
import { userHasAccess } from "@/lib/whop";
import { NextResponse } from "next/server";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const TEMP = ["cs_state", "cs_verifier", "cs_next"] as const;

function siteOrigin() {
  return process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";
}

function clearTemp(response: NextResponse) {
  for (const name of TEMP) {
    response.cookies.set(name, "", { path: "/", maxAge: 0 });
  }
  return response;
}

function fail(code: string) {
  return clearTemp(NextResponse.redirect(new URL(`/login?error=${code}`, siteOrigin())));
}

export async function GET(request: Request) {
  try {
    const url = new URL(request.url);
    const code = url.searchParams.get("code");
    const state = url.searchParams.get("state");
    const cookieHeader = request.headers.get("cookie") ?? "";
    const cookies = Object.fromEntries(
      cookieHeader
        .split(";")
        .map((part) => part.trim())
        .filter(Boolean)
        .map((part) => {
          const idx = part.indexOf("=");
          return [part.slice(0, idx), decodeURIComponent(part.slice(idx + 1))];
        }),
    );

    if (!code || !state || state !== cookies.cs_state) {
      console.error("[whop] callback failed at state verification");
      return fail("state");
    }

    const redirectUri = `${siteOrigin()}/api/auth/whop/callback`;
    const tokenRes = await fetch("https://api.whop.com/oauth/token", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        grant_type: "authorization_code",
        code,
        redirect_uri: redirectUri,
        client_id: process.env.WHOP_CLIENT_ID,
        client_secret: process.env.WHOP_CLIENT_SECRET,
        code_verifier: cookies.cs_verifier,
      }),
    });

    if (!tokenRes.ok) {
      console.error("[whop] callback failed at token exchange", await tokenRes.text());
      return fail("unknown");
    }

    const tokens = (await tokenRes.json()) as { access_token?: string };
    if (!tokens.access_token) {
      console.error("[whop] callback failed at token exchange: missing access_token");
      return fail("unknown");
    }

    const userRes = await fetch("https://api.whop.com/oauth/userinfo", {
      headers: { Authorization: `Bearer ${tokens.access_token}` },
    });
    if (!userRes.ok) {
      console.error("[whop] callback failed at userinfo", await userRes.text());
      return fail("unknown");
    }

    const user = (await userRes.json()) as {
      sub?: string;
      name?: string;
      email?: string;
      picture?: string;
    };
    if (!user.sub) {
      console.error("[whop] callback failed at userinfo: missing sub");
      return fail("unknown");
    }

    const ok = await userHasAccess(user.sub);
    if (!ok) {
      console.error("[whop] callback: no access for", user.sub);
      return fail("no_access");
    }

    const jwt = await sealSession({
      sub: user.sub,
      name: user.name ?? "",
      email: user.email ?? "",
      picture: user.picture ?? "",
    });

    const next =
      cookies.cs_next?.startsWith("/") && !cookies.cs_next.startsWith("//")
        ? cookies.cs_next
        : "/course";
    const response = NextResponse.redirect(new URL(next, siteOrigin()));
    response.cookies.set(SESSION_COOKIE, jwt, sessionCookieOptions);
    return clearTemp(response);
  } catch (err) {
    console.error("[whop] callback failed at unknown", err);
    return fail("unknown");
  }
}
