import Bean from "./Bean";

export default function Logo({
  className,
  spin = false,
}: {
  className?: string;
  spin?: boolean;
}) {
  return (
    <svg
      viewBox="0 0 120 120"
      className={`${className ?? ""} ${spin ? "spin-slow" : ""}`}
      role="img"
      aria-label="Samra Roastery"
    >
      <defs>
        <path id="badge-top" d="M16,60 a44,44 0 0,1 88,0" fill="none" />
        <path id="badge-bottom" d="M22,60 a38,38 0 0,0 76,0" fill="none" />
      </defs>

      <circle cx="60" cy="60" r="58" fill="var(--color-sun)" stroke="var(--color-espresso)" strokeWidth="2.5" />
      <circle cx="60" cy="60" r="30" fill="var(--color-paper)" stroke="var(--color-espresso)" strokeWidth="2" />

      <g
        fill="var(--color-espresso)"
        fontFamily="var(--font-display)"
        fontSize="10"
        letterSpacing="2"
      >
        <text>
          <textPath href="#badge-top" startOffset="50%" textAnchor="middle">
            SAMRA ROASTERY
          </textPath>
        </text>
        <text>
          <textPath href="#badge-bottom" startOffset="50%" textAnchor="middle">
            SPECIALTY · JAZAN
          </textPath>
        </text>
      </g>

      <circle cx="12.5" cy="60" r="2.2" fill="var(--color-espresso)" />
      <circle cx="107.5" cy="60" r="2.2" fill="var(--color-espresso)" />

      <g transform="translate(38 38) scale(0.44)" className="text-terracotta">
        <Bean face />
      </g>
    </svg>
  );
}
