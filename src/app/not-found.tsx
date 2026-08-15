import { Button } from "@/components/ui/Button";
import { Wordmark } from "@/components/Wordmark";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center px-5 text-center">
      <Wordmark />
      <h1 className="mt-10 font-display text-[clamp(4rem,14vw,8rem)] leading-none font-extrabold tracking-[-0.04em] text-ink">
        404
      </h1>
      <p className="mt-4 text-ink">This page does not exist.</p>
      <Button variant="primary" size="lg" href="/" className="mt-8">
        Back home
      </Button>
    </div>
  );
}
