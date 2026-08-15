import "server-only";
import { Whop } from "@whop/sdk";

export const whop = new Whop({ apiKey: process.env.WHOP_API_KEY || "missing" });

export const WHOP_OAUTH_BASE = "https://api.whop.com/oauth";
export const WHOP_PRODUCT_ID = process.env.NEXT_PUBLIC_WHOP_PRODUCT_ID || "";

export async function userHasAccess(whopUserId: string): Promise<boolean> {
  try {
    const res = await whop.users.checkAccess(WHOP_PRODUCT_ID, { id: whopUserId });
    return Boolean(res?.has_access);
  } catch (err) {
    console.error("[whop] checkAccess failed", err);
    return false;
  }
}
