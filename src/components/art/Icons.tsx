import type { SVGProps } from "react";

type IconProps = SVGProps<SVGSVGElement>;

const base = {
  viewBox: "0 0 48 48",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2.5,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  "aria-hidden": true,
};

export function Dallah(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M17 20c-2 5-2 13 1 19 .5 1 1.5 2 3 2h6c1.5 0 2.5-1 3-2 3-6 3-14 1-19" />
      <path d="M16 20h16l-2-4H18l-2 4Z" />
      <path d="M24 16v-4" />
      <path d="M22 12h4l-2-4-2 4Z" />
      <path d="M32 22c4-2 7 0 8 3" />
      <path d="M17 25c-4 1-6 4-6 7" />
      <path d="M20 41h8" />
    </svg>
  );
}

export function V60(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M14 12h20l-8 12h-4l-8-12Z" />
      <path d="M18 16h12M20 20h8" />
      <path d="M24 24v4" />
      <path d="M17 30c-1 2-1 6 1 8 1.5 1.5 4 2 6 2s4.5-.5 6-2c2-2 2-6 1-8" />
      <path d="M16 30h16" />
    </svg>
  );
}

export function Mountain(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <circle cx="35" cy="14" r="4" />
      <path d="M4 40 16 20l8 11 6-8 10 17Z" />
      <path d="M11 31h9M27 30h8M9 35h28" strokeWidth={1.8} strokeOpacity={0.7} />
    </svg>
  );
}

export function Flame(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M24 6c2 6 8 8 8 16a8 8 0 0 1-16 0c0-4 2-6 3-9 1 2 2 3 4 3-1-4-1-7 1-10Z" />
    </svg>
  );
}

export function Cup(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M12 16h20v9a10 10 0 0 1-20 0v-9Z" />
      <path d="M32 18h4a4 4 0 0 1 0 8h-4" />
      <path d="M10 40h28" />
    </svg>
  );
}

export function Sack(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M16 16c-3 2-5 8-5 14 0 6 4 10 13 10s13-4 13-10c0-6-2-12-5-14" />
      <path d="M16 16l3-4h10l3 4c-2 2-6 3-8 3s-6-1-8-3Z" />
      <path d="M20 28l8 6M28 28l-8 6" strokeWidth={1.8} strokeOpacity={0.7} />
    </svg>
  );
}

export function Truck(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M4 14h20v16H4z" />
      <path d="M24 20h8l6 6v4H24z" />
      <circle cx="13" cy="34" r="3.5" />
      <circle cx="31" cy="34" r="3.5" />
      <path d="M4 30h5M17 30h11" strokeWidth={1.8} strokeOpacity={0.6} />
    </svg>
  );
}

export function DryingBed(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M6 22h36l-3 8H9l-3-8Z" />
      <path d="M10 30v8M38 30v8" />
      <circle cx="16" cy="26" r="2.2" fill="currentColor" />
      <circle cx="24" cy="26" r="2.2" fill="currentColor" />
      <circle cx="32" cy="26" r="2.2" fill="currentColor" />
    </svg>
  );
}
