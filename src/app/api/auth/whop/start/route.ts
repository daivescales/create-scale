import { NextResponse } from "next/server";

function base64url(bytes: Uint8Array) {
  return Buffer.from(bytes).toString("base64url");
}

function randomVerifier() {
  const bytes = new Uint8Array(48);
  crypto.getRandomValues(bytes);
  return base64url(bytes);
}

async function challenge(verifier: string) {
  const digest = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(verifier));
  return base64url(new Uint8Array(digest));
}

function cookieBase() {
  return {
    httpOnly: true,
    sameSite: "lax" as const,
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 600,
  };
}

export async function GET(request: Request) {
  const url = new URL(request.url);
  const next = url.searchParams.get("next") || "/course";
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";
  const clientId = process.env.WHOP_CLIENT_ID;

  if (!clientId) {
    return NextResponse.redirect(new URL("/login?error=unknown", siteUrl));
  }

  const state = crypto.randomUUID();
  const verifier = randomVerifier();
  const codeChallenge = await challenge(verifier);
  const redirectUri = `${siteUrl}/api/auth/whop/callback`;

  const authorize = new URL("https://api.whop.com/oauth/authorize");
  authorize.searchParams.set("response_type", "code");
  authorize.searchParams.set("client_id", clientId);
  authorize.searchParams.set("redirect_uri", redirectUri);
  authorize.searchParams.set("scope", "openid profile email");
  authorize.searchParams.set("state", state);
  authorize.searchParams.set("code_challenge", codeChallenge);
  authorize.searchParams.set("code_challenge_method", "S256");

  const response = NextResponse.redirect(authorize);
  const cookies = cookieBase();
  response.cookies.set("cs_state", state, cookies);
  response.cookies.set("cs_verifier", verifier, cookies);
  response.cookies.set("cs_next", next.startsWith("/") && !next.startsWith("//") ? next : "/course", cookies);
  return response;
}
