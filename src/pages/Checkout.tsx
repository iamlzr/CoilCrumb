import { FormEvent, useMemo, useState } from "react";
import { BAKERY, findZone, fmt, validPostcode } from "../data";
import { useOrder } from "../store";
import Cronut from "../CronutSVG";
import {
  IconArrow,
  IconBike,
  IconBox,
  IconCard,
  IconCheck,
  IconShield,
  IconStore,
  Reveal,
  Sparkle,
} from "../ui";

type Placed = {
  code: string;
  total: number;
  mode: "pickup" | "delivery";
  slot: string;
  address?: string;
  name: string;
};

function slots(kind: "pickup" | "delivery"): string[] {
  const out: string[] = [];
  const now = new Date();
  if (kind === "pickup") {
    const base = new Date(now.getTime() + 25 * 60000);
    base.setSeconds(0, 0);
    base.setMinutes(Math.ceil(base.getMinutes() / 15) * 15);
    for (let i = 0; i < 8; i++) {
      const d = new Date(base.getTime() + i * 15 * 60000);
      out.push(d.toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit" }));
    }
  } else {
    const base = new Date(now.getTime() + 45 * 60000);
    base.setSeconds(0, 0);
    base.setMinutes(Math.ceil(base.getMinutes() / 30) * 30);
    for (let i = 0; i < 5; i++) {
      const a = new Date(base.getTime() + i * 30 * 60000);
      const b = new Date(a.getTime() + 30 * 60000);
      const f = (d: Date) => d.toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit" });
      out.push(`${f(a)} – ${f(b)}`);
    }
  }
  return out;
}

const fmtCard = (v: string) => v.replace(/\D/g, "").slice(0, 16).replace(/(\d{4})(?=\d)/g, "$1 ");
const fmtExp = (v: string) => {
  const d = v.replace(/\D/g, "").slice(0, 4);
  return d.length > 2 ? d.slice(0, 2) + "/" + d.slice(2) : d;
};

export default function Checkout() {
  const o = useOrder();
  const [step, setStep] = useState(1);
  const [placed, setPlaced] = useState<Placed | null>(null);
  const [paying, setPaying] = useState(false);

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [postcode, setPostcode] = useState(o.postcode);
  const [slot, setSlot] = useState("");
  const [card, setCard] = useState("");
  const [exp, setExp] = useState("");
  const [cvc, setCvc] = useState("");
  const [cardName, setCardName] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});

  const pickupSlots = useMemo(() => slots("pickup"), []);
  const deliverySlots = useMemo(() => slots("delivery"), []);
  const zone = useMemo(() => (postcode ? findZone(postcode) : null), [postcode]);
  const fee = o.mode === "delivery" && zone ? (o.subtotal >= zone.freeOver ? 0 : zone.fee) : 0;
  const total = o.subtotal + fee;

  const validateDetails = () => {
    const e: Record<string, string> = {};
    if (name.trim().length < 2) e.name = "We need a name for the box label.";
    if (phone.replace(/\D/g, "").length < 10) e.phone = "A full phone number, so we can text you.";
    if (!slot) e.slot = o.mode === "pickup" ? "Pick a pickup time." : "Pick a delivery window.";
    if (o.mode === "delivery") {
      if (address.trim().length < 6) e.address = "Flat, street, doorbell quirks — all useful.";
      if (!validPostcode(postcode)) e.postcode = "That postcode doesn't look complete.";
      else if (!zone) e.postcode = "That's outside our delivery loop — try pickup instead.";
    }
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const validatePay = () => {
    const e: Record<string, string> = {};
    if (card.replace(/\s/g, "").length !== 16) e.card = "Card numbers are 16 digits.";
    if (!/^\d{2}\/\d{2}$/.test(exp)) e.exp = "MM/YY";
    if (!/^\d{3,4}$/.test(cvc)) e.cvc = "3–4 digits";
    if (cardName.trim().length < 2) e.cardName = "Name as it appears on the card.";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const pay = (e: FormEvent) => {
    e.preventDefault();
    if (!validatePay()) return;
    setPaying(true);
    window.setTimeout(() => {
      const p: Placed = {
        code: `CC-${Math.floor(1000 + Math.random() * 9000)}`,
        total,
        mode: o.mode,
        slot,
        address: o.mode === "delivery" ? `${address}, ${postcode.toUpperCase()}` : undefined,
        name: name.trim(),
      };
      setPlaced(p);
      o.clear();
      setPaying(false);
      setStep(3);
      window.scrollTo({ top: 0 });
    }, 1400);
  };

  /* ---------- empty guard ---------- */
  if (o.lines.length === 0 && !placed) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-24 text-center sm:px-6">
        <Reveal>
          <span className="mx-auto grid h-24 w-24 place-items-center rounded-full bg-vanilla">
            <IconBox className="h-11 w-11 text-pastry" />
          </span>
          <h1 className="font-display mt-6 text-3xl font-semibold text-cocoa sm:text-4xl">Nothing to check out yet</h1>
          <p className="mx-auto mt-3 max-w-sm text-[1rem] font-semibold text-cocoa-soft">
            Your box is empty, and that's a fixable problem. The tray has eight flavours and one of them has your name on it.
          </p>
          <a href="#/menu" className="btn btn-caramel mt-7">Browse the tray <IconArrow className="h-4 w-4" /></a>
        </Reveal>
      </div>
    );
  }

  const STEPS = ["Time & details", "Payment", "Warm & confirmed"];

  return (
    <div className="mx-auto max-w-6xl px-4 pt-10 sm:px-6 lg:pt-14">
      <Reveal>
        <h1 className="font-display text-3xl font-semibold text-cocoa sm:text-4xl">
          {step === 3 ? "That's it. Go put the kettle on." : "Nearly warm."}
        </h1>
      </Reveal>

      {/* stepper */}
      <Reveal delay={80}>
        <ol className="mt-6 flex items-center gap-2 sm:gap-3" aria-label="Checkout progress">
          {STEPS.map((s, i) => {
            const n = i + 1;
            const done = step > n;
            const on = step === n;
            return (
              <li key={s} className="flex flex-1 items-center gap-2 sm:gap-3">
                <span
                  className={`font-display grid h-10 w-10 shrink-0 place-items-center rounded-full border-[3px] text-sm font-semibold transition-all duration-500 ${
                    done ? "border-pistachio bg-pistachio text-creamlite" : on ? "border-caramel bg-caramel text-creamlite" : "border-sand bg-creamlite text-cocoa-soft"
                  }`}
                >
                  {done ? <IconCheck className="h-5 w-5" /> : n}
                </span>
                <span className={`hidden text-sm font-extrabold sm:block ${on ? "text-cocoa" : "text-cocoa-soft/70"}`}>{s}</span>
                {n < 3 && <span className={`h-[3px] flex-1 rounded-full transition-colors duration-500 ${step > n ? "bg-pistachio" : "bg-sand"}`} />}
              </li>
            );
          })}
        </ol>
      </Reveal>

      <div className="mt-8 grid gap-6 lg:grid-cols-3">
        {/* ---------- main column ---------- */}
        <div className="lg:col-span-2">
          {step === 1 && (
            <Reveal key="s1">
              <form
                className="card space-y-6 p-6 sm:p-8"
                onSubmit={(e) => {
                  e.preventDefault();
                  if (validateDetails()) {
                    if (o.mode === "delivery" && postcode) o.setPostcode(postcode.toUpperCase());
                    setErrors({});
                    setStep(2);
                    window.scrollTo({ top: 0 });
                  }
                }}
              >
                <div>
                  <h2 className="font-display text-xl font-semibold text-cocoa">How's it getting to you?</h2>
                  <div className="mt-3 grid grid-cols-2 gap-2.5">
                    {(
                      [
                        { m: "pickup", label: "Store pickup", sub: "14 Butter Lane", Icon: IconStore },
                        { m: "delivery", label: "Local delivery", sub: "8 postcodes", Icon: IconBike },
                      ] as const
                    ).map(({ m, label, sub, Icon }) => (
                      <button
                        type="button"
                        key={m}
                        onClick={() => { o.setMode(m); setSlot(""); }}
                        aria-pressed={o.mode === m}
                        className={`flex items-center gap-3 rounded-2xl border-[3px] p-3.5 text-left transition-all ${
                          o.mode === m ? "border-caramel bg-vanilla/70" : "border-sand bg-creamlite hover:border-caramel/60"
                        }`}
                      >
                        <Icon className={`h-6 w-6 shrink-0 ${o.mode === m ? "text-caramel-deep" : "text-cocoa-soft"}`} />
                        <span>
                          <span className="font-display block font-semibold leading-tight text-cocoa">{label}</span>
                          <span className="text-xs font-bold text-cocoa-soft">{sub}</span>
                        </span>
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <p className="font-display mb-2 text-sm font-semibold text-cocoa">
                    {o.mode === "pickup" ? "Pickup time" : "Delivery window"} <span className="text-berry">*</span>
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {(o.mode === "pickup" ? pickupSlots : deliverySlots).map((s) => (
                      <button
                        type="button"
                        key={s}
                        onClick={() => setSlot(s)}
                        className={`rounded-full border-2 px-4 py-2.5 font-display text-sm font-semibold transition-all ${
                          slot === s ? "border-cocoa bg-cocoa text-creamlite" : "border-sand bg-creamlite text-cocoa-soft hover:border-caramel hover:text-cocoa"
                        }`}
                        aria-pressed={slot === s}
                      >
                        {s}
                      </button>
                    ))}
                  </div>
                  {errors.slot && <p className="mt-2 text-xs font-extrabold text-berry">{errors.slot}</p>}
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="font-display mb-1.5 block text-sm font-semibold text-cocoa" htmlFor="co-name">Name <span className="text-berry">*</span></label>
                    <input id="co-name" className="input" value={name} onChange={(e) => setName(e.target.value)} placeholder="Sam Butterworth" autoComplete="name" />
                    {errors.name && <p className="mt-1.5 text-xs font-extrabold text-berry">{errors.name}</p>}
                  </div>
                  <div>
                    <label className="font-display mb-1.5 block text-sm font-semibold text-cocoa" htmlFor="co-phone">Phone <span className="text-berry">*</span></label>
                    <input id="co-phone" className="input" value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="07XXX XXXXXX" inputMode="tel" autoComplete="tel" />
                    {errors.phone && <p className="mt-1.5 text-xs font-extrabold text-berry">{errors.phone}</p>}
                  </div>
                </div>

                {o.mode === "delivery" && (
                  <div className="grid gap-4 rounded-2xl border-2 border-sand bg-cream/70 p-4 sm:grid-cols-[1fr_9rem]">
                    <div>
                      <label className="font-display mb-1.5 block text-sm font-semibold text-cocoa" htmlFor="co-addr">Delivery address <span className="text-berry">*</span></label>
                      <input id="co-addr" className="input" value={address} onChange={(e) => setAddress(e.target.value)} placeholder="Flat 3, 22 Regent's Park Road" autoComplete="street-address" />
                      {errors.address && <p className="mt-1.5 text-xs font-extrabold text-berry">{errors.address}</p>}
                    </div>
                    <div>
                      <label className="font-display mb-1.5 block text-sm font-semibold text-cocoa" htmlFor="co-pc">Postcode <span className="text-berry">*</span></label>
                      <input id="co-pc" className="input uppercase tracking-widest" value={postcode} onChange={(e) => setPostcode(e.target.value.toUpperCase())} placeholder="NW1 8QS" autoComplete="postal-code" />
                      {errors.postcode && <p className="mt-1.5 text-xs font-extrabold text-berry">{errors.postcode}</p>}
                      {postcode && zone && !errors.postcode && (
                        <p className="mt-1.5 flex items-center gap-1 text-xs font-extrabold text-pistachio"><IconCheck className="h-3.5 w-3.5" /> {zone.area} · {zone.eta}</p>
                      )}
                    </div>
                  </div>
                )}

                <button type="submit" className="btn btn-cocoa w-full text-base sm:w-auto sm:px-10">
                  Continue to payment <IconArrow className="h-4 w-4" />
                </button>
              </form>
            </Reveal>
          )}

          {step === 2 && (
            <Reveal key="s2">
              <form className="card space-y-5 p-6 sm:p-8" onSubmit={pay}>
                <div className="flex items-center justify-between">
                  <h2 className="font-display text-xl font-semibold text-cocoa">Pay securely</h2>
                  <button type="button" onClick={() => setStep(1)} className="text-sm font-extrabold text-caramel-deep underline decoration-2 underline-offset-4 hover:text-cocoa">
                    ← back to details
                  </button>
                </div>

                <p className="flex items-center gap-2 rounded-xl border-2 border-pistachio/50 bg-pistachio/10 px-4 py-3 text-xs font-extrabold text-cocoa">
                  <IconShield className="h-5 w-5 shrink-0 text-pistachio" />
                  Demo checkout — no real payment is taken. Your card details never leave this page.
                </p>

                <div>
                  <label className="font-display mb-1.5 block text-sm font-semibold text-cocoa" htmlFor="co-card">Card number <span className="text-berry">*</span></label>
                  <div className="relative">
                    <input id="co-card" className="input pr-12 font-display tracking-wider" value={card} onChange={(e) => setCard(fmtCard(e.target.value))} placeholder="4242 4242 4242 4242" inputMode="numeric" autoComplete="cc-number" />
                    <IconCard className="absolute right-4 top-1/2 h-6 w-6 -translate-y-1/2 text-cocoa-soft/60" />
                  </div>
                  {errors.card && <p className="mt-1.5 text-xs font-extrabold text-berry">{errors.card}</p>}
                </div>

                <div className="grid gap-4 sm:grid-cols-3">
                  <div>
                    <label className="font-display mb-1.5 block text-sm font-semibold text-cocoa" htmlFor="co-exp">Expiry <span className="text-berry">*</span></label>
                    <input id="co-exp" className="input font-display" value={exp} onChange={(e) => setExp(fmtExp(e.target.value))} placeholder="MM/YY" inputMode="numeric" autoComplete="cc-exp" />
                    {errors.exp && <p className="mt-1.5 text-xs font-extrabold text-berry">{errors.exp}</p>}
                  </div>
                  <div>
                    <label className="font-display mb-1.5 block text-sm font-semibold text-cocoa" htmlFor="co-cvc">CVC <span className="text-berry">*</span></label>
                    <input id="co-cvc" className="input font-display" value={cvc} onChange={(e) => setCvc(e.target.value.replace(/\D/g, "").slice(0, 4))} placeholder="123" inputMode="numeric" autoComplete="cc-csc" />
                    {errors.cvc && <p className="mt-1.5 text-xs font-extrabold text-berry">{errors.cvc}</p>}
                  </div>
                  <div>
                    <label className="font-display mb-1.5 block text-sm font-semibold text-cocoa" htmlFor="co-cname">Name on card <span className="text-berry">*</span></label>
                    <input id="co-cname" className="input" value={cardName} onChange={(e) => setCardName(e.target.value)} placeholder="S. Butterworth" autoComplete="cc-name" />
                    {errors.cardName && <p className="mt-1.5 text-xs font-extrabold text-berry">{errors.cardName}</p>}
                  </div>
                </div>

                <div className="flex flex-col-reverse gap-3 border-t-2 border-dashed border-sand pt-5 sm:flex-row sm:items-center sm:justify-between">
                  <p className="text-sm font-bold text-cocoa-soft">
                    {o.mode === "pickup" ? <>Pickup {slot} · {BAKERY.line1}</> : <>Delivering {slot} · {zone?.area ?? postcode}</>}
                  </p>
                  <button type="submit" className="btn btn-caramel px-10 text-base" disabled={paying}>
                    {paying ? (
                      <>
                        <span className="dot-pulse inline-block h-2.5 w-2.5 rounded-full bg-creamlite" /> Warming the till…
                      </>
                    ) : (
                      <>Pay {fmt(total)} securely <IconShield className="h-5 w-5" /></>
                    )}
                  </button>
                </div>
              </form>
            </Reveal>
          )}

          {step === 3 && placed && (
            <Reveal key="s3">
              <div className="card pop-in p-8 text-center sm:p-10">
                <span className="mx-auto grid h-20 w-20 place-items-center rounded-full bg-pistachio text-creamlite">
                  <IconCheck className="h-10 w-10" />
                </span>
                <h2 className="font-display mt-5 text-3xl font-semibold text-cocoa">Order {placed.code} confirmed</h2>
                <p className="mx-auto mt-2 max-w-md text-[1rem] font-semibold text-cocoa-soft">
                  Thanks {placed.name}! {placed.mode === "pickup"
                    ? <>We'll text you when it leaves the fryer — collect from the green hatch at {BAKERY.line1}, <strong className="text-cocoa">{placed.slot}</strong>.</>
                    : <>Gerald's little brother (the bike) leaves with your box for the <strong className="text-cocoa">{placed.slot}</strong> window. To {placed.address}.</>}
                </p>
                <div className="mx-auto mt-6 max-w-sm rounded-2xl border-2 border-sand bg-cream/70 p-4 text-left">
                  <div className="flex justify-between text-sm font-bold text-cocoa-soft">
                    <span>Paid</span><span className="text-cocoa">{fmt(placed.total)}</span>
                  </div>
                  <div className="mt-1 flex justify-between text-sm font-bold text-cocoa-soft">
                    <span>Receipt</span><span className="text-cocoa">sent by text & email</span>
                  </div>
                </div>
                <div className="mt-7 flex flex-wrap justify-center gap-3">
                  <a href="#/" className="btn btn-cocoa">Back to the bakery</a>
                  <a href="#/menu" className="btn btn-outline">Order more (obviously)</a>
                </div>
              </div>
            </Reveal>
          )}
        </div>

        {/* ---------- summary rail ---------- */}
        {step < 3 && (
          <aside className="lg:sticky lg:top-24 lg:self-start">
            <Reveal delay={120}>
              <div className="card p-6">
                <h2 className="font-display text-lg font-semibold text-cocoa">Your box</h2>
                <ul className="mt-4 space-y-3">
                  {o.lines.map((l) => (
                    <li key={l.key} className="flex items-center gap-3">
                      {l.glaze ? (
                        <Cronut glaze={l.glaze} filling={l.filling ?? "#F2CE6E"} sprinkles={l.sprinkles ?? ["#FFF3DC"]} size={40} shadow={false} />
                      ) : (
                        <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-vanilla"><IconBox className="h-5 w-5 text-pastry" /></span>
                      )}
                      <span className="min-w-0 flex-1">
                        <span className="font-display block truncate text-sm font-semibold text-cocoa">{l.name}</span>
                        <span className="text-xs font-bold text-cocoa-soft">× {l.qty}</span>
                      </span>
                      <span className="text-sm font-extrabold tabular-nums text-cocoa">{fmt(l.price * l.qty)}</span>
                    </li>
                  ))}
                </ul>
                <dl className="mt-4 space-y-1.5 border-t-2 border-dashed border-sand pt-4 text-sm font-bold text-cocoa-soft">
                  <div className="flex justify-between"><dt>Subtotal</dt><dd className="tabular-nums text-cocoa">{fmt(o.subtotal)}</dd></div>
                  {o.mode === "delivery" && (
                    <div className="flex justify-between">
                      <dt>Delivery {zone && `· ${zone.outward}`}</dt>
                      <dd className="tabular-nums text-cocoa">{zone ? (fee === 0 ? "Free" : fmt(fee)) : "—"}</dd>
                    </div>
                  )}
                  <div className="flex justify-between pt-1 text-base font-extrabold text-cocoa"><dt>Total</dt><dd className="tabular-nums">{fmt(total)}</dd></div>
                </dl>
                <p className="mt-4 flex items-start gap-2 text-xs font-bold leading-relaxed text-cocoa-soft/80">
                  <Sparkle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-caramel" />
                  Boxes are packed in kraft with wax paper. Cronuts are best within 6 hours — though let's be honest.
                </p>
              </div>
            </Reveal>
          </aside>
        )}
      </div>
    </div>
  );
}
