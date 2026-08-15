"use client";

import { grantAccessByEmail, grantPending, reviewWin } from "@/app/admin/actions";
import { Button } from "@/components/ui/Button";
import type { PendingGrant, WinRow } from "@/lib/supabase/types";
import { useState, type FormEvent } from "react";

export function AdminPanel({
  grants,
  wins,
}: {
  grants: PendingGrant[];
  wins: WinRow[];
}) {
  const [email, setEmail] = useState("");
  const [busy, setBusy] = useState(false);

  const onGrant = async (event: FormEvent) => {
    event.preventDefault();
    setBusy(true);
    await grantAccessByEmail(email);
    setEmail("");
    setBusy(false);
  };

  return (
    <div className="mx-auto min-h-screen max-w-3xl px-5 py-16">
      <h1 className="font-display text-4xl uppercase">Admin</h1>
      <form onSubmit={onGrant} className="mt-8 flex gap-3">
        <input
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          placeholder="email@domain.com"
          className="flex-1 rounded-xl border border-hairline bg-surface-2 px-4 py-3 text-sm outline-none focus:border-red focus:ring-2 focus:ring-red/30"
        />
        <Button variant="primary" type="submit" disabled={busy}>
          Grant access
        </Button>
      </form>

      <h2 className="mt-14 font-display text-2xl uppercase">Pending grants</h2>
      <ul className="mt-4 divide-y divide-hairline border-y border-hairline">
        {grants.length === 0 ? (
          <li className="py-4 text-sm text-muted">No pending grants.</li>
        ) : (
          grants.map((grant) => (
            <li key={grant.id} className="flex items-center justify-between py-4">
              <div>
                <p className="text-sm">{grant.email || "no email"}</p>
                <p className="font-mono text-[10px] text-muted">
                  {grant.whop_membership_id ?? "no membership id"}
                </p>
              </div>
              <Button variant="outline" size="sm" onClick={() => grantPending(grant.id)}>
                Grant
              </Button>
            </li>
          ))
        )}
      </ul>

      <h2 className="mt-14 font-display text-2xl uppercase">Pending wins</h2>
      <ul className="mt-4 divide-y divide-hairline border-y border-hairline">
        {wins.length === 0 ? (
          <li className="py-4 text-sm text-muted">No pending wins.</li>
        ) : (
          wins.map((win) => (
            <li key={win.id} className="flex items-center justify-between gap-4 py-4">
              <div>
                <p className="text-sm">
                  {win.client_name ?? "Unnamed"} · ${(win.amount_cents / 100).toLocaleString()}
                </p>
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted">
                  {win.deal_type}
                </p>
              </div>
              <div className="flex gap-2">
                <Button variant="primary" size="sm" onClick={() => reviewWin(win.id, "approved")}>
                  Approve
                </Button>
                <Button variant="outline" size="sm" onClick={() => reviewWin(win.id, "rejected")}>
                  Reject
                </Button>
              </div>
            </li>
          ))
        )}
      </ul>
    </div>
  );
}
