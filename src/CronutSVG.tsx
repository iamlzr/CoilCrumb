import { useId } from "react";

/* Pre-computed glaze drips around the ring (angles in degrees) */
const DRIPS: { a: number; r: number }[] = [
  { a: 8, r: 8 }, { a: 42, r: 5 }, { a: 76, r: 9 }, { a: 112, r: 6 },
  { a: 148, r: 8 }, { a: 183, r: 5 }, { a: 218, r: 9 }, { a: 252, r: 6 },
  { a: 288, r: 8 }, { a: 326, r: 5 },
];

/* Deterministic sprinkle scatter (golden-angle spiral) */
const SPRINKLES = Array.from({ length: 12 }, (_, i) => {
  const a = ((i * 137.508) % 360) * (Math.PI / 180);
  const rad = 47 + (i % 3) * 10;
  return {
    x: 100 + Math.cos(a) * rad,
    y: 100 + Math.sin(a) * rad,
    rot: (i * 47) % 180,
  };
});

const pt = (a: number, r: number) => ({
  x: 100 + Math.cos((a * Math.PI) / 180) * r,
  y: 100 + Math.sin((a * Math.PI) / 180) * r,
});

interface Props {
  glaze: string;
  filling: string;
  sprinkles: string[];
  size?: number;
  className?: string;
  shadow?: boolean;
  holeFill?: string;
}

/** A hand-drawn, parametric cronut — laminated ring, drippy glaze, peeping filling. */
export default function Cronut({
  glaze,
  filling,
  sprinkles,
  size = 160,
  className,
  shadow = true,
  holeFill = "#FBF3E2",
}: Props) {
  const uid = useId().replace(/[^a-zA-Z0-9]/g, "");
  const dough = `dough${uid}`;

  return (
    <svg
      viewBox="0 0 200 200"
      width={size}
      height={size}
      className={className}
      role="img"
      aria-hidden="true"
    >
      <defs>
        <radialGradient id={dough} cx="42%" cy="36%" r="75%">
          <stop offset="0%" stopColor="#F2C57E" />
          <stop offset="62%" stopColor="#E2A85C" />
          <stop offset="100%" stopColor="#C07F36" />
        </radialGradient>
      </defs>

      {shadow && <ellipse cx="100" cy="180" rx="60" ry="9" fill="#8A5A33" opacity="0.18" />}

      {/* fried dough base */}
      <circle cx="100" cy="100" r="86" fill={`url(#${dough})`} stroke="#A2662B" strokeWidth="3" />

      {/* flaky layer lines */}
      <path d="M 30 82 A 74 74 0 0 1 94 26" fill="none" stroke="#B4763A" strokeWidth="2.5" strokeLinecap="round" opacity="0.55" />
      <path d="M 172 104 A 74 74 0 0 1 122 168" fill="none" stroke="#B4763A" strokeWidth="2.5" strokeLinecap="round" opacity="0.55" />
      <path d="M 62 172 A 76 76 0 0 1 27 120" fill="none" stroke="#B4763A" strokeWidth="2.5" strokeLinecap="round" opacity="0.45" />

      {/* filling peeping out */}
      <circle cx="100" cy="100" r="37" fill={filling} stroke="rgba(90,50,20,0.25)" strokeWidth="2" />

      {/* glaze with drips */}
      <circle cx="100" cy="100" r="72" fill={glaze} />
      {DRIPS.map((d, i) => {
        const p = pt(d.a, 72);
        return <circle key={i} cx={p.x} cy={p.y} r={d.r} fill={glaze} />;
      })}
      {/* glaze inner lip + shading */}
      <circle cx="100" cy="100" r="72" fill="none" stroke="rgba(90,50,20,0.12)" strokeWidth="3" />
      <path d="M 168 84 A 70 70 0 0 1 150 140" fill="none" stroke="rgba(90,50,20,0.10)" strokeWidth="7" strokeLinecap="round" />

      {/* sprinkles */}
      {SPRINKLES.map((s, i) => (
        <rect
          key={i}
          x={s.x - 4}
          y={s.y - 1.6}
          width="8"
          height="3.2"
          rx="1.6"
          fill={sprinkles[i % sprinkles.length]}
          transform={`rotate(${s.rot} ${s.x} ${s.y})`}
          opacity="0.95"
        />
      ))}

      {/* hole */}
      <circle cx="100" cy="100" r="23" fill={holeFill} />
      <circle cx="100" cy="100" r="23" fill="none" stroke="rgba(90,50,20,0.3)" strokeWidth="3" />
      <path d="M 84 94 A 18 18 0 0 1 96 83" fill="none" stroke="rgba(255,255,255,0.55)" strokeWidth="3" strokeLinecap="round" />

      {/* shine */}
      <ellipse cx="66" cy="54" rx="24" ry="10" fill="#FFFFFF" opacity="0.35" transform="rotate(-26 66 54)" />
    </svg>
  );
}
