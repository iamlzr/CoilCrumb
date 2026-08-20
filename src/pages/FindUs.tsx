import { useState } from "react";
import { BAKERY, HOURS, ZONES, fmt } from "../data";
import { PostcodeChecker } from "../bits";
import { IconBike, IconClock, IconMail, IconPhone, IconPin, IconStore, Reveal, SectionHead, Sparkle } from "../ui";

/* ring radius + label anchor per outward code */
const RINGS: Record<string, { r: number; lx: number; ly: number }> = {
  NW1: { r: 58, lx: 270, ly: 170 },
  NW5: { r: 92, lx: 332, ly: 186 },
  NW8: { r: 124, lx: 204, ly: 146 },
  NW3: { r: 152, lx: 332, ly: 120 },
  NW6: { r: 178, lx: 198, ly: 94 },
  N1: { r: 202, lx: 350, ly: 72 },
  N19: { r: 224, lx: 182, ly: 52 },
  W1: { r: 246, lx: 300, ly: 40 },
};

function ZoneMap() {
  const [active, setActive] = useState<string | null>("NW1");

  return (
    <div className="card overflow-hidden">
      <svg viewBox="0 0 560 540" className="w-full" role="img" aria-label="Map of delivery zones around the bakery">
        <rect width="560" height="540" fill="#FFFAEF" />
        {/* streets */}
        <g stroke="#E9D5AE" strokeWidth="12" strokeLinecap="round" fill="none">
          <path d="M 20 150 Q 200 120 540 170" />
          <path d="M 60 540 Q 120 320 40 40" />
          <path d="M 540 470 Q 320 420 240 540" />
          <path d="M 140 40 Q 260 300 520 330" />
          <path d="M 380 540 L 330 250" />
        </g>
        {/* regent's canal */}
        <path d="M 10 380 Q 180 340 320 390 T 560 370" fill="none" stroke="#B7C9BC" strokeWidth="9" strokeLinecap="round" opacity="0.9" />
        <text x="430" y="402" fontSize="13" fontWeight="700" fill="#7A9484" fontFamily="Nunito, sans-serif" fontStyle="italic">Regent's Canal</text>
        {/* primrose hill */}
        <ellipse cx="150" cy="230" rx="70" ry="52" fill="#8FA473" opacity="0.35" />
        <text x="150" y="235" textAnchor="middle" fontSize="13" fontWeight="700" fill="#5F7450" fontFamily="Nunito, sans-serif">Primrose Hill</text>

        {/* delivery rings */}
        {ZONES.map((z) => {
          const g = RINGS[z.outward];
          const on = active === z.outward;
          return (
            <g key={z.outward} onMouseEnter={() => setActive(z.outward)} onClick={() => setActive(z.outward)} className="cursor-pointer">
              <circle
                cx="270"
                cy="250"
                r={g.r}
                fill={on ? "rgba(198,134,74,0.16)" : "rgba(198,134,74,0.05)"}
                stroke={on ? "#A2662B" : "#C6864A"}
                strokeWidth={on ? 3 : 1.5}
                strokeDasharray={on ? "none" : "5 7"}
                style={{ transition: "all .3s ease" }}
              />
              <text x={g.lx} y={g.ly} textAnchor="middle" fontSize="14" fontWeight="800" fill={on ? "#A2662B" : "#C6864A"} fontFamily="Fredoka, sans-serif" style={{ transition: "fill .3s" }}>
                {z.outward}
              </text>
            </g>
          );
        })}

        {/* bakery marker */}
        <g>
          <circle cx="270" cy="250" r="26" fill="#C6864A" opacity="0.25" className="dot-pulse" />
          <circle cx="270" cy="250" r="15" fill="#D98E45" stroke="#A2662B" strokeWidth="2.5" />
          <circle cx="270" cy="250" r="8" fill="#F5CDC8" />
          <circle cx="270" cy="250" r="3.5" fill="#FBF3E2" />
          <text x="270" y="286" textAnchor="middle" fontSize="13" fontWeight="800" fill="#3B2517" fontFamily="Fredoka, sans-serif">Butter Lane</text>
        </g>
      </svg>

      {/* legend */}
      <ul className="grid grid-cols-1 gap-1.5 border-t-2 border-sand/70 p-4 sm:grid-cols-2">
        {ZONES.map((z) => {
          const on = active === z.outward;
          return (
            <li key={z.outward}>
              <button
                onMouseEnter={() => setActive(z.outward)}
                onFocus={() => setActive(z.outward)}
                onClick={() => setActive(z.outward)}
                className={`flex w-full items-center justify-between gap-2 rounded-xl border-2 px-3 py-2 text-left transition-all ${
                  on ? "border-caramel bg-vanilla/70" : "border-transparent hover:border-sand"
                }`}
              >
                <span>
                  <span className="font-display block text-sm font-semibold text-cocoa">{z.outward} · {z.area}</span>
                  <span className="text-[0.68rem] font-bold text-cocoa-soft">{z.eta} · {fmt(z.fee)} · free over {fmt(z.freeOver)}</span>
                </span>
                <IconBike className={`h-5 w-5 shrink-0 ${on ? "text-caramel-deep" : "text-sand"}`} />
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

export default function FindUs() {
  const todayIdx = (new Date().getDay() + 6) % 7;

  return (
    <div className="mx-auto max-w-6xl px-4 pt-10 sm:px-6 lg:pt-14">
      <SectionHead
        overline="Find us & delivery zones"
        title={["Butter Lane is easy.", "So is everything nearby."]}
        lede="We're two minutes from Chalk Farm station with a green hatch for pickups. Delivery loops out to eight postcodes on one very dedicated bike."
      />

      <div className="mt-10 grid gap-6 lg:grid-cols-5">
        {/* left: visit info */}
        <div className="space-y-6 lg:col-span-2">
          <Reveal>
            <div className="card p-6 sm:p-7">
              <div className="flex items-start gap-4">
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-vanilla text-pastry"><IconPin className="h-6 w-6" /></span>
                <div>
                  <h3 className="font-display text-xl font-semibold text-cocoa">{BAKERY.line1}</h3>
                  <p className="text-sm font-bold text-cocoa-soft">{BAKERY.line2}</p>
                  <p className="mt-2 text-sm font-semibold italic text-cocoa-soft">{BAKERY.landmark}</p>
                </div>
              </div>
              <div className="mt-5 grid gap-2 text-sm font-bold">
                <a href="tel:+442079460812" className="flex items-center gap-2.5 text-cocoa transition-colors hover:text-caramel-deep"><IconPhone className="h-4 w-4 text-caramel-deep" /> {BAKERY.phone}</a>
                <a href={`mailto:${BAKERY.email}`} className="flex items-center gap-2.5 text-cocoa transition-colors hover:text-caramel-deep"><IconMail className="h-4 w-4 text-caramel-deep" /> {BAKERY.email}</a>
                <p className="flex items-center gap-2.5"><IconBike className="h-4 w-4 text-caramel-deep" /> Chalk Farm (Northern line) · 4 min walk</p>
                <p className="flex items-center gap-2.5"><Sparkle className="h-4 w-4 text-caramel-deep" /> Bike rail outside · no car park (bring legs)</p>
              </div>
            </div>
          </Reveal>

          <Reveal delay={100}>
            <div className="card p-6 sm:p-7">
              <h3 className="font-display flex items-center gap-2.5 text-xl font-semibold text-cocoa">
                <IconStore className="h-6 w-6 text-caramel-deep" /> How pickup works
              </h3>
              <ol className="mt-4 space-y-3.5">
                {[
                  "Order here and choose a pickup time — anything from 20 minutes ahead.",
                  "We fry, glaze and box it, then text you the moment it's ready.",
                  "Collect from the little green hatch. No queue, small talk optional.",
                ].map((s, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <span className="font-display grid h-8 w-8 shrink-0 place-items-center rounded-full bg-cocoa text-sm font-semibold text-creamlite">{i + 1}</span>
                    <p className="pt-1 text-sm font-semibold leading-relaxed text-cocoa-soft">{s}</p>
                  </li>
                ))}
              </ol>
            </div>
          </Reveal>

          <Reveal delay={160}>
            <div className="card p-6 sm:p-7">
              <h3 className="font-display flex items-center gap-2.5 text-xl font-semibold text-cocoa">
                <IconClock className="h-6 w-6 text-caramel-deep" /> Opening times
              </h3>
              <ul className="mt-4 divide-y divide-sand/70">
                {HOURS.map((h, i) => (
                  <li key={h.day} className={`flex items-center justify-between rounded-lg px-2 py-2 text-sm font-bold ${i === todayIdx ? "bg-vanilla/80 text-cocoa" : "text-cocoa-soft"}`}>
                    <span className="flex items-center gap-2">
                      {h.day}
                      {i === todayIdx && <span className="chip bg-caramel text-creamlite">today</span>}
                    </span>
                    <span className={h.closed ? "text-caramel-deep" : ""}>{h.time}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-3 text-xs font-bold text-cocoa-soft/80">Sell-outs happen on Saturdays. The tray tracker never lies — if it says gone, it's gone.</p>
            </div>
          </Reveal>
        </div>

        {/* right: map + checker */}
        <div className="space-y-6 lg:col-span-3">
          <Reveal delay={80}>
            <ZoneMap />
          </Reveal>
          <Reveal delay={140}>
            <div className="card p-6 sm:p-7">
              <h3 className="font-display text-xl font-semibold text-cocoa">Do we pedal to you?</h3>
              <p className="mb-4 mt-1 text-sm font-semibold text-cocoa-soft">One postcode check beats one soggy guess.</p>
              <PostcodeChecker showZones={false} />
            </div>
          </Reveal>
        </div>
      </div>
    </div>
  );
}
