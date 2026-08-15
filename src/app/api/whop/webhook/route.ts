import { createAdminClient } from "@/lib/supabase/admin";
import { whopsdk } from "@/lib/whop";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const GRANT_EVENTS = new Set([
  "payment.succeeded",
  "membership.activated",
  "membership.went_valid",
]);

const REVOKE_EVENTS = new Set([
  "membership.deactivated",
  "membership.went_invalid",
  "membership.cancelled",
]);

type Payload = Record<string, unknown>;

function asRecord(value: unknown): Payload | null {
  return value !== null && typeof value === "object" ? (value as Payload) : null;
}

function readString(value: unknown) {
  return typeof value === "string" && value.trim() ? value.trim() : "";
}

function extractEmail(data: Payload) {
  const user = asRecord(data.user);
  const membership = asRecord(data.membership);
  const membershipUser = membership ? asRecord(membership.user) : null;
  const candidates = [
    user ? readString(user.email) : "",
    readString(data.email),
    readString(data.user_email),
    membershipUser ? readString(membershipUser.email) : "",
  ];
  return (candidates.find(Boolean) ?? "").toLowerCase();
}

function extractMembershipId(data: Payload) {
  return readString(data.membership_id) || readString(data.id);
}

async function grantAccess(data: Payload) {
  const email = extractEmail(data);
  const membershipId = extractMembershipId(data);
  const admin = createAdminClient();

  if (email) {
    const { data: updated } = await admin
      .from("profiles")
      .update({ has_access: true, whop_membership_id: membershipId || null })
      .ilike("email", email)
      .select("id");

    const matched = Boolean(updated && updated.length > 0);
    console.log("[whop] grant", { email, membershipId, matched });

    if (!matched) {
      await admin.from("pending_grants").insert({
        email,
        whop_membership_id: membershipId || null,
        payload: data,
      });
    }
  } else {
    console.log("[whop] grant", { email: "", membershipId, matched: false });
    await admin.from("pending_grants").insert({
      email: "",
      whop_membership_id: membershipId || null,
      payload: data,
    });
  }
}

async function revokeAccess(data: Payload) {
  const membershipId = extractMembershipId(data);
  if (!membershipId) return;
  const admin = createAdminClient();
  await admin
    .from("profiles")
    .update({ has_access: false })
    .eq("whop_membership_id", membershipId);
}

export async function POST(request: Request) {
  const bodyText = await request.text();
  const headers = Object.fromEntries(request.headers);

  let event: { type?: string; data?: unknown };
  try {
    event = whopsdk.webhooks.unwrap(bodyText, { headers });
  } catch {
    console.log("[whop] invalid signature", { headerNames: Object.keys(headers) });
    return new Response("Invalid signature", { status: 401 });
  }

  const type = event.type ?? "";
  const data = asRecord(event.data) ?? {};
  const email = extractEmail(data);

  try {
    const admin = createAdminClient();
    await admin.from("webhook_events").insert({
      event_type: type,
      email,
      payload: event,
    });
  } catch {
    // Logging must not fail the webhook.
  }

  try {
    if (GRANT_EVENTS.has(type)) {
      await grantAccess(data);
    } else if (REVOKE_EVENTS.has(type)) {
      await revokeAccess(data);
    }
  } catch (error) {
    console.log("[whop] handler error", error);
  }

  return new Response("OK", { status: 200 });
}
