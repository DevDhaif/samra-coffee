import type { SVGProps } from "react";

export function Sun({ className, ...props }: SVGProps<SVGSVGElement>) {
  const rays = Array.from({ length: 12 }, (_, i) => {
    const a = (Math.PI / 6) * i;
    const x1 = 50 + Math.cos(a) * 30;
    const y1 = 50 + Math.sin(a) * 30;
    const x2 = 50 + Math.cos(a) * 44;
    const y2 = 50 + Math.sin(a) * 44;
    return (
      <line
        key={i}
        x1={x1}
        y1={y1}
        x2={x2}
        y2={y2}
        stroke="var(--color-espresso)"
        strokeWidth={3}
        strokeLinecap="round"
      />
    );
  });
  return (
    <svg viewBox="0 0 100 100" className={className} aria-hidden {...props}>
      {rays}
      <circle
        cx="50"
        cy="50"
        r="24"
        fill="var(--color-sun)"
        stroke="var(--color-espresso)"
        strokeWidth={3}
      />
    </svg>
  );
}

export function FreshBurst({ className, ...props }: SVGProps<SVGSVGElement>) {
  const points = Array.from({ length: 28 }, (_, i) => {
    const a = (Math.PI / 14) * i - Math.PI / 2;
    const r = i % 2 === 0 ? 49 : 40;
    return `${(50 + r * Math.cos(a)).toFixed(1)},${(50 + r * Math.sin(a)).toFixed(1)}`;
  }).join(" ");
  return (
    <svg viewBox="0 0 100 100" className={className} aria-hidden {...props}>
      <polygon
        points={points}
        fill="var(--color-terracotta)"
        stroke="var(--color-espresso)"
        strokeWidth={2.5}
        strokeLinejoin="round"
      />
      <text
        x="50"
        y="50"
        textAnchor="middle"
        dominantBaseline="central"
        fontFamily="var(--font-display)"
        fontSize="26"
        fill="var(--color-cream)"
      >
        طازج!
      </text>
    </svg>
  );
}
