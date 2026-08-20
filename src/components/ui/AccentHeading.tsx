import { cn } from "@/lib/utils";

type AccentHeadingProps = {
  text: string;
  accentWord?: string;
  as?: "h1" | "h2" | "h3";
  className?: string;
};

function strip(word: string) {
  return word.replace(/[^\p{L}\p{N}]+/gu, "").toLowerCase();
}

/** Plain heading with an optional accent word in red. No animation. */
export function AccentHeading({
  text,
  accentWord,
  as: Tag = "h2",
  className,
}: AccentHeadingProps) {
  const words = text.split(" ");
  const accent = accentWord ? strip(accentWord) : "";

  return (
    <Tag className={cn("text-balance", className)}>
      {words.map((word, index) => {
        const isAccent = Boolean(accent) && strip(word) === accent;
        return (
          <span key={`${word}-${index}`}>
            <span className={isAccent ? "text-red" : undefined}>{word}</span>
            {index < words.length - 1 ? " " : null}
          </span>
        );
      })}
    </Tag>
  );
}
