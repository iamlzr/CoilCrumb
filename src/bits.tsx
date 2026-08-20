import { FormEvent, useEffect, useRef, useState } from "react";
import { useOrder } from "./store";
import { findZone, fmt, validPostcode, ZONES, Zone } from "./data";
import { IconArrow, IconBike, IconCheck, IconPin, IconStore, IconX, Sparkle } from "./ui";

/* ================= order mode switcher ================= */
export function OrderToggle() {
  const { mode, setMode, ping } = useOrder();
  const opts = [
    { m: "pickup" as const, label: "Store pickup", sub: "Ready in ~20 min", Icon: IconStore },
    { m: "delivery" as const, label: "Local delivery", sub: "Warm to your door", Icon: IconBike },
  ];
  return (
    <div className="inline-flex rounded-full border-2 border-sand bg-creamlite p-1.5 shadow-[0_10px_26px_-18px_rgba(138,90,51,0.5)]" role="tablist" aria-label="Order mode">
      {opts.map(({ m, label, sub, Icon }) => (
        <button
          key={m}
          role="tab"
          aria-selected={mode === m}
          onClick={() => {
            setMode(m);
            ping(m === "pickup" ? "Pickup at Butter Lane — see you soon" : "Delivery mode — check your postcode below");
          }}
          className={`flex items-center gap-2.5 rounded-full px-4 py-2.5 text-left transition-all duration-300 sm:px-6 ${
            mode === m ? "bg-cocoa text-creamlite shadow-md" : "text-cocoa-soft hover:text-cocoa"
          }`}
        >
          <Icon className="h-5 w-5 shrink-0" />
          <span>
            <span className="font-display block text-sm font-semibold leading-tight sm:text-base">{label}</span>
            <span className={`block text-[0.68rem] font-bold ${mode === m ? "text-creamlite/70" : "text-cocoa-soft/70"}`}>{sub}</span>
          </span>
        </button>
      ))}
    </div>
  );
}

/* ================= postcode checker ================= */
type Status =
  | { s: "idle" }
  | { s: "checking" }
  | { s: "invalid" }
  | { s: "outside" }
  | { s: "yes"; zone: Zone };

export function PostcodeChecker({ showZones = true }: { showZones?: boolean }) {
  const { setPostcode, setMode, ping } = useOrder();
  const [value, setValue] = useState("");
  const [status, setStatus] = useState<Status>({ s: "idle" });
  const timer = useRef<number | undefined>(undefined);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  const submit = (e: FormEvent) => {
    e.preventDefault();
    const v = value.trim();
    if (!validPostcode(v)) {
      setStatus({ s: "invalid" });
      return;
    }
    setStatus({ s: "checking" });
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => {
      const zone = findZone(v);
      if (zone) {
        setStatus({ s: "yes", zone });
        setPostcode(v.toUpperCase());
        setMode("delivery");
        ping(`Good news — we deliver to ${zone.outward}`);
      } else {
        setStatus({ s: "outside" });
      }
    }, 750);
  };

  return (
    <div>
      <form onSubmit={submit} className="flex flex-col gap-2.5 sm:flex-row" noValidate>
        <label className="sr-only" htmlFor="postcode">Your postcode</label>
        <input
          id="postcode"
          value={value}
          onChange={(e) => {
            setValue(e.target.value.toUpperCase());
            if (status.s !== "idle") setStatus({ s: "idle" });
          }}
          placeholder="e.g. NW1 8QS"
          inputMode="text"
          autoComplete="postal-code"
          className="input font-display tracking-widest uppercase sm:max-w-[13rem]"
        />
        <button type="submit" className="btn btn-caramel shrink-0" disabled={status.s === "checking"}>
          {status.s === "checking" ? (
            <>
              <span className="dot-pulse inline-block h-2 w-2 rounded-full bg-creamlite" /> Checking the map…
            </>
          ) : (
            <>
              Check my postcode <IconArrow className="h-4 w-4" />
            </>
          )}
        </button>
      </form>

      {status.s === "invalid" && (
        <p className="fade-up mt-3 flex items-center gap-2 rounded-xl border-2 border-berry/40 bg-berry/10 px-4 py-3 text-sm font-bold text-cocoa">
          <IconX className="h-4 w-4 text-berry" /> That doesn't look like a full postcode — try "NW1 8QS".
        </p>
      )}

      {status.s === "outside" && (
        <div className="fade-up mt-3 rounded-xl border-2 border-sand bg-creamlite px-4 py-3 text-sm font-bold text-cocoa-soft">
          <p className="flex items-center gap-2 text-cocoa">
            <IconPin className="h-4 w-4 text-caramel-deep" /> Just outside our riding range for now.
          </p>
          <p className="mt-1.5">
            New lanes open every month — <a href="mailto:hello@coilandcrumb.co.uk?subject=Deliver%20to%20my%20lane" className="text-caramel-deep underline decoration-2 underline-offset-2 hover:text-cocoa">join the waitlist</a>, or swing by for pickup — they travel well in a box.
          </p>
        </div>
      )}

      {status.s === "yes" && (
        <div className="fade-up mt-3 rounded-xl border-2 border-pistachio/60 bg-pistachio/15 px-4 py-3.5">
          <p className="flex items-center gap-2 font-display font-semibold text-cocoa">
            <span className="grid h-6 w-6 place-items-center rounded-full bg-pistachio text-creamlite"><IconCheck className="h-3.5 w-3.5" /></span>
            Yes! We pedal to {status.zone.area} ({status.zone.outward}).
          </p>
          <dl className="mt-2 grid grid-cols-3 gap-2 text-center">
            <div className="rounded-lg bg-creamlite px-2 py-2">
              <dt className="text-[0.62rem] font-extrabold uppercase tracking-wider text-cocoa-soft">Arrives</dt>
              <dd className="font-display text-sm font-semibold text-cocoa">{status.zone.eta}</dd>
            </div>
            <div className="rounded-lg bg-creamlite px-2 py-2">
              <dt className="text-[0.62rem] font-extrabold uppercase tracking-wider text-cocoa-soft">Fee</dt>
              <dd className="font-display text-sm font-semibold text-cocoa">{fmt(status.zone.fee)}</dd>
            </div>
            <div className="rounded-lg bg-creamlite px-2 py-2">
              <dt className="text-[0.62rem] font-extrabold uppercase tracking-wider text-cocoa-soft">Free over</dt>
              <dd className="font-display text-sm font-semibold text-cocoa">{fmt(status.zone.freeOver)}</dd>
            </div>
          </dl>
          <a
            href="#/menu"
            onClick={() => setMode("delivery")}
            className="btn btn-cocoa mt-3 w-full sm:w-auto"
          >
            Order for delivery <IconArrow className="h-4 w-4" />
          </a>
        </div>
      )}

      {showZones && (
        <div className="mt-4 flex flex-wrap gap-1.5">
          {ZONES.map((z) => (
            <span key={z.outward} className="chip border-2 border-sand/80 bg-creamlite text-pastry" title={`${z.area} · ${z.eta}`}>
              {z.outward} <span className="text-cocoa-soft/70">· {z.eta}</span>
            </span>
          ))}
        </div>
      )}

      {status.s === "idle" && (
        <p className="mt-2.5 flex items-center gap-1.5 text-xs font-bold text-cocoa-soft/80">
          <Sparkle className="h-3.5 w-3.5 text-caramel" /> One bike, one insulated box, eight postcodes — for now.
        </p>
      )}
    </div>
  );
}
