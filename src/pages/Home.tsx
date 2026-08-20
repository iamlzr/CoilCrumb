import { CSSProperties } from "react";
import { BAKERY, FLAVORS, HOURS, fmt } from "../data";
import { useOrder } from "../store";
import { IMG } from "../images";
import Cronut from "../CronutSVG";
import { PostcodeChecker, OrderToggle } from "../bits";
import FlavorCard from "../FlavorCard";
import {
  BakeTimer,
  IconArrow,
  IconBike,
  IconBox,
  IconClock,
  IconPhone,
  IconPin,
  IconStore,
  Reveal,
  SectionHead,
  Sparkle,
  Ticker,
} from "../ui";

const TICKER = [
  ...FLAVORS.map((f) => f.name),
  "fried in batches of 24",
  "48 laminated layers",
  "glazed while still warm",
  "Butter Lane, Camden NW1",
];

const MORNING = [
  { t: "4:30", title: "Fold & rest", copy: "Day-three dough gets its final folds — 48 layers of French butter and patience." },
  { t: "5:15", title: "Shape & proof", copy: "Rings cut and coiled onto trays, proofed in the warm room until they wobble." },
  { t: "6:00", title: "Fry, small batch", copy: "Twenty-four at a time, flipped twice, rested on racks. Never crowded, never rushed." },
  { t: "7:00", title: "Glaze & open", copy: "Fillings piped, glazes poured while warm. Doors open 7:30 sharp — first tray's already cooling." },
];

function SpinBadge() {
  return (
    <div className="anim-float absolute -left-5 top-8 z-10 grid h-28 w-28 place-items-center rounded-full bg-butter shadow-[0_14px_30px_-14px_rgba(162,102,43,0.6)] sm:-left-10 sm:h-32 sm:w-32" style={{ "--tilt": "-6deg" } as CSSProperties}>
      <svg viewBox="0 0 100 100" className="spin-slow absolute inset-0 h-full w-full" aria-hidden="true">
        <defs>
          <path id="badgecirc" d="M50,50 m-36,0 a36,36 0 1,1 72,0 a36,36 0 1,1 -72,0" fill="none" />
        </defs>
        <text fontSize="10" fontWeight="700" letterSpacing="2.6" fill="#3B2517" fontFamily="Fredoka, sans-serif">
          <textPath href="#badgecirc">FRESH TRAY EVERY 30 MIN • SMALL BATCH •</textPath>
        </text>
      </svg>
      <Sparkle className="h-7 w-7 text-caramel-deep" />
    </div>
  );
}

export default function Home() {
  const { setMode } = useOrder();
  const today = HOURS[(new Date().getDay() + 6) % 7];

  return (
    <div>
      {/* ============ opening: the tray, still warm ============ */}
      <section className="relative overflow-hidden">
        {/* ambient washes */}
        <div className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full bg-butter/50 blur-3xl" aria-hidden="true" />
        <div className="pointer-events-none absolute -left-40 top-72 h-80 w-80 rounded-full bg-vanilla/70 blur-3xl" aria-hidden="true" />

        <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 pb-14 pt-10 sm:px-6 lg:grid-cols-12 lg:gap-8 lg:pt-16">
          <div className="relative z-10 lg:col-span-6">
            <Reveal>
              <BakeTimer />
            </Reveal>
            <Reveal delay={80}>
              <h1 className="font-display mt-5 text-[2.7rem] font-semibold leading-[1.02] tracking-tight text-cocoa sm:text-6xl lg:text-[4.1rem]">
                <span className="line-mask"><span>Flaky outside.</span></span>
                <span className="line-mask" style={{ transitionDelay: "140ms" }}><span style={{ transitionDelay: "140ms" }} className="text-caramel-deep">Cloud-soft</span></span>
                <span className="line-mask" style={{ transitionDelay: "280ms" }}><span style={{ transitionDelay: "280ms" }}>in the middle.</span></span>
              </h1>
            </Reveal>
            <Reveal delay={200}>
              <p className="mt-5 max-w-md text-[1.05rem] font-semibold leading-relaxed text-cocoa-soft">
                Morning! We're the little cronut bakery on Butter Lane. Croissant dough, laminated for three days, fried in small trays and glazed while it's still warm. Pick one up on your way — or stay in your slippers and let it come to you.
              </p>
            </Reveal>
            <Reveal delay={300}>
              <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                <a href="#/menu" onClick={() => setMode("pickup")} className="btn btn-cocoa px-7 text-base">
                  <IconStore className="h-5 w-5" /> Pick Up in Store
                </a>
                <a href="#/menu" onClick={() => setMode("delivery")} className="btn btn-caramel px-7 text-base">
                  <IconBike className="h-5 w-5" /> Deliver to My Door
                </a>
              </div>
            </Reveal>
            <Reveal delay={380}>
              <div className="mt-6 flex flex-wrap items-center gap-2.5 text-xs font-extrabold text-cocoa-soft">
                <span className="chip border-2 border-sand bg-creamlite"><IconPin className="h-3.5 w-3.5 text-caramel-deep" /> {BAKERY.line1}, NW1</span>
                <span className="chip border-2 border-sand bg-creamlite"><IconClock className="h-3.5 w-3.5 text-caramel-deep" /> Today · {today.closed ? "resting day" : today.time}</span>
                <span className="chip border-2 border-sand bg-creamlite"><Sparkle className="h-3.5 w-3.5 text-caramel-deep" /> from {fmt(3.2)}</span>
              </div>
            </Reveal>
          </div>

          <div className="relative lg:col-span-6">
            <Reveal delay={150} className="relative mx-auto max-w-[26rem]">
              <SpinBadge />
              {/* steam */}
              <div className="pointer-events-none absolute -top-7 left-1/2 z-10 flex -translate-x-1/2 gap-3" aria-hidden="true">
                {[0, 1, 2].map((i) => (
                  <span key={i} className="steam-wisp h-9 w-1.5 rounded-full bg-white/80 blur-[2px]" style={{ animationDelay: `${i * 1.1}s` }} />
                ))}
              </div>
              <div className="overflow-hidden rounded-b-[2rem] rounded-t-[11rem] border-[3px] border-cocoa/15 shadow-[0_34px_60px_-30px_rgba(138,90,51,0.55)]">
                <img
                  src={IMG.hero}
                  alt="A stack of freshly glazed cronuts on warm morning light"
                  className="aspect-[4/5] w-full object-cover"
                />
              </div>
              <div className="anim-wiggle absolute -right-3 bottom-10 rounded-2xl border-2 border-sand bg-creamlite px-4 py-3 shadow-lg sm:-right-8" style={{ "--tilt": "3deg" } as CSSProperties}>
                <p className="text-[0.62rem] font-extrabold uppercase tracking-[0.2em] text-cocoa-soft">out of the fryer</p>
                <p className="font-display text-lg font-semibold text-cocoa">6:12 this morning</p>
              </div>
              <Cronut glaze="#F5CDC8" filling="#9DB380" sprinkles={["#7E9464", "#E89AA4", "#FFF3DC"]} size={92} className="anim-float-slow absolute -left-8 -bottom-6 opacity-90 sm:-left-14" shadow={false} />
              <Cronut glaze="#D98E45" filling="#B96F2A" sprinkles={["#FFF3DC", "#7A4A1E"]} size={70} className="anim-float absolute -right-4 -top-4 opacity-90 sm:-right-10" shadow={false} />
            </Reveal>
          </div>
        </div>
      </section>

      <Ticker items={TICKER} />

      {/* ============ two ways to get them warm ============ */}
      <section className="mx-auto max-w-6xl px-4 pt-20 sm:px-6">
        <SectionHead
          overline="Two ways in"
          title={["Warm, however", "you like your morning."]}
          lede="Order ahead and grab a box from the hatch, or have our rider pedal it over in an insulated box while the glaze is still setting."
        />
        <div className="mt-10 grid gap-5 lg:grid-cols-5">
          <Reveal className="lg:col-span-2">
            <div className="card card-hover flex h-full flex-col p-7">
              <span className="grid h-14 w-14 place-items-center rounded-2xl bg-vanilla text-pastry">
                <IconStore className="h-7 w-7" />
              </span>
              <h3 className="font-display mt-5 text-2xl font-semibold text-cocoa">Pick Up in Store</h3>
              <p className="mt-2 flex-1 text-sm font-semibold leading-relaxed text-cocoa-soft">
                Skip the queue on busy mornings. Order ahead, and we'll text you the moment your box leaves the fryer. Collect from the little green hatch at {BAKERY.line1}.
              </p>
              <ul className="mt-4 space-y-2 text-sm font-bold text-cocoa">
                <li className="flex items-center gap-2"><Sparkle className="h-4 w-4 text-caramel-deep" /> Ready ~20 minutes after ordering</li>
                <li className="flex items-center gap-2"><Sparkle className="h-4 w-4 text-caramel-deep" /> Today · {today.closed ? "closed (ovens resting)" : today.time}</li>
                <li className="flex items-center gap-2"><Sparkle className="h-4 w-4 text-caramel-deep" /> 2 min from Chalk Farm station</li>
              </ul>
              <a href="#/menu" onClick={() => setMode("pickup")} className="btn btn-caramel mt-6 w-full">
                Order for pickup <IconArrow className="h-4 w-4" />
              </a>
            </div>
          </Reveal>
          <Reveal delay={120} className="lg:col-span-3">
            <div className="card card-hover flex h-full flex-col p-7">
              <span className="grid h-14 w-14 place-items-center rounded-2xl bg-vanilla text-pastry">
                <IconBike className="h-7 w-7" />
              </span>
              <h3 className="font-display mt-5 text-2xl font-semibold text-cocoa">Deliver to My Door</h3>
              <p className="mt-2 text-sm font-semibold leading-relaxed text-cocoa-soft">
                One bike, one insulated box, eight postcodes. Type yours in and we'll tell you straight — fee, timing, the lot.
              </p>
              <div className="mt-5 flex-1">
                <PostcodeChecker />
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ============ one morning, coil to crumb ============ */}
      <section className="mx-auto max-w-6xl px-4 pt-24 sm:px-6">
        <SectionHead
          overline="The morning ritual"
          title={["From coil to crumb", "before your alarm."]}
          lede="Every tray follows the same slow morning. Here's what happens while Camden is still asleep."
        />
        <div className="relative mt-12">
          <div className="absolute left-[7px] top-2 hidden h-[calc(100%-1rem)] border-l-2 border-dashed border-sand max-md:block" aria-hidden="true" />
          <div className="absolute left-0 right-0 top-[1.4rem] hidden border-t-2 border-dashed border-sand md:block" aria-hidden="true" />
          <ol className="grid gap-9 md:grid-cols-4 md:gap-6">
            {MORNING.map((step, i) => (
              <Reveal key={step.t} delay={i * 120}>
                <li className="relative flex gap-5 md:block">
                  <span className="font-display relative z-10 grid h-12 w-12 shrink-0 place-items-center rounded-full border-[3px] border-caramel bg-creamlite text-sm font-semibold text-cocoa shadow-sm md:mb-5">
                    {i + 1}
                  </span>
                  <div>
                    <p className="font-display text-lg font-semibold text-caramel-deep">{step.t}</p>
                    <h3 className="font-display text-xl font-semibold text-cocoa">{step.title}</h3>
                    <p className="mt-1.5 text-sm font-semibold leading-relaxed text-cocoa-soft">{step.copy}</p>
                  </div>
                </li>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* ============ this week's tray ============ */}
      <section className="mx-auto max-w-6xl px-4 pt-24 sm:px-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <SectionHead
            overline="This week's tray"
            title={["The usual suspects,", "plus one new pretty one."]}
          />
          <Reveal delay={150}>
            <a href="#/menu" className="btn btn-outline">
              Full menu & prices <IconArrow className="h-4 w-4" />
            </a>
          </Reveal>
        </div>
        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {[FLAVORS[1], FLAVORS[2], FLAVORS[0], FLAVORS[3]].map((f, i) => (
            <Reveal key={f.id} delay={i * 100} className="h-full">
              <FlavorCard f={f} />
            </Reveal>
          ))}
        </div>
      </section>

      {/* ============ box teaser ============ */}
      <section className="mx-auto max-w-6xl px-4 pt-24 sm:px-6">
        <Reveal>
          <div className="relative overflow-hidden rounded-[2.5rem] border-2 border-sand bg-vanilla px-6 py-12 sm:px-12">
            <div className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full bg-butter/70 blur-2xl" aria-hidden="true" />
            <div className="relative grid items-center gap-10 lg:grid-cols-2">
              <div>
                <p className="inline-flex items-center gap-2 text-[0.72rem] font-extrabold uppercase tracking-[0.22em] text-caramel-deep">
                  <IconBox className="h-4 w-4" /> The box builder
                </p>
                <h2 className="font-display mt-3 text-3xl font-semibold leading-tight text-cocoa sm:text-4xl lg:text-[2.6rem]">
                  Build a box.<br />Pick every single flavour.
                </h2>
                <p className="mt-4 max-w-md text-[1.02rem] font-semibold leading-relaxed text-cocoa-soft">
                  Four for {fmt(12.5)} or six for {fmt(17.5)} — any combination from the tray, tucked into a kraft box with a wax paper bed. All caramel, no pistachio? Your call.
                </p>
                <div className="mt-7 flex flex-wrap gap-3">
                  <a href="#/menu/box" className="btn btn-cocoa text-base">
                    Start a box <IconArrow className="h-4 w-4" />
                  </a>
                  <a href="#/menu" className="btn btn-outline">See the flavours</a>
                </div>
              </div>
              <div className="mx-auto w-full max-w-sm">
                <div className="rounded-[1.6rem] border-[3px] border-pastry/40 bg-[#E9C088] p-3 shadow-[0_28px_50px_-24px_rgba(138,90,51,0.6)]">
                  <div className="rounded-[1.1rem] border-2 border-dashed border-pastry/40 bg-[#F2D3A2] p-5">
                    <div className="grid grid-cols-2 gap-4">
                      {[FLAVORS[1], FLAVORS[2], FLAVORS[4], FLAVORS[5]].map((f, i) => (
                        <div key={f.id} className="anim-float flex flex-col items-center gap-1" style={{ animationDelay: `${i * 0.7}s`, "--tilt": `${i % 2 ? 4 : -4}deg` } as CSSProperties}>
                          <Cronut glaze={f.glaze} filling={f.filling} sprinkles={f.sprinkles} size={104} />
                          <span className="rounded-full bg-creamlite/90 px-2.5 py-0.5 text-[0.62rem] font-extrabold text-pastry">{f.name.split(" ")[0]}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                  <p className="font-display py-2 text-center text-sm font-semibold text-pastry">a six-box, mid-assembly</p>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </section>

      {/* ============ visit strip ============ */}
      <section className="mx-auto max-w-6xl px-4 pt-20 sm:px-6">
        <Reveal>
          <div className="card flex flex-col items-start justify-between gap-6 p-7 sm:p-9 lg:flex-row lg:items-center">
            <div className="max-w-md">
              <h2 className="font-display text-2xl font-semibold text-cocoa sm:text-3xl">Come say hi on Butter Lane</h2>
              <p className="mt-2 text-sm font-semibold leading-relaxed text-cocoa-soft">
                {BAKERY.landmark} The fryer's at the front of the shop, so you'll hear them before you see us.
              </p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row lg:gap-4">
              <a href="#/find" className="btn btn-cocoa"><IconPin className="h-5 w-5" /> Map & delivery zones</a>
              <a href="tel:+442079460812" className="btn btn-outline"><IconPhone className="h-5 w-5" /> {BAKERY.phone}</a>
            </div>
          </div>
        </Reveal>
      </section>
    </div>
  );
}
