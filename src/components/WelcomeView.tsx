"use client";

import { Button } from "@/components/ui/Button";
import { motion } from "motion/react";
import { useEffect, useState } from "react";

type WelcomeViewProps = {
  hasAccess: boolean;
  discordUrl: string;
  supportEmail: string;
};

function Celebration({ discordUrl }: { discordUrl: string }) {
  return (
    <div className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-5 text-center">
      <motion.span
        aria-hidden
        className="absolute h-64 w-64 rounded-full border border-red/40"
        initial={{ scale: 0.6, opacity: 0.8 }}
        animate={{ scale: 2.2, opacity: 0 }}
        transition={{ duration: 1.6, repeat: Infinity, ease: "linear" }}
      />
      <motion.span
        aria-hidden
        className="absolute h-64 w-64 rounded-full border border-red"
        initial={{ scale: 0.6, opacity: 0.6 }}
        animate={{ scale: 1.6, opacity: 0 }}
        transition={{ duration: 1.6, repeat: Infinity, ease: "linear", delay: 0.4 }}
      />
      <h1 className="relative font-display text-[clamp(3rem,10vw,7rem)] uppercase leading-none red-text-glow">
        {"YOU'RE IN."}
      </h1>
      <div className="relative mt-10 flex flex-col gap-3 sm:flex-row">
        {discordUrl ? (
          <Button variant="outline" size="lg" href={discordUrl}>
            Join the Discord
          </Button>
        ) : null}
        <Button variant="primary" size="lg" magnetic href="/dashboard">
          Enter the course
        </Button>
      </div>
    </div>
  );
}

export function WelcomeView({ hasAccess, discordUrl, supportEmail }: WelcomeViewProps) {
  const [unlocked, setUnlocked] = useState(hasAccess);
  const [elapsed, setElapsed] = useState(0);
  const [checking, setChecking] = useState(false);

  useEffect(() => {
    if (unlocked) return;
    const started = Date.now();
    const tick = window.setInterval(async () => {
      const ms = Date.now() - started;
      setElapsed(ms);
      if (ms > 90_000) {
        window.clearInterval(tick);
        return;
      }
      const response = await fetch("/api/access-status");
      const data = (await response.json()) as { hasAccess: boolean };
      if (data.hasAccess) {
        setUnlocked(true);
        window.clearInterval(tick);
      }
    }, 3000);
    return () => window.clearInterval(tick);
  }, [unlocked]);

  const checkAgain = async () => {
    setChecking(true);
    const response = await fetch("/api/access-status");
    const data = (await response.json()) as { hasAccess: boolean };
    setUnlocked(data.hasAccess);
    setChecking(false);
  };

  if (unlocked) {
    return <Celebration discordUrl={discordUrl} />;
  }

  const timedOut = elapsed >= 90_000;
  const progress = Math.min(100, (elapsed / 90_000) * 100);

  return (
    <div className="flex min-h-screen flex-col items-center justify-center px-5 text-center">
      <p className="font-mono text-xs uppercase tracking-[0.2em] text-muted">
        Confirming your payment
      </p>
      <div className="mt-6 h-1 w-full max-w-md overflow-hidden rounded-full bg-surface-2">
        <div className="h-full bg-red transition-[width] duration-500" style={{ width: `${progress}%` }} />
      </div>
      {timedOut ? (
        <div className="mt-8 max-w-md">
          <p className="text-sm text-muted">
            Still not through? Email {supportEmail} with the address you paid with.
          </p>
          <Button
            variant="primary"
            size="md"
            className="mt-6"
            onClick={checkAgain}
            disabled={checking}
          >
            {checking ? "Checking" : "Check again"}
          </Button>
        </div>
      ) : (
        <p className="mt-6 text-sm text-muted">Confirming your payment…</p>
      )}
    </div>
  );
}
