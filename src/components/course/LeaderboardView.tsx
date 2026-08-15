"use client";

import { submitWin } from "@/app/dashboard/actions";
import { Counter, GlowBorder } from "@/components/motion";
import { Button } from "@/components/ui/Button";
import type { LeaderboardRow } from "@/lib/supabase/types";
import { cn } from "@/lib/utils";
import { AnimatePresence, motion } from "motion/react";
import { ArrowRight } from "lucide-react";
import { useEffect, useId, useRef, useState, type FormEvent } from "react";

export function LeaderboardView({
  rows,
  userId,
}: {
  rows: LeaderboardRow[];
  userId: string;
}) {
  const [open, setOpen] = useState(false);
  const top = rows.slice(0, 3);
  const rest = rows.slice(3);
  const you = rows.find((row) => row.user_id === userId);
  const youRank = you ? rows.findIndex((row) => row.user_id === userId) + 1 : null;
  const youVisible = youRank !== null && youRank <= rows.length && youRank > 3;

  return (
    <div>
      <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <h1 className="font-display text-4xl uppercase">Leaderboard</h1>
          <p className="mt-2 max-w-xl text-sm text-muted">
            Wins are verified before they appear. Submit a closed deal and it shows up after
            review.
          </p>
        </div>
        <Button variant="primary" onClick={() => setOpen(true)}>
          Submit a win
        </Button>
      </div>

      {rows.length === 0 ? (
        <div className="mt-16 flex items-center gap-3 text-sm text-muted">
          No wins logged yet. Be the first.
          <ArrowRight className="h-4 w-4 text-red" />
        </div>
      ) : (
        <>
          <div className="mt-12 grid gap-4 md:grid-cols-3">
            {top.map((row, index) => {
              const card = (
                <article className="bg-surface p-6 text-center">
                  <p className="font-display text-6xl text-white/20">{index + 1}</p>
                  <p className="mt-2 font-semibold">{row.display_name}</p>
                  <p className="mt-3 font-display text-4xl red-text-glow">
                    <Counter to={Math.round(row.total_cents / 100)} prefix="$" />
                  </p>
                  <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.2em] text-muted">
                    {row.deal_count} deals
                  </p>
                </article>
              );
              return index === 0 ? (
                <GlowBorder key={row.user_id} radius="1.25rem" speed={10}>
                  {card}
                </GlowBorder>
              ) : (
                <div
                  key={row.user_id}
                  className="overflow-hidden rounded-2xl border border-hairline"
                >
                  {card}
                </div>
              );
            })}
          </div>

          <div className="mt-10 overflow-hidden rounded-2xl border border-hairline">
            {rest.map((row, index) => {
              const rank = index + 4;
              const isYou = row.user_id === userId;
              return (
                <div
                  key={row.user_id}
                  className={cn(
                    "group relative flex items-center gap-4 border-b border-hairline px-4 py-4 last:border-b-0 transition-transform hover:-translate-y-px",
                    isYou && "bg-red/10",
                  )}
                >
                  <span className="absolute top-0 bottom-0 left-0 w-0.5 origin-top scale-y-0 bg-red transition-transform group-hover:scale-y-100" />
                  <span className="w-8 font-mono text-sm text-muted">{rank}</span>
                  <span className="flex-1 font-medium">{row.display_name}</span>
                  {isYou ? (
                    <span className="rounded-full bg-red px-2 py-0.5 font-mono text-[10px] uppercase tracking-[0.2em]">
                      You
                    </span>
                  ) : null}
                  <span className="font-mono text-xs text-muted">{row.deal_count}</span>
                  <span className="w-24 text-right font-display">
                    ${(row.total_cents / 100).toLocaleString()}
                  </span>
                </div>
              );
            })}
          </div>

          {you && !youVisible && youRank && youRank > 3 ? (
            <div className="mt-4 flex items-center gap-4 rounded-2xl border border-red/40 bg-red/10 px-4 py-4">
              <span className="w-8 font-mono text-sm">{youRank}</span>
              <span className="flex-1 font-medium">{you.display_name}</span>
              <span className="rounded-full bg-red px-2 py-0.5 font-mono text-[10px] uppercase tracking-[0.2em]">
                You
              </span>
              <span className="w-24 text-right font-display">
                ${(you.total_cents / 100).toLocaleString()}
              </span>
            </div>
          ) : null}
        </>
      )}

      <WinModal open={open} onClose={() => setOpen(false)} />
    </div>
  );
}

function WinModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  const titleId = useId();
  const firstRef = useRef<HTMLInputElement>(null);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");
  const [amount, setAmount] = useState("");
  const [clientName, setClientName] = useState("");
  const [dealType, setDealType] = useState<"retainer" | "rev_split" | "one_time">(
    "retainer",
  );
  const [proofUrl, setProofUrl] = useState("");

  useEffect(() => {
    if (!open) return;
    firstRef.current?.focus();
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  const onSubmit = async (event: FormEvent) => {
    event.preventDefault();
    const result = await submitWin({
      amount: Number(amount),
      clientName,
      dealType,
      proofUrl,
    });
    if (!result.ok) {
      setError(result.error);
      return;
    }
    setSubmitted(true);
  };

  return (
    <AnimatePresence>
      {open ? (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 px-5"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby={titleId}
            initial={{ scale: 0.92, filter: "blur(8px)" }}
            animate={{ scale: 1, filter: "blur(0px)" }}
            exit={{ scale: 0.92, filter: "blur(8px)" }}
            className="w-full max-w-md rounded-2xl border border-hairline bg-surface p-6"
          >
            <h2 id={titleId} className="font-display text-2xl uppercase">
              Submit a win
            </h2>
            {submitted ? (
              <p className="mt-6 text-sm text-muted">Submitted for review.</p>
            ) : (
              <form onSubmit={onSubmit} className="mt-6 space-y-3">
                <input
                  ref={firstRef}
                  required
                  type="number"
                  min="1"
                  step="1"
                  placeholder="Amount (USD)"
                  value={amount}
                  onChange={(event) => setAmount(event.target.value)}
                  className="w-full rounded-xl border border-hairline bg-surface-2 px-4 py-3 text-sm outline-none focus:border-red"
                />
                <input
                  required
                  placeholder="Client name"
                  value={clientName}
                  onChange={(event) => setClientName(event.target.value)}
                  className="w-full rounded-xl border border-hairline bg-surface-2 px-4 py-3 text-sm outline-none focus:border-red"
                />
                <select
                  value={dealType}
                  onChange={(event) =>
                    setDealType(event.target.value as typeof dealType)
                  }
                  className="w-full rounded-xl border border-hairline bg-surface-2 px-4 py-3 text-sm outline-none focus:border-red"
                >
                  <option value="retainer">Retainer</option>
                  <option value="rev_split">Rev split</option>
                  <option value="one_time">One time</option>
                </select>
                <input
                  placeholder="Proof URL"
                  value={proofUrl}
                  onChange={(event) => setProofUrl(event.target.value)}
                  className="w-full rounded-xl border border-hairline bg-surface-2 px-4 py-3 text-sm outline-none focus:border-red"
                />
                {error ? <p className="text-xs text-red">{error}</p> : null}
                <div className="flex gap-3 pt-2">
                  <Button variant="ghost" type="button" onClick={onClose} className="flex-1">
                    Cancel
                  </Button>
                  <Button variant="primary" type="submit" className="flex-1">
                    Submit
                  </Button>
                </div>
              </form>
            )}
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
