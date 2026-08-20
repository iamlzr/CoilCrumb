import { useEffect, useState } from "react";
import { Flavor, fmt, ALLERGEN_META } from "./data";
import { useOrder } from "./store";
import { IMG } from "./images";
import Cronut from "./CronutSVG";
import { AllergenTags, IconMinus, IconPlus, IconX, Sparkle } from "./ui";

const BADGE: Record<NonNullable<Flavor["badge"]>, { label: string; cls: string }> = {
  bestseller: { label: "Bestseller", cls: "bg-caramel text-creamlite" },
  new: { label: "New this week", cls: "bg-berry text-creamlite" },
  weekend: { label: "Weekends only", cls: "bg-pistachio text-creamlite" },
};

export default function FlavorCard({ f, delay = 0 }: { f: Flavor; delay?: number }) {
  const [open, setOpen] = useState(false);
  const { addLine, ping } = useOrder();

  const add = (qty = 1) => {
    addLine({
      key: f.id,
      name: f.name,
      detail: f.tag,
      price: f.price,
      glaze: f.glaze,
      filling: f.filling,
      sprinkles: f.sprinkles,
      qty,
    });
    ping(`${f.name} tucked into your box`);
  };

  return (
    <div
      className="card card-hover shine group relative flex h-full cursor-pointer flex-col p-5"
      style={{ transitionDelay: `${delay}ms` }}
      onClick={() => setOpen(true)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && (e.preventDefault(), setOpen(true))}
      aria-label={`Open the details for ${f.name}`}
    >
      {f.badge && (
        <span className={`chip absolute left-4 top-4 z-10 ${BADGE[f.badge].cls} shadow-sm`}>
          <Sparkle className="h-3 w-3" /> {BADGE[f.badge].label}
        </span>
      )}
      <span className="absolute right-4 top-4 z-10 rounded-full bg-vanilla px-2.5 py-1 text-[0.66rem] font-extrabold text-pastry">
        {f.kcal} kcal
      </span>

      <div className="mx-auto my-2 transition-transform duration-500 ease-out group-hover:-rotate-6 group-hover:scale-105">
        <Cronut glaze={f.glaze} filling={f.filling} sprinkles={f.sprinkles} size={150} />
      </div>

      <h3 className="font-display text-xl font-semibold leading-snug text-cocoa">{f.name}</h3>
      <p className="text-xs font-extrabold uppercase tracking-[0.14em] text-caramel-deep">{f.tag}</p>
      <p className="mt-2 line-clamp-2 flex-1 text-sm font-semibold leading-relaxed text-cocoa-soft">{f.notes}</p>

      <div className="mt-3">
        <AllergenTags tags={f.allergens} />
      </div>

      <div className="mt-4 flex items-center justify-between border-t-2 border-dashed border-sand pt-3.5">
        <span className="font-display text-lg font-semibold text-cocoa">{fmt(f.price)}</span>
        <button
          onClick={(e) => {
            e.stopPropagation();
            add(1);
          }}
          className="flex h-11 items-center gap-1.5 rounded-full bg-cocoa px-4 font-display text-sm font-semibold text-creamlite transition-all hover:-translate-y-0.5 hover:bg-caramel-deep active:scale-95"
          aria-label={`Add one ${f.name} to your box`}
        >
          <IconPlus className="h-4 w-4" /> Add one
        </button>
      </div>
      <p className="mt-2 text-center text-[0.68rem] font-bold text-cocoa-soft/60 transition-colors group-hover:text-caramel-deep">
        tap for the cut-open look →
      </p>

      {open && <FlavorModal f={f} onClose={() => setOpen(false)} onAdd={(q) => { add(q); setOpen(false); }} />}
    </div>
  );
}

/* ================= flavour preview modal ================= */
function FlavorModal({ f, onClose, onAdd }: { f: Flavor; onClose: () => void; onAdd: (q: number) => void }) {
  const [qty, setQty] = useState(1);

  useEffect(() => {
    document.body.style.overflow = "hidden";
    const esc = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", esc);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", esc);
    };
  }, [onClose]);

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center sm:items-center sm:p-6" role="dialog" aria-modal="true" aria-label={`${f.name} details`}>
      <button className="absolute inset-0 bg-cocoa/50 backdrop-blur-[3px]" onClick={onClose} aria-label="Close preview" />
      <div className="pop-in relative flex max-h-[92vh] w-full flex-col overflow-y-auto rounded-t-[1.8rem] border-t-2 border-sand bg-cream sm:max-w-3xl sm:rounded-[1.8rem] sm:border-2">
        <button
          onClick={onClose}
          className="absolute right-4 top-4 z-10 grid h-10 w-10 place-items-center rounded-full border-2 border-sand bg-creamlite text-cocoa-soft transition-colors hover:border-cocoa hover:text-cocoa"
          aria-label="Close"
        >
          <IconX className="h-5 w-5" />
        </button>

        <div className="grid sm:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]">
          <div className="relative m-4 mb-0 overflow-hidden rounded-[1.4rem] border-2 border-sand bg-vanilla sm:m-5 sm:mb-5">
            <img
              src={IMG.cutOpen}
              alt={`A cronut cut open, showing ${f.name}-style layers and filling`}
              className="h-44 w-full object-cover sm:h-full"
              loading="lazy"
            />
            <span className="absolute bottom-3 left-3 rounded-full bg-cocoa/85 px-3 py-1.5 text-[0.66rem] font-extrabold uppercase tracking-wider text-creamlite">
              The cut-open look · 48 layers
            </span>
          </div>

          <div className="flex flex-col p-5 sm:p-6">
            {f.badge && (
              <span className={`chip mb-3 w-fit ${BADGE[f.badge].cls}`}>
                <Sparkle className="h-3 w-3" /> {BADGE[f.badge].label}
              </span>
            )}
            <h3 className="font-display text-2xl font-semibold text-cocoa sm:text-3xl">{f.name}</h3>
            <p className="text-xs font-extrabold uppercase tracking-[0.16em] text-caramel-deep">{f.tag} · {f.kcal} kcal</p>
            <p className="mt-3 text-[0.95rem] font-semibold leading-relaxed text-cocoa-soft">{f.notes}</p>

            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <div className="rounded-xl border-2 border-sand bg-creamlite p-3.5">
                <p className="font-display mb-2 text-xs font-semibold uppercase tracking-[0.14em] text-pastry">Inside</p>
                <ul className="space-y-1.5">
                  {f.fillings.map((x) => (
                    <li key={x} className="flex items-start gap-2 text-sm font-bold text-cocoa">
                      <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full" style={{ background: f.filling }} /> {x}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="rounded-xl border-2 border-sand bg-creamlite p-3.5">
                <p className="font-display mb-2 text-xs font-semibold uppercase tracking-[0.14em] text-pastry">On top</p>
                <ul className="space-y-1.5">
                  {f.toppings.map((x) => (
                    <li key={x} className="flex items-start gap-2 text-sm font-bold text-cocoa">
                      <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full" style={{ background: f.glaze, outline: "1.5px solid rgba(90,50,20,0.25)" }} /> {x}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="mt-4">
              <p className="font-display mb-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-pastry">Allergens</p>
              <ul className="flex flex-wrap gap-1.5">
                {f.allergens.map((a) => (
                  <li key={a} className="chip border-2 border-sand bg-vanilla/70 text-pastry">{ALLERGEN_META[a].label}</li>
                ))}
              </ul>
            </div>

            <div className="mt-5 flex items-center justify-between gap-3 border-t-2 border-dashed border-sand pt-4">
              <div className="flex items-center gap-1 rounded-full border-2 border-sand bg-creamlite p-1">
                <button onClick={() => setQty((q) => Math.max(1, q - 1))} className="grid h-10 w-10 place-items-center rounded-full text-cocoa-soft transition-colors hover:bg-vanilla hover:text-cocoa" aria-label="One less">
                  <IconMinus className="h-4 w-4" />
                </button>
                <span className="w-8 text-center font-display text-lg font-semibold tabular-nums">{qty}</span>
                <button onClick={() => setQty((q) => Math.min(12, q + 1))} className="grid h-10 w-10 place-items-center rounded-full text-cocoa-soft transition-colors hover:bg-vanilla hover:text-cocoa" aria-label="One more">
                  <IconPlus className="h-4 w-4" />
                </button>
              </div>
              <button onClick={() => onAdd(qty)} className="btn btn-caramel flex-1 sm:flex-none sm:px-8">
                Add {qty > 1 ? qty + " " : ""}· {fmt(f.price * qty)}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
