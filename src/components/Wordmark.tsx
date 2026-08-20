import { cn } from "@/lib/utils";
import Link from "next/link";

export function Wordmark({
  href = "/",
  className,
}: {
  href?: string;
  className?: string;
}) {
  return (
    <Link
      href={href}
      className={cn(
        "font-display text-[18px] font-bold tracking-[-0.03em] text-white",
        className,
      )}
    >
      Create<span className="text-red">&amp;</span>Scale
    </Link>
  );
}
