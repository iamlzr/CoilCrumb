import { ReactNode, useEffect, useRef, useState } from "react";
import { Allergen, ALLERGEN_META } from "./data";

/* ================= scroll reveal ================= */
export function Reveal({
  children,
  className = "",
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [seen, setSeen] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setSeen(true);
          io.disconnect();
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -36px 0px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className={`reveal ${seen ? "is-in" : ""} ${className}`}
    >
      {children}
    </div>
  );
}

/* ================= section heading ================= */
export function SectionHead({
  overline,
  title,
  lede,
  align = "left",
}: {
  overline: string;
  title: string[];
  lede?: string;
  align?: "left" | "center";
}) {
  return (
    <Reveal className={align === "center" ? "text-center" : ""}>
      <p className={`inline-flex items-center gap-2 text-[0.72rem] font-extrabold uppercase tracking-[0.22em] text-caramel-deep`}>
        <Sparkle className="h-4 w-4" />
        {overline}
      </p>
      <h2 className="font-display mt-3 text-3xl font-semibold leading-[1.08] text-cocoa sm:text-4xl lg:text-[2.75rem]">
        {title.map((line, i) => (
          <span key={i} className="line-mask" style={{ transitionDelay: `${i * 120}ms` }}>
            <span style={{ transitionDelay: `${i * 120}ms` }}>{line}</span>
          </span>
        ))}
      </h2>
      {lede && (
        <p className={`mt-4 max-w-xl text-[1.02rem] font-semibold leading-relaxed text-cocoa-soft ${align === "center" ? "mx-auto" : ""}`}>
          {lede}
        </p>
      )}
    </Reveal>
  );
}

/* ================= bake timer badge ================= */
export function BakeTimer({ compact = false }: { compact?: boolean }) {
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    const t = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(t);
  }, []);

  const next = new Date(now);
  next.setSeconds(0, 0);
  next.setMinutes(now.getMinutes() < 30 ? 30 : 60);
  const diff = Math.max(0, next.getTime() - now.getTime());
  const mm = Math.floor(diff / 60000);
  const ss = Math.floor((diff % 60000) / 1000);
  const hot = diff <= 90_000;
  const monday = now.getDay() === 1;

  if (monday) {
    return (
      <span className="chip bg-vanilla text-pastry">
        <Oven className="h-4 w-4" />
        <span className="font-display font-medium">Ovens resting · back Tue 7:30</span>
      </span>
    );
  }

  return (
    <span className={`chip ${hot ? "bg-caramel text-creamlite" : "bg-vanilla text-pastry"}`} title="We fry in small trays of 24, every half hour while open.">
      <span className={`dot-pulse inline-block h-2 w-2 rounded-full ${hot ? "bg-creamlite" : "bg-caramel"}`} />
      <Oven className="h-4 w-4" />
      <span className="font-display font-medium tabular-nums">
        {hot ? "A tray is in the fryer right now" : compact ? `Next tray ${mm}:${String(ss).padStart(2, "0")}` : `Next fresh tray in ${mm}:${String(ss).padStart(2, "0")}`}
      </span>
    </span>
  );
}

/* ================= flavour ticker ================= */
export function Ticker({ items }: { items: string[] }) {
  const row = (key: string, hidden: boolean) => (
    <div key={key} className="flex shrink-0 items-center" aria-hidden={hidden}>
      {items.map((it, i) => (
        <span key={i} className="flex items-center">
          <span className="font-display px-5 text-sm font-medium tracking-wide text-creamlite sm:text-base">{it}</span>
          <Sparkle className="h-3.5 w-3.5 text-butter" />
        </span>
      ))}
    </div>
  );
  return (
    <div className="ticker overflow-hidden border-y-2 border-cocoa/20 bg-cocoa py-3">
      <div className="ticker-track">
        {row("a", false)}
        {row("b", true)}
      </div>
    </div>
  );
}

/* ================= allergen tags ================= */
export function AllergenTags({ tags, detailed = false }: { tags: Allergen[]; detailed?: boolean }) {
  return (
    <span className="flex flex-wrap items-center gap-1.5">
      {tags.map((t) => (
        <span
          key={t}
          title={ALLERGEN_META[t].label}
          className="inline-flex items-center gap-1 rounded-full border border-sand bg-vanilla/60 px-2 py-0.5 text-[0.66rem] font-extrabold uppercase tracking-wide text-pastry"
        >
          <AllergenIcon a={t} className="h-3 w-3" />
          {detailed ? ALLERGEN_META[t].short : ALLERGEN_META[t].short}
        </span>
      ))}
    </span>
  );
}

export function AllergenIcon({ a, className }: { a: Allergen; className?: string }) {
  const s = { className, viewBox: "0 0 16 16", fill: "none", stroke: "currentColor", strokeWidth: 1.7, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
  switch (a) {
    case "gluten":
      return (
        <svg {...s} aria-hidden="true">
          <path d="M8 14V5" />
          <path d="M8 5C8 3 6.5 2 5 2c0 2 1.5 3 3 3Z" />
          <path d="M8 5c0-2 1.5-3 3-3 0 2-1.5 3-3 3Z" />
          <path d="M8 9C8 7 6.5 6 5 6c0 2 1.5 3 3 3Z" />
          <path d="M8 9c0-2 1.5-3 3-3 0 2-1.5 3-3 3Z" />
        </svg>
      );
    case "dairy":
      return (
        <svg {...s} aria-hidden="true">
          <path d="M8 2.5S4 7 4 9.8a4 4 0 0 0 8 0C12 7 8 2.5 8 2.5Z" />
        </svg>
      );
    case "egg":
      return (
        <svg {...s} aria-hidden="true">
          <path d="M8 2.5c2.6 0 4.5 3.4 4.5 6.4A4.5 4.5 0 0 1 8 13.5a4.5 4.5 0 0 1-4.5-4.6C3.5 5.9 5.4 2.5 8 2.5Z" />
        </svg>
      );
    case "nuts":
      return (
        <svg {...s} aria-hidden="true">
          <path d="M4.5 6.5C4.5 4.5 6 3 8 3s3.5 1.5 3.5 3.5" />
          <path d="M4 6.5h8" />
          <path d="M5 6.5c0 3.5 1.3 6 3 7 1.7-1 3-3.5 3-7" />
        </svg>
      );
    case "soy":
      return (
        <svg {...s} aria-hidden="true">
          <path d="M4 12C4 7 7 4 12 4c0 5-3 8-8 8Z" />
          <circle cx="8.6" cy="7.6" r="0.4" fill="currentColor" />
          <circle cx="6.6" cy="9.6" r="0.4" fill="currentColor" />
        </svg>
      );
  }
}

/* ================= custom inline icons ================= */
type IconProps = { className?: string };
const base = (className?: string) => ({
  className,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  "aria-hidden": true as const,
});

export const Sparkle = ({ className }: IconProps) => (
  <svg {...base(className)} fill="currentColor" stroke="none">
    <path d="M12 2.5c.6 4.6 2.4 6.9 7.5 7.5-5.1.6-6.9 2.9-7.5 7.5-.6-4.6-2.4-6.9-7.5-7.5 5.1-.6 6.9-2.9 7.5-7.5Z" />
  </svg>
);

export const IconStore = ({ className }: IconProps) => (
  <svg {...base(className)}>
    <path d="M4 10v9a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-9" />
    <path d="M3.5 6 5 3.5h14L20.5 6c.8 1.4-.2 3.5-2.1 3.5-1.2 0-2.1-.8-2.1-1.8 0 1-.9 1.8-2.1 1.8S12.1 8.7 12.1 7.7c0 1-1 1.8-2.2 1.8S7.8 8.7 7.8 7.7c0 1-1 1.8-2.2 1.8C3.7 9.5 2.7 7.4 3.5 6Z" />
    <path d="M9.5 20v-5a1.5 1.5 0 0 1 1.5-1.5h2A1.5 1.5 0 0 1 14.5 15v5" />
  </svg>
);

export const IconBike = ({ className }: IconProps) => (
  <svg {...base(className)}>
    <circle cx="6" cy="16.5" r="3.2" />
    <circle cx="18" cy="16.5" r="3.2" />
    <path d="M6 16.5 9 9.5h5.5" />
    <path d="M9 9.5 12.5 16.5h3" />
    <path d="M14.5 9.5 18 16.5" />
    <path d="M13 6.5h2.6l.9 3" />
  </svg>
);

export const IconBox = ({ className }: IconProps) => (
  <svg {...base(className)}>
    <path d="M3.5 8 12 4l8.5 4v8L12 20l-8.5-4V8Z" />
    <path d="M3.5 8 12 12l8.5-4" />
    <path d="M12 12v8" />
    <path d="M7.7 6 16.2 10" />
  </svg>
);

export const IconClock = ({ className }: IconProps) => (
  <svg {...base(className)}>
    <circle cx="12" cy="12" r="8.5" />
    <path d="M12 7.5V12l3 2" />
  </svg>
);

export const IconPin = ({ className }: IconProps) => (
  <svg {...base(className)}>
    <path d="M12 21s-6.5-5.4-6.5-10.5a6.5 6.5 0 0 1 13 0C18.5 15.6 12 21 12 21Z" />
    <circle cx="12" cy="10.5" r="2.3" />
  </svg>
);

export const Oven = ({ className }: IconProps) => (
  <svg {...base(className)}>
    <rect x="4" y="4" width="16" height="16" rx="2.5" />
    <path d="M4 9h16" />
    <circle cx="7" cy="6.5" r="0.4" fill="currentColor" />
    <circle cx="9.5" cy="6.5" r="0.4" fill="currentColor" />
    <rect x="7" y="12" width="10" height="5" rx="1.2" />
  </svg>
);

export const IconArrow = ({ className }: IconProps) => (
  <svg {...base(className)}>
    <path d="M4 12h15" />
    <path d="m13 6 6 6-6 6" />
  </svg>
);

export const IconPlus = ({ className }: IconProps) => (
  <svg {...base(className)}>
    <path d="M12 5.5v13M5.5 12h13" />
  </svg>
);

export const IconMinus = ({ className }: IconProps) => (
  <svg {...base(className)}>
    <path d="M5.5 12h13" />
  </svg>
);

export const IconX = ({ className }: IconProps) => (
  <svg {...base(className)}>
    <path d="m6 6 12 12M18 6 6 18" />
  </svg>
);

export const IconCheck = ({ className }: IconProps) => (
  <svg {...base(className)}>
    <path d="m5 12.5 4.5 4.5L19 7.5" />
  </svg>
);

export const IconCard = ({ className }: IconProps) => (
  <svg {...base(className)}>
    <rect x="3" y="5.5" width="18" height="13" rx="2.5" />
    <path d="M3 10h18" />
    <path d="M7 14.5h4" />
  </svg>
);

export const IconPhone = ({ className }: IconProps) => (
  <svg {...base(className)}>
    <path d="M5.5 4h3l1.5 4-2 1.5a12 12 0 0 0 6.5 6.5L16 14l4 1.5v3a2 2 0 0 1-2.2 2A16.5 16.5 0 0 1 3.5 6.2 2 2 0 0 1 5.5 4Z" />
  </svg>
);

export const IconMail = ({ className }: IconProps) => (
  <svg {...base(className)}>
    <rect x="3.5" y="5.5" width="17" height="13" rx="2.5" />
    <path d="m4.5 7.5 7.5 6 7.5-6" />
  </svg>
);

export const IconTrash = ({ className }: IconProps) => (
  <svg {...base(className)}>
    <path d="M5 7h14" />
    <path d="M9.5 7V5a1.5 1.5 0 0 1 1.5-1.5h2A1.5 1.5 0 0 1 14.5 5v2" />
    <path d="M6.5 7 7.4 19a1.6 1.6 0 0 0 1.6 1.5h6a1.6 1.6 0 0 0 1.6-1.5L17.5 7" />
    <path d="M10 11v5.5M14 11v5.5" />
  </svg>
);

export const IconBag = ({ className }: IconProps) => (
  <svg {...base(className)}>
    <path d="M6 8h12l-1 12a1.8 1.8 0 0 1-1.8 1.5H8.8A1.8 1.8 0 0 1 7 20L6 8Z" />
    <path d="M9 10V6.5a3 3 0 0 1 6 0V10" />
  </svg>
);

export const IconShield = ({ className }: IconProps) => (
  <svg {...base(className)}>
    <path d="M12 3 5 5.8v5.4c0 4.4 2.9 7.6 7 9.3 4.1-1.7 7-4.9 7-9.3V5.8L12 3Z" />
    <path d="m9 11.5 2.2 2.2L15.5 9" />
  </svg>
);

export const IconHome = ({ className }: IconProps) => (
  <svg {...base(className)}>
    <path d="m4 11 8-7 8 7" />
    <path d="M6 9.5V20h12V9.5" />
    <path d="M10 20v-5.5h4V20" />
  </svg>
);

export const IconBook = ({ className }: IconProps) => (
  <svg {...base(className)}>
    <path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v15.5H6.5A2.5 2.5 0 0 0 4 21V5.5Z" />
    <path d="M4 18.5A2.5 2.5 0 0 1 6.5 16H20" />
    <path d="M9 7.5h6M9 11h4" />
  </svg>
);
