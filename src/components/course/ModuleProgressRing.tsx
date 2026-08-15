"use client";

export function ModuleProgressRing({ value }: { value: number }) {
  const radius = 18;
  const circ = 2 * Math.PI * radius;

  return (
    <svg width="44" height="44" viewBox="0 0 44 44" className="-rotate-90">
      <circle
        cx="22"
        cy="22"
        r={radius}
        fill="none"
        stroke="rgba(255,255,255,0.08)"
        strokeWidth="3"
      />
      <circle
        cx="22"
        cy="22"
        r={radius}
        fill="none"
        stroke="#E8272A"
        strokeWidth="3"
        strokeDasharray={circ}
        strokeDashoffset={circ * (1 - value)}
        className="transition-[stroke-dashoffset] duration-700"
        strokeLinecap="round"
      />
    </svg>
  );
}
