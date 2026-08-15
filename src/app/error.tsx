"use client";

import { Button } from "@/components/ui/Button";

export default function ErrorPage({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center px-5 text-center">
      <p className="font-mono text-xs uppercase tracking-[0.2em] text-red">Error</p>
      <h1 className="mt-4 font-display text-[clamp(2.5rem,8vw,5rem)] uppercase leading-none">
        Something broke
      </h1>
      <p className="mt-4 text-muted">Reload the page or go back home.</p>
      <div className="mt-8 flex gap-3">
        <Button variant="outline" size="lg" onClick={reset}>
          Try again
        </Button>
        <Button variant="primary" size="lg" href="/">
          Back home
        </Button>
      </div>
    </div>
  );
}
