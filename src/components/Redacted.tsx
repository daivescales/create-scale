type RedactedProps = {
  text: string;
};

export function Redacted({ text }: RedactedProps) {
  const parts = text.split("[[redacted]]");

  return (
    <>
      {parts.map((part, index) => (
        <span key={`${part}-${index}`}>
          {part}
          {index < parts.length - 1 ? (
            <span
              className="inline-block select-none rounded bg-ink px-[7px] text-transparent"
              role="img"
              aria-label="redacted"
            >
              {"\u00a0".repeat(7)}
            </span>
          ) : null}
        </span>
      ))}
    </>
  );
}
