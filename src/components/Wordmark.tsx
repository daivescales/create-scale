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
        "font-display font-extrabold tracking-[-0.04em] text-[19px] max-[430px]:text-[17px]",
        className,
      )}
    >
      Create<span className="text-red-ink">&amp;</span>Scale
    </Link>
  );
}
