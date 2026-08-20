import { useEffect } from "react";
import { useOrder } from "./store";
import { fmt, BAKERY } from "./data";
import Cronut from "./CronutSVG";
import {
  BakeTimer,
  IconBag,
  IconBike,
  IconBox,
  IconHome,
  IconBook,
  IconPin,
  IconMail,
  IconMinus,
  IconPhone,
  IconPlus,
  IconStore,
  IconTrash,
  IconX,
  Sparkle,
} from "./ui";

export function Logo() {
  return (
    <a href="#/" className="group flex items-center gap-2.5" aria-label="Coil & Crumb — home">
      <svg viewBox="0 0 48 48" className="h-10 w-10 transition-transform duration-500 group-hover:rotate-[25deg]" aria-hidden="true">
        <circle cx="24" cy="26" r="19" fill="#A2662B" />
        <circle cx="24" cy="24" r="19" fill="#D98E45" />
        <circle cx="24" cy="24" r="12.5" fill="#F5CDC8" />
        <circle cx="24" cy="24" r="6.5" fill="#FBF3E2" />
        <circle cx="17" cy="18" r="1.6" fill="#E89AA4" />
        <circle cx="31" cy="19" r="1.6" fill="#8FA473" />
        <circle cx="26" cy="33" r="1.6" fill="#FFF3DC" />
      </svg>
      <span className="leading-none">
        <span className="font-display block text-xl font-semibold tracking-tight text-cocoa">Coil &amp; Crumb</span>
        <span className="mt-1 block text-[0.62rem] font-extrabold uppercase tracking-[0.28em] text-caramel-deep">cronut bakery · NW1</span>
      </span>
    </a>
  );
}

const LINKS = [
  { href: "#/", route: "home", label: "Home" },
  { href: "#/menu", route: "menu", label: "Menu" },
  { href: "#/story", route: "story", label: "Our Story" },
  { href: "#/find", route: "find", label: "Find Us" },
];

export default function Nav({ route }: { route: string }) {
  const { count, setCartOpen } = useOrder();
  const active = route.split("/")[0] || "home";

  return (
    <header className="sticky top-0 z-40 border-b-2 border-sand/80 bg-cream/90 backdrop-blur-md">
      <div className="mx-auto flex h-[4.4rem] max-w-6xl items-center justify-between gap-3 px-4 sm:px-6">
        <Logo />
        <nav className="hidden items-center gap-1 md:flex" aria-label="Main">
          {LINKS.map((l) => (
            <a
              key={l.route}
              href={l.href}
              className={`font-display rounded-full px-4 py-2 text-[0.95rem] font-medium transition-colors ${
                active === l.route ? "bg-cocoa text-creamlite" : "text-cocoa-soft hover:bg-vanilla hover:text-cocoa"
              }`}
            >
              {l.label}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-2.5">
          <span className="hidden lg:block">
            <BakeTimer compact />
          </span>
          <button
            onClick={() => setCartOpen(true)}
            className="relative flex h-12 items-center gap-2 rounded-full bg-caramel px-4 font-display font-semibold text-creamlite shadow-[0_8px_20px_-10px_rgba(162,102,43,0.7)] transition-transform hover:-translate-y-0.5 active:scale-95"
            aria-label={`Open your box, ${count} item${count === 1 ? "" : "s"}`}
          >
            <IconBag className="h-5 w-5" />
            <span className="hidden sm:inline">My box</span>
            {count > 0 && (
              <span className="absolute -right-1.5 -top-1.5 grid h-6 min-w-6 place-items-center rounded-full border-2 border-cream bg-cocoa px-1 text-xs font-extrabold text-creamlite">
                {count}
              </span>
            )}
          </button>
        </div>
      </div>
    </header>
  );
}

/* ================= mobile tab bar ================= */
export function TabBar({ route }: { route: string }) {
  const { count, setCartOpen } = useOrder();
  const [main, sub] = route.split("/");
  const tabs = [
    { href: "#/", label: "Home", icon: IconHome, on: main === "home" || main === "" },
    { href: "#/menu", label: "Menu", icon: IconStore, on: main === "menu" && sub !== "box" },
    { href: "#/menu/box", label: "Box", icon: IconBox, on: sub === "box" },
    { href: "#/story", label: "Story", icon: IconBook, on: main === "story" },
    { href: "#/find", label: "Find us", icon: IconPin, on: main === "find" },
  ];
  return (
    <nav
      className="fixed inset-x-0 bottom-0 z-40 border-t-2 border-sand bg-creamlite/95 pb-[env(safe-area-inset-bottom)] backdrop-blur-md md:hidden"
      aria-label="Bottom"
    >
      <div className="grid grid-cols-5">
        {tabs.map((t) => (
          <a
            key={t.label}
            href={t.href}
            className={`flex flex-col items-center gap-0.5 py-2.5 text-[0.62rem] font-extrabold uppercase tracking-wide transition-colors ${
              t.on ? "text-caramel-deep" : "text-cocoa-soft/70"
            }`}
            aria-current={t.on ? "page" : undefined}
          >
            <span className={`grid h-8 w-14 place-items-center rounded-full transition-colors ${t.on ? "bg-vanilla" : ""}`}>
              <t.icon className="h-5 w-5" />
            </span>
            {t.label}
          </a>
        ))}
      </div>
      {count > 0 && (
        <button
          onClick={() => setCartOpen(true)}
          className="absolute -top-5 right-3 flex h-11 items-center gap-1.5 rounded-full bg-cocoa px-4 font-display text-sm font-semibold text-creamlite shadow-lg"
        >
          <IconBag className="h-4 w-4" /> {count}
        </button>
      )}
    </nav>
  );
}

/* ================= cart drawer ================= */
export function CartDrawer() {
  const o = useOrder();

  useEffect(() => {
    document.body.style.overflow = o.cartOpen ? "hidden" : "";
    const esc = (e: KeyboardEvent) => e.key === "Escape" && o.setCartOpen(false);
    window.addEventListener("keydown", esc);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", esc);
    };
  }, [o.cartOpen]);

  if (!o.cartOpen) return null;

  const progress =
    o.mode === "delivery" && o.zone ? Math.min(100, (o.subtotal / o.zone.freeOver) * 100) : 0;

  return (
    <div className="fixed inset-0 z-50" role="dialog" aria-modal="true" aria-label="Your box">
      <button
        className="absolute inset-0 bg-cocoa/45 backdrop-blur-[2px]"
        onClick={() => o.setCartOpen(false)}
        aria-label="Close your box"
      />
      <div className="drawer-root absolute inset-x-0 bottom-0 flex max-h-[86vh] flex-col rounded-t-[1.8rem] border-t-2 border-sand bg-cream shadow-2xl sm:inset-y-0 sm:left-auto sm:right-0 sm:h-full sm:max-h-none sm:w-[26rem] sm:rounded-none sm:border-l-2 sm:border-t-0">
        <div className="flex items-center justify-between border-b-2 border-sand/70 px-5 py-4">
          <h2 className="font-display text-xl font-semibold text-cocoa">
            Your box <span className="text-cocoa-soft">· {o.count} item{o.count === 1 ? "" : "s"}</span>
          </h2>
          <button
            onClick={() => o.setCartOpen(false)}
            className="grid h-10 w-10 place-items-center rounded-full border-2 border-sand text-cocoa-soft transition-colors hover:border-cocoa hover:text-cocoa"
            aria-label="Close"
          >
            <IconX className="h-5 w-5" />
          </button>
        </div>

        {/* mode toggle */}
        <div className="grid grid-cols-2 gap-1.5 px-5 pt-4">
          {(
            [
              { m: "pickup", label: "Store pickup", Icon: IconStore },
              { m: "delivery", label: "Local delivery", Icon: IconBike },
            ] as const
          ).map(({ m, label, Icon }) => (
            <button
              key={m}
              onClick={() => o.setMode(m)}
              className={`flex items-center justify-center gap-2 rounded-full border-2 px-3 py-2.5 font-display text-sm font-semibold transition-all ${
                o.mode === m
                  ? "border-cocoa bg-cocoa text-creamlite"
                  : "border-sand bg-creamlite text-cocoa-soft hover:border-caramel"
              }`}
              aria-pressed={o.mode === m}
            >
              <Icon className="h-4 w-4" /> {label}
            </button>
          ))}
        </div>

        {o.mode === "delivery" && o.zone && (
          <div className="mx-5 mt-3 rounded-xl border-2 border-sand bg-creamlite p-3">
            <div className="flex justify-between text-xs font-extrabold text-cocoa-soft">
              <span>
                {o.zone.outward} · {o.zone.area}
              </span>
              <span>{o.subtotal >= o.zone.freeOver ? "Free delivery unlocked ✓" : `Free over ${fmt(o.zone.freeOver)}`}</span>
            </div>
            <div className="mt-2 h-2 overflow-hidden rounded-full bg-vanilla">
              <div className="h-full rounded-full bg-caramel transition-all duration-700" style={{ width: `${progress}%` }} />
            </div>
          </div>
        )}

        <div className="flex-1 overflow-y-auto px-5 py-4">
          {o.lines.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center gap-3 text-center">
              <span className="grid h-20 w-20 place-items-center rounded-full bg-vanilla">
                <IconBox className="h-9 w-9 text-pastry" />
              </span>
              <p className="font-display text-lg font-semibold text-cocoa">Your box is empty</p>
              <p className="max-w-[15rem] text-sm font-semibold text-cocoa-soft">
                Warm cronuts fix that. Build a box of 4 or 6, or add singles from the tray.
              </p>
              <a href="#/menu" onClick={() => o.setCartOpen(false)} className="btn btn-caramel mt-2">
                Browse the tray <Sparkle className="h-4 w-4" />
              </a>
            </div>
          ) : (
            <ul className="space-y-3">
              {o.lines.map((l) => (
                <li key={l.key} className="fade-up flex items-center gap-3 rounded-2xl border-2 border-sand/80 bg-creamlite p-3">
                  {l.glaze ? (
                    <Cronut glaze={l.glaze} filling={l.filling ?? "#F2CE6E"} sprinkles={l.sprinkles ?? ["#FFF3DC"]} size={52} shadow={false} />
                  ) : (
                    <span className="grid h-[52px] w-[52px] shrink-0 place-items-center rounded-full bg-vanilla">
                      <IconBox className="h-6 w-6 text-pastry" />
                    </span>
                  )}
                  <div className="min-w-0 flex-1">
                    <p className="font-display truncate font-semibold text-cocoa">{l.name}</p>
                    {l.detail && <p className="truncate text-xs font-bold text-cocoa-soft">{l.detail}</p>}
                    <p className="mt-0.5 text-sm font-extrabold text-caramel-deep">{fmt(l.price)} each</p>
                  </div>
                  <div className="flex flex-col items-end gap-1.5">
                    <div className="flex items-center gap-1 rounded-full border-2 border-sand bg-cream p-0.5">
                      <button onClick={() => o.changeQty(l.key, -1)} className="grid h-8 w-8 place-items-center rounded-full text-cocoa-soft transition-colors hover:bg-vanilla hover:text-cocoa" aria-label="One less">
                        <IconMinus className="h-4 w-4" />
                      </button>
                      <span className="w-6 text-center text-sm font-extrabold tabular-nums">{l.qty}</span>
                      <button onClick={() => o.changeQty(l.key, 1)} className="grid h-8 w-8 place-items-center rounded-full text-cocoa-soft transition-colors hover:bg-vanilla hover:text-cocoa" aria-label="One more">
                        <IconPlus className="h-4 w-4" />
                      </button>
                    </div>
                    <button onClick={() => o.removeLine(l.key)} className="text-cocoa-soft/70 transition-colors hover:text-berry" aria-label={`Remove ${l.name}`}>
                      <IconTrash className="h-4 w-4" />
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {o.lines.length > 0 && (
          <div className="border-t-2 border-sand/70 bg-creamlite px-5 py-4">
            <dl className="space-y-1 text-sm font-bold text-cocoa-soft">
              <div className="flex justify-between">
                <dt>Subtotal</dt>
                <dd className="tabular-nums text-cocoa">{fmt(o.subtotal)}</dd>
              </div>
              {o.mode === "delivery" && (
                <div className="flex justify-between">
                  <dt>Delivery {o.zone ? `· ${o.zone.outward}` : ""}</dt>
                  <dd className="tabular-nums text-cocoa">{o.zone ? (o.deliveryFee === 0 ? "Free" : fmt(o.deliveryFee)) : "at checkout"}</dd>
                </div>
              )}
              <div className="flex justify-between border-t-2 border-dashed border-sand pt-2 text-base font-extrabold text-cocoa">
                <dt>Total</dt>
                <dd className="tabular-nums">{fmt(o.total)}</dd>
              </div>
            </dl>
            <a href="#/checkout" onClick={() => o.setCartOpen(false)} className="btn btn-cocoa mt-4 w-full text-base">
              Go to checkout <Sparkle className="h-4 w-4 text-butter" />
            </a>
            <p className="mt-2 text-center text-xs font-bold text-cocoa-soft/80">
              {o.mode === "pickup" ? "Pickup at 14 Butter Lane, NW1 · ready ~20 min" : o.zone ? `Warm to your door in ${o.zone.eta}` : "We'll check your postcode at checkout"}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

/* ================= toast ================= */
export function Toast() {
  const { toast } = useOrder();
  if (!toast) return null;
  return (
    <div className="pop-in pointer-events-none fixed inset-x-0 bottom-24 z-[60] flex justify-center px-4 md:bottom-8">
      <p className="flex items-center gap-2 rounded-full border-2 border-sand bg-cocoa px-5 py-3 font-display text-sm font-medium text-creamlite shadow-xl">
        <Sparkle className="h-4 w-4 text-butter" /> {toast}
      </p>
    </div>
  );
}

/* ================= footer ================= */
export function Footer() {
  return (
    <footer className="mt-20 border-t-2 border-cocoa/15 bg-cocoa pb-24 pt-14 text-creamlite md:pb-14">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col gap-10 md:flex-row md:justify-between">
          <div className="max-w-xs">
            <p className="font-display text-3xl font-semibold leading-tight">
              Coil <span className="text-butter">&amp;</span> Crumb
            </p>
            <p className="mt-3 text-sm font-semibold leading-relaxed text-creamlite/70">
              A tiny cronut bakery on Butter Lane. Forty-eight layers, small batches, and glaze that's still wet when you get it.
            </p>
            <p className="mt-4 flex items-center gap-2 text-sm font-bold text-butter">
              <Sparkle className="h-4 w-4" /> Baked with an unreasonable amount of butter
            </p>
          </div>
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3">
            <div>
              <p className="font-display mb-3 text-sm font-semibold uppercase tracking-[0.18em] text-butter">Visit</p>
              <ul className="space-y-2 text-sm font-semibold text-creamlite/80">
                <li className="flex items-start gap-2"><IconPin className="mt-0.5 h-4 w-4 shrink-0 text-caramel" /> {BAKERY.line1}, {BAKERY.line2}</li>
                <li className="flex items-center gap-2"><IconPhone className="h-4 w-4 shrink-0 text-caramel" /> {BAKERY.phone}</li>
                <li className="flex items-center gap-2"><IconMail className="h-4 w-4 shrink-0 text-caramel" /> {BAKERY.email}</li>
              </ul>
            </div>
            <div>
              <p className="font-display mb-3 text-sm font-semibold uppercase tracking-[0.18em] text-butter">Hours</p>
              <ul className="space-y-2 text-sm font-semibold text-creamlite/80">
                <li>Tue – Fri · 7:30 – 16:00</li>
                <li>Saturday · 8:00 – 17:00</li>
                <li>Sunday · 8:00 – 14:00</li>
                <li className="text-caramel">Monday · ovens rest</li>
              </ul>
            </div>
            <div>
              <p className="font-display mb-3 text-sm font-semibold uppercase tracking-[0.18em] text-butter">Explore</p>
              <ul className="space-y-2 text-sm font-semibold">
                <li><a href="#/menu" className="text-creamlite/80 transition-colors hover:text-butter">The tray today</a></li>
                <li><a href="#/menu/box" className="text-creamlite/80 transition-colors hover:text-butter">Build a box</a></li>
                <li><a href="#/story" className="text-creamlite/80 transition-colors hover:text-butter">Our story</a></li>
                <li><a href="#/find" className="text-creamlite/80 transition-colors hover:text-butter">Delivery zones</a></li>
              </ul>
            </div>
          </div>
        </div>
        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-creamlite/15 pt-6 text-xs font-bold text-creamlite/50 sm:flex-row">
          <p>© {new Date().getFullYear()} Coil &amp; Crumb Bakery Ltd. All layers reserved.</p>
          <p>Allergens in every tray: gluten, dairy, egg. Nut &amp; soya in some — check each card.</p>
        </div>
      </div>
    </footer>
  );
}
