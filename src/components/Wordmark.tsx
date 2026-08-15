import { Mark } from "@/components/Mark";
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
        "inline-flex items-center gap-2 whitespace-nowrap text-ink max-[430px]:gap-[7px]",
        className,
      )}
    >
      <Mark className="h-[22px] max-[430px]:h-[19px]" />
      <span className="font-display text-[19px] font-extrabold tracking-[-0.042em] max-[430px]:text-[17px]">
        Create<span className="text-red-ink">&amp;</span>Scale
      </span>
    </Link>
  );
}
