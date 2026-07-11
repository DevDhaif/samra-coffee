import Bean from "./Bean";

export default function CoffeeBag({
  color = "var(--color-terracotta)",
  className,
}: {
  color?: string;
  className?: string;
}) {
  return (
    <svg viewBox="0 0 120 170" className={className} aria-hidden>

      <rect
        x="26"
        y="42"
        width="68"
        height="112"
        rx="10"
        fill={color}
        stroke="var(--color-espresso)"
        strokeWidth={2.5}
      />

      <rect x="34" y="52" width="10" height="92" rx="5" fill="var(--color-cream)" opacity={0.18} />

      <path
        d="M26 42 34 26h52l8 16Z"
        fill={color}
        stroke="var(--color-espresso)"
        strokeWidth={2.5}
        strokeLinejoin="round"
      />
      <path d="M32 34h56" stroke="var(--color-espresso)" strokeWidth={2.5} strokeLinecap="round" />

      <rect x="26" y="60" width="68" height="9" fill="var(--color-espresso)" opacity={0.18} />

      <rect
        x="40"
        y="84"
        width="40"
        height="44"
        rx="8"
        fill="var(--color-paper)"
        stroke="var(--color-espresso)"
        strokeWidth={2.5}
      />
      <g transform="translate(48 92) scale(0.24)" className="text-espresso">
        <Bean face />
      </g>
      <path d="M46 120h28" stroke="var(--color-espresso)" strokeWidth={2} strokeLinecap="round" />
    </svg>
  );
}
