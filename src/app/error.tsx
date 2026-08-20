"use client";

import { Button } from "@/components/ui/Button";
import { Wordmark } from "@/components/Wordmark";

export default function ErrorPage({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-bg px-5 text-center">
      <Wordmark />
      <h1 className="mt-10 font-display text-[clamp(2.5rem,8vw,4.5rem)] font-bold leading-none tracking-[-0.025em] text-white">
        This page failed to load.
      </h1>
      <p className="mt-4 text-ash">Reload the page or go back home.</p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Button variant="quiet" size="lg" onClick={reset}>
          Try again
        </Button>
        <Button variant="primary" size="lg" href="/">
          Back home
        </Button>
      </div>
    </div>
  );
}
