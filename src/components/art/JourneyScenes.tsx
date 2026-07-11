import type { SVGProps } from "react";

const stroke = {
  fill: "none",
  stroke: "var(--color-espresso)",
  strokeWidth: 2.5,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
};

function Frame({ children, ...p }: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 200 200" aria-hidden {...p}>
      {children}
    </svg>
  );
}

const BEAN_BODY =
  "M50 8c19 0 34 18 34 42S69 92 50 92 16 74 16 50 31 8 50 8Z";
const BEAN_CREASE = "M50 12c-9 12-9 26 0 38s9 26 0 38";

function SceneBean({
  cx,
  cy,
  s,
  rot = 0,
  color = "var(--color-terracotta)",
}: {
  cx: number;
  cy: number;
  s: number;
  rot?: number;
  color?: string;
}) {
  const sw = 2.5 / s;
  const t = `translate(${cx} ${cy}) rotate(${rot}) scale(${s}) translate(-50 -50)`;
  return (
    <g transform={t}>
      <path className="j-fill" d={BEAN_BODY} fill={color} />
      <path
        className="j-draw"
        d={BEAN_BODY}
        fill="none"
        stroke="var(--color-espresso)"
        strokeWidth={sw}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        className="j-draw"
        d={BEAN_CREASE}
        fill="none"
        stroke="var(--color-espresso)"
        strokeOpacity={0.5}
        strokeWidth={sw}
        strokeLinecap="round"
      />
    </g>
  );
}

function SceneBranch({ bx }: { bx: number }) {
  return (
    <>
      <circle className="j-fill" cx={bx - 5} cy={126} r="4" fill="var(--color-terracotta)" />
      <circle className="j-fill" cx={bx + 4} cy={139} r="4" fill="var(--color-terracotta)" />
      <path className="j-draw" d={`M${bx} 162c2-20 0-40 -2-58`} {...stroke} />
      <path className="j-draw" d={`M${bx - 2} 118c7-4 15-2 18 4-7 3-15 1-18-4Z`} {...stroke} />
      <path className="j-draw" d={`M${bx - 1} 133c-6-4-12-2-15 4 6 3 13 1 15-4Z`} {...stroke} />
      <circle className="j-draw" cx={bx - 5} cy={126} r="4" {...stroke} />
      <circle className="j-draw" cx={bx + 4} cy={139} r="4" {...stroke} />
    </>
  );
}

export function FarmScene(props: SVGProps<SVGSVGElement>) {
  return (
    <Frame {...props}>

      <circle className="j-fill" cx="108" cy="42" r="16" fill="var(--color-sun)" />
      <path className="j-fill" d="M62 162 110 116l50 46Z" fill="var(--color-leaf)" opacity="0.5" />

      <g className="j-draw-group">
        <circle className="j-draw" cx="108" cy="42" r="16" {...stroke} />
        <path className="j-draw" d="M89 26l-7-7M127 26l7-7M108 18V6M89 58l-7 7M127 58l7 7" {...stroke} />
        <path className="j-draw" d="M62 162 110 116l50 46" {...stroke} strokeOpacity={0.55} />
        <path className="j-draw" d="M96 140h34" {...stroke} strokeWidth={1.8} strokeOpacity={0.6} />
        <path className="j-draw" d="M0 162h200" {...stroke} />
      </g>

      <SceneBranch bx={54} />
      <SceneBranch bx={150} />
    </Frame>
  );
}

export function DryingScene(props: SVGProps<SVGSVGElement>) {
  const beans = Array.from({ length: 8 }, (_, i) => ({
    x: 38 + i * 18,
    rot: (i % 3) * 16 - 16,
  }));
  return (
    <Frame {...props}>
      <circle className="j-fill" cx="160" cy="44" r="16" fill="var(--color-sun)" />
      <path className="j-fill" d="M20 96h160l-12 26H32L20 96Z" fill="var(--color-sky)" opacity="0.6" />
      <g className="j-draw-group">
        <circle className="j-draw" cx="160" cy="44" r="16" {...stroke} />

        <path
          className="j-draw"
          d="M160 24V14M179 38 189 35M172 60 178 68M148 60 142 68M141 38 131 35"
          {...stroke}
        />
        <path className="j-draw" d="M20 96h160l-12 26H32L20 96Z" {...stroke} />
        <path className="j-draw" d="M34 122v40M166 122v40M40 150h126" {...stroke} strokeWidth={2} />
      </g>

      {beans.map((b) => (
        <SceneBean key={b.x} cx={b.x} cy={108} s={0.18} rot={b.rot} />
      ))}
    </Frame>
  );
}

export function RoastScene(props: SVGProps<SVGSVGElement>) {
  return (
    <Frame {...props}>
      <rect className="j-fill" x="46" y="70" width="108" height="66" rx="18" fill="var(--color-espresso)" opacity="0.12" />
      <circle className="j-fill" cx="100" cy="103" r="24" fill="var(--color-terracotta)" opacity="0.3" />
      <path className="j-fill" d="M100 150c3 8 11 10 11 22a11 11 0 0 1-22 0c0-6 4-9 5-14 2 3 4 4 6 4Z" fill="var(--color-sun)" />
      <g className="j-draw-group">
        <rect className="j-draw" x="46" y="70" width="108" height="66" rx="18" {...stroke} />
        <path className="j-draw" d="M154 96h16M30 96h16" {...stroke} />
        <path className="j-draw" d="M70 136v18M130 136v18" {...stroke} />
        <path className="j-draw" d="M100 150c3 8 11 10 11 22a11 11 0 0 1-22 0c0-6 4-9 5-14 2 3 4 4 6 4Z" {...stroke} />
        <path className="j-draw" d="M60 60c0-8 6-10 4-18M140 60c0-8 6-10 4-18M100 54c0-8 6-10 4-18" {...stroke} strokeOpacity={0.55} />
      </g>

      <SceneBean cx={100} cy={103} s={0.42} rot={-16} />
    </Frame>
  );
}

export function PourScene(props: SVGProps<SVGSVGElement>) {
  return (
    <Frame {...props}>
      <path className="j-fill" d="M60 60c-6 14-6 40 2 58 2 5 6 8 12 8h18c6 0 10-3 12-8 8-18 8-44 2-58Z" fill="var(--color-terracotta)" />
<path
  className="j-fill"
  d="M117 150h44v20a22 22 0 0 1-44 0v-20Z"
  fill="var(--color-sky)"
  opacity="0.7"
  strokeDasharray="7.85"
/>      <g className="j-draw-group">
        <path className="j-draw" d="M60 60c-6 14-6 40 2 58 2 5 6 8 12 8h18c6 0 10-3 12-8 8-18 8-44 2-58Z" {...stroke} />
        <path className="j-draw" d="M56 60h56l-6-12H62l-6 12Z" {...stroke} />
        <path className="j-draw" d="M84 48v-10M78 38h12l-6-10-6 10Z" {...stroke} />
        <path className="j-draw" d="M110 66c14-6 22 2 24 10" {...stroke} />
        <path className="j-draw" d="M137 84c4 18 6 40 8 60" {...stroke} strokeDasharray="2 8" strokeOpacity={0.7} />
        <path className="j-draw" d="M118 150h44v20a22 22 0 0 1-44 0v-20Z" {...stroke} />
        <path className="j-draw" d="M164 154h10a9 9 0 0 1 0 18h-10" {...stroke} />

      </g>
    </Frame>
  );
}

export const scenes = [
  { key: "farm", num: "٠١", title: "المزرعة", caption: "من مدرجات جازان، نقطف الكرزة حمراء ناضجة بأيدينا.", Scene: FarmScene, bg: "var(--color-paper)" },
  { key: "drying", num: "٠٢", title: "التجفيف", caption: "نجفّفها على مصاطب مرفوعة تحت شمس جازان، نقلّبها كل يوم.", Scene: DryingScene, bg: "var(--color-sky)" },
  { key: "roast", num: "٠٣", title: "التحميص", caption: "دفعات صغيرة، ننصت للطقطقة ونوقف عند ذروة النكهة.", Scene: RoastScene, bg: "var(--color-paper-warm)" },
  { key: "pour", num: "٠٤", title: "الفنجان", caption: "من الدلّة لفنجانك، طازجة بمزاجها الكامل.", Scene: PourScene, bg: "var(--color-leaf)" },
] as const;
