import { whop, WHOP_PRODUCT_ID } from "@/lib/whop";
import { NextResponse } from "next/server";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  if (process.env.NODE_ENV === "production") {
    return NextResponse.json({ error: "not found" }, { status: 404 });
  }

  const user = new URL(request.url).searchParams.get("user");
  if (!user) {
    return NextResponse.json({ error: "missing user" }, { status: 400 });
  }

  try {
    const raw = await whop.users.checkAccess(WHOP_PRODUCT_ID, { id: user });
    return NextResponse.json({
      productId: WHOP_PRODUCT_ID,
      user,
      raw,
    });
  } catch (err) {
    console.error("[debug/access]", err);
    return NextResponse.json(
      { error: "checkAccess failed", productId: WHOP_PRODUCT_ID, user },
      { status: 500 },
    );
  }
}
