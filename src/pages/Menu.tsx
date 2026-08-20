import { useEffect, useRef, useState } from "react";
import { BOXES, FLAVORS, flavorById, fmt } from "../data";
import { useOrder } from "../store";
import Cronut from "../CronutSVG";
import { OrderToggle, PostcodeChecker } from "../bits";
import FlavorCard from "../FlavorCard";
import {
  IconBox,
  IconCheck,
  IconClock,
  IconMinus,
  IconPin,
  IconPlus,
  Reveal,
  SectionHead,
  Sparkle,
} from "../ui";

export default function Menu({ sub }: { sub?: string }) {
  const { mode, zone } = useOrder();
  const boxRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (sub === "box") {
      const t = setTimeout(() => boxRef.current?.scrollIntoView({ behavior: "smooth", block: "start" }), 80);
      return () => clearTimeout(t);
    }
  }, [sub]);

  return (
    <div className="mx-auto max-w-6xl px-4 pb-4 pt-10 sm:px-6 lg:pt-14">
      {/* head */}
      <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-end">
        <SectionHead
          overline="The tray today"
          title={["Eight flavours.", "Zero shortcuts."]}
          lede="Everything below was laminated on Friday, fried this morning, and glazed within the hour. Prices are per cronut; allergens listed on every card."
        />
        <Reveal delay={120}>
          <OrderToggle />
        </Reveal>
      </div>

      {/* mode strip */}
      <Reveal delay={180}>
        <div className="mt-6 rounded-2xl border-2 border-sand bg-creamlite px-5 py-4">
          {mode === "pickup" ? (
            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm font-bold text-cocoa-soft">
              <span className="flex items-center gap-2 text-cocoa"><IconPin className="h-4 w-4 text-caramel-deep" /> 14 Butter Lane, NW1 8QS</span>
              <span className="flex items-center gap-2"><IconClock className="h-4 w-4 text-caramel-deep" /> Ready ~20 min after you order</span>
              <span className="flex items-center gap-2"><Sparkle className="h-4 w-4 text-caramel-deep" /> We text you when it leaves the fryer</span>
            </div>
          ) : zone ? (
            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm font-bold text-cocoa-soft">
              <span className="flex items-center gap-2 text-cocoa">
                <IconCheck className="h-4 w-4 text-pistachio" /> Delivering to {zone.area} ({zone.outward})
              </span>
              <span>Warm in {zone.eta}</span>
              <span>{fmt(zone.fee)} · free over {fmt(zone.freeOver)}</span>
              <span className="text-xs text-cocoa-soft/70">Change postcode in checkout</span>
            </div>
          ) : (
            <div className="grid gap-2">
              <p className="flex items-center gap-2 text-sm font-bold text-cocoa">
                <Sparkle className="h-4 w-4 text-caramel-deep" /> Where are we pedalling to? Check your postcode:
              </p>
              <PostcodeChecker showZones={false} />
            </div>
          )}
        </div>
      </Reveal>

      {/* flavour grid */}
      <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {FLAVORS.map((f, i) => (
          <Reveal key={f.id} delay={(i % 4) * 90} className="h-full">
            <FlavorCard f={f} />
          </Reveal>
        ))}
      </div>

      <p className="mt-6 rounded-xl border-2 border-dashed border-sand bg-vanilla/50 px-4 py-3 text-xs font-bold leading-relaxed text-cocoa-soft">
        <strong className="text-cocoa">Allergen note:</strong> our kitchen handles gluten, dairy, egg, tree nuts and soya every day. Every cronut contains gluten, dairy and egg; nut and soya appear in some flavours (tagged above). Sadly nothing here is vegan yet — the lamination insists on butter.
      </p>

      {/* ============ box builder ============ */}
      <div ref={boxRef} className="scroll-mt-24 pt-20">
        <BoxBuilder />
      </div>
    </div>
  );
}

/* ================= box builder ================= */
function BoxBuilder() {
  const { addLine, ping, setCartOpen } = useOrder();
  const [size, setSize] = useState<4 | 6>(4);
  const [picks, setPicks] = useState<string[]>([]);

  const box = BOXES.find((b) => b.size === size)!;
  const singlesValue = picks.reduce((s, id) => s + (flavorById(id)?.price ?? 0), 0);
  const saving = Math.max(0, singlesValue - box.price * (picks.length / size));
  const full = picks.length === size;

  const addPick = (id: string) => {
    if (picks.length >= size) {
      ping("Box is full — tap a cronut in the box to swap it");
      return;
    }
    setPicks((p) => [...p, id]);
  };

  const removePick = (i: number) => setPicks((p) => p.filter((_, x) => x !== i));

  const surprise = () => {
    const pool = [...FLAVORS.map((f) => f.id)];
    const next: string[] = [];
    for (let i = 0; i < size; i++) {
      const j = Math.floor(Math.random() * pool.length);
      next.push(pool.splice(j, 1)[0] ?? FLAVORS[i % FLAVORS.length].id);
    }
    setPicks(next);
    ping("The baker has spoken — box surprise-ified");
  };

  const commit = () => {
    if (!full) return;
    const names = picks.map((id) => flavorById(id)?.name ?? "").join(", ");
    addLine({
      key: `box-${size}-${Date.now()}`,
      name: `Build-a-Box · ${size} cronuts`,
      detail: names,
      price: box.price,
    });
    ping(`Your ${size}-box is in — lovely choices`);
    setPicks([]);
    setCartOpen(true);
  };

  return (
    <section>
      <SectionHead
        overline="Build a box"
        title={["Four or six.", "Any combo you like."]}
        lede="Tap flavours to fill the box. Mix everything or go all-in on caramel — the box doesn't judge."
      />

      <div className="mt-10 grid gap-6 lg:grid-cols-5">
        {/* the box */}
        <Reveal className="lg:col-span-3">
          <div className="card h-full p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="inline-flex rounded-full border-2 border-sand bg-cream p-1">
                {BOXES.map((b) => (
                  <button
                    key={b.size}
                    onClick={() => {
                      setSize(b.size);
                      setPicks((p) => p.slice(0, b.size));
                    }}
                    className={`rounded-full px-5 py-2 font-display text-sm font-semibold transition-all ${
                      size === b.size ? "bg-cocoa text-creamlite" : "text-cocoa-soft hover:text-cocoa"
                    }`}
                    aria-pressed={size === b.size}
                  >
                    {b.size} box · {fmt(b.price)}
                  </button>
                ))}
              </div>
              <button onClick={surprise} className="btn btn-outline !min-h-10 px-4 text-sm">
                <Sparkle className="h-4 w-4 text-caramel-deep" /> Surprise me
              </button>
            </div>

            <div className={`mt-6 grid gap-3.5 ${size === 4 ? "grid-cols-2" : "grid-cols-2 sm:grid-cols-3"}`}>
              {Array.from({ length: size }, (_, i) => {
                const f = picks[i] ? flavorById(picks[i]) : undefined;
                return f ? (
                  <button
                    key={i}
                    onClick={() => removePick(i)}
                    className="fade-up group flex flex-col items-center gap-1 rounded-2xl border-2 border-sand bg-cream p-3 transition-all hover:border-berry/60 hover:bg-berry/5"
                    aria-label={`Remove ${f.name} from slot ${i + 1}`}
                    title="Tap to remove"
                  >
                    <span className="transition-transform group-hover:scale-95">
                      <Cronut glaze={f.glaze} filling={f.filling} sprinkles={f.sprinkles} size={84} shadow={false} />
                    </span>
                    <span className="font-display text-sm font-semibold text-cocoa">{f.name.split(" ").slice(0, 2).join(" ")}</span>
                    <span className="text-[0.62rem] font-extrabold uppercase tracking-wider text-berry opacity-0 transition-opacity group-hover:opacity-100">tap to remove</span>
                  </button>
                ) : (
                  <div key={i} className="flex flex-col items-center justify-center gap-2 rounded-2xl border-2 border-dashed border-sand bg-cream/60 p-3 text-center" style={{ minHeight: "9.5rem" }}>
                    <span className="grid h-12 w-12 place-items-center rounded-full bg-vanilla text-pastry">
                      <IconPlus className="h-5 w-5" />
                    </span>
                    <span className="text-xs font-extrabold uppercase tracking-wider text-cocoa-soft/70">slot {i + 1}</span>
                  </div>
                );
              })}
            </div>

            <div className="mt-5 flex items-center gap-3">
              <div className="h-2.5 flex-1 overflow-hidden rounded-full bg-vanilla">
                <div className="h-full rounded-full bg-caramel transition-all duration-500" style={{ width: `${(picks.length / size) * 100}%` }} />
              </div>
              <span className="font-display text-sm font-semibold text-cocoa-soft">{picks.length} / {size}</span>
            </div>
          </div>
        </Reveal>

        {/* flavour picker */}
        <Reveal delay={120} className="lg:col-span-2">
          <div className="card flex h-full flex-col p-6">
            <h3 className="font-display text-lg font-semibold text-cocoa">Pick from the tray</h3>
            <p className="text-xs font-bold text-cocoa-soft">Doubles allowed. We won't tell.</p>
            <ul className="mt-4 flex-1 space-y-2">
              {FLAVORS.map((f) => (
                <li key={f.id}>
                  <button
                    onClick={() => addPick(f.id)}
                    className="flex w-full items-center gap-3 rounded-xl border-2 border-transparent px-3 py-2 text-left transition-all hover:border-sand hover:bg-cream active:scale-[0.98]"
                    aria-label={`Add ${f.name} to the box`}
                  >
                    <span className="h-4 w-4 shrink-0 rounded-full border border-cocoa/15" style={{ background: f.glaze }} />
                    <span className="flex-1">
                      <span className="font-display block text-[0.95rem] font-semibold leading-tight text-cocoa">{f.name}</span>
                      <span className="text-[0.7rem] font-bold text-cocoa-soft">{f.tag}</span>
                    </span>
                    <span className="text-sm font-extrabold text-caramel-deep">{fmt(f.price)}</span>
                    <span className="grid h-8 w-8 place-items-center rounded-full bg-vanilla text-pastry transition-colors">
                      <IconPlus className="h-4 w-4" />
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>

      {/* commit bar */}
      <Reveal delay={160}>
        <div className="card sticky bottom-20 z-30 mt-6 flex flex-col items-center justify-between gap-3 border-cocoa/20 bg-creamlite/95 px-6 py-4 backdrop-blur sm:flex-row md:bottom-6">
          <div className="text-center sm:text-left">
            <p className="font-display text-lg font-semibold text-cocoa">
              {size}-box · {fmt(box.price)}
              {full && saving > 0 && <span className="ml-2 text-sm font-semibold text-pistachio">you save {fmt(saving)}</span>}
            </p>
            <p className="text-xs font-bold text-cocoa-soft">
              {full ? "Box complete — add it in." : `${size - picks.length} more to go. Choose wisely (or don't).`}
            </p>
          </div>
          <div className="flex items-center gap-3">
            {picks.length > 0 && !full && (
              <button onClick={() => setPicks([])} className="btn btn-outline !min-h-11 px-4 text-sm">
                <IconMinus className="h-4 w-4" /> Clear
              </button>
            )}
            <button onClick={commit} disabled={!full} className="btn btn-cocoa px-7">
              <IconBox className="h-5 w-5" /> Add {size}-box · {fmt(box.price)}
            </button>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
