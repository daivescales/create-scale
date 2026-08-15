import { Button } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center px-5 text-center">
      <p className="font-mono text-xs uppercase tracking-[0.2em] text-red">Error</p>
      <h1 className="mt-4 font-display text-[clamp(5rem,18vw,10rem)] leading-none">404</h1>
      <p className="mt-4 text-muted">This page does not exist.</p>
      <Button variant="primary" size="lg" href="/" className="mt-8">
        Back home
      </Button>
    </div>
  );
}
