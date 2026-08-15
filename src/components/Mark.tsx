import { MARK_RED, MARK_SECONDARY, MARK_VIEWBOX } from "@/lib/mark";
import { cn } from "@/lib/utils";

export function Mark({
  className,
  title,
}: {
  className?: string;
  title?: string;
}) {
  return (
    <svg
      viewBox={MARK_VIEWBOX}
      className={cn("h-[22px] w-auto shrink-0", className)}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden={title ? undefined : true}
      role={title ? "img" : undefined}
    >
      {title ? <title>{title}</title> : null}
      <polygon className="fill-red" points={MARK_RED} />
      <polygon className="fill-current" points={MARK_SECONDARY} />
    </svg>
  );
}
