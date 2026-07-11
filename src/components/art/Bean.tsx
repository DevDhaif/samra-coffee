import type { SVGProps } from "react";

export default function Bean({
  face = false,
  className,
  ...props
}: SVGProps<SVGSVGElement> & { face?: boolean }) {
  return (
    <svg
      viewBox="0 0 100 100"
      className={className}
      fill="none"
      aria-hidden
      {...props}
    >

      <path
        d="M50 8c19 0 34 18 34 42S69 92 50 92 16 74 16 50 31 8 50 8Z"
        fill="currentColor"
        stroke="var(--color-espresso)"
        strokeWidth={2.5}
      />

      <path
        d="M50 12c-9 12-9 26 0 38s9 26 0 38"
        stroke="var(--color-espresso)"
        strokeOpacity={0.55}
        strokeWidth={2.5}
        strokeLinecap="round"
      />
      {face && (
        <g stroke="var(--color-cream)" strokeLinecap="round">
          <circle cx="38" cy="46" r="2.6" fill="var(--color-cream)" stroke="none" />
          <circle cx="62" cy="46" r="2.6" fill="var(--color-cream)" stroke="none" />
          <path d="M40 60c4 5 16 5 20 0" strokeWidth={2.8} fill="none" />
        </g>
      )}
    </svg>
  );
}
