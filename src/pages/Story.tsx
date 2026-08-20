import { Reveal, SectionHead, Sparkle } from "../ui";
import { IMG } from "../images";

const DAYS = [
  {
    n: "01",
    title: "Day one — the détrempe",
    copy: "Flour, milk, a little sugar, a lot of rest. The dough sleeps overnight in the cold room and wakes up stretchy, calm and ready to be folded.",
  },
  {
    n: "02",
    title: "Day two — the butter book",
    copy: "A slab of 84% French butter gets beaten into a perfect square, wrapped in the dough, and folded like a letter. Three folds, three rests. The layers start keeping score.",
  },
  {
    n: "03",
    title: "Day three — 48 layers & the fry",
    copy: "Final fold, cut into rings, a long warm proof, then ninety seconds in the fryer per side. Croissant heart, doughnut soul, and a crackle you can hear across the shop.",
  },
];

const CALLUPS = [
  { title: "Shatter shell", copy: "Caramelised in the fry, glazed while warm", top: "18%", left: "58%" },
  { title: "Honeycomb crumb", copy: "48 open, buttery layers", top: "48%", left: "62%" },
  { title: "Custard core", copy: "Piped in after frying, never before", top: "76%", left: "56%" },
];

const PROMISES = [
  { t: "84% French butter, always", d: "It's the whole secret. There is no other secret." },
  { t: "Frying oil changed daily", d: "First tray tastes like the last tray. That's the point." },
  { t: "Nothing sees a freezer", d: "Unsold cronuts go to Camden Community Food at 4 pm." },
  { t: "Honest prices", d: "A cronut should cost a pleasant amount. We keep it there." },
];

export default function Story() {
  return (
    <div className="mx-auto max-w-6xl px-4 pt-10 sm:px-6 lg:pt-14">
      {/* opening */}
      <div className="grid items-center gap-10 lg:grid-cols-2">
        <div>
          <SectionHead
            overline="Our story"
            title={["Dough with", "a three-day diary."]}
            lede="Coil & Crumb started in 2019 with a secondhand fryer, a marble slab from a closing deli, and a stubborn belief that Camden deserved a proper morning pastry."
          />
          <Reveal delay={150}>
            <p className="mt-6 max-w-lg text-[1rem] font-semibold leading-relaxed text-cocoa-soft first-letter:float-left first-letter:mr-2 first-letter:font-display first-letter:text-5xl first-letter:font-semibold first-letter:text-caramel-deep">
              We're a small team of five, and we still do everything the slow way. The dough is laminated by hand over three days. The custards are made on a Monday from actual vanilla pods. The fryer holds twenty-four cronuts at a time — never more — because crowding drops the temperature, and sad oil makes sad pastry.
            </p>
          </Reveal>
          <Reveal delay={250}>
            <p className="mt-4 max-w-lg text-[1rem] font-semibold leading-relaxed text-cocoa-soft">
              Most mornings you'll find Mara, our head baker, at the front of the shop with flour on her apron, arguing gently with anyone who tries to skip the queue. She named the fryer Gerald. Gerald has never let us down.
            </p>
          </Reveal>
        </div>
        <Reveal delay={120} className="relative mx-auto w-full max-w-md">
          <div className="overflow-hidden rounded-[2rem] rounded-tl-[7rem] border-[3px] border-cocoa/15 shadow-[0_30px_54px_-28px_rgba(138,90,51,0.55)]">
            <img
              src={IMG.baker}
              alt="Hands folding laminated cronut dough in warm morning light"
              className="aspect-[4/5] w-full object-cover"
              loading="lazy"
            />
          </div>
          <div className="anim-float absolute -bottom-5 -left-4 rounded-2xl border-2 border-sand bg-butter px-5 py-3 shadow-lg sm:-left-8" style={{ ["--tilt" as string]: "-4deg" }}>
            <p className="font-display text-lg font-semibold text-cocoa">est. 2019</p>
            <p className="text-[0.66rem] font-extrabold uppercase tracking-[0.18em] text-pastry">one fryer · five humans</p>
          </div>
        </Reveal>
      </div>

      {/* three days */}
      <section className="pt-24">
        <SectionHead
          overline="The slow part"
          title={["Three days.", "Forty-eight layers.", "Worth it."]}
        />
        <div className="mt-12 space-y-6">
          {DAYS.map((d, i) => (
            <Reveal key={d.n} delay={i * 100}>
              <div className={`card card-hover flex flex-col gap-4 p-7 sm:flex-row sm:items-center sm:gap-8 sm:p-8 ${i % 2 ? "sm:ml-auto sm:w-[88%]" : "sm:w-[88%]"}`}>
                <span className="font-display text-5xl font-semibold text-vanilla sm:text-6xl" style={{ WebkitTextStroke: "2px #C6864A" }}>{d.n}</span>
                <div>
                  <h3 className="font-display text-xl font-semibold text-cocoa sm:text-2xl">{d.title}</h3>
                  <p className="mt-1.5 max-w-2xl text-[0.95rem] font-semibold leading-relaxed text-cocoa-soft">{d.copy}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* anatomy */}
      <section className="pt-24">
        <SectionHead
          overline="Anatomy of a coil"
          title={["What you're actually", "biting into."]}
        />
        <div className="mt-10 grid items-center gap-8 lg:grid-cols-2">
          <Reveal className="relative mx-auto w-full max-w-md">
            <div className="overflow-hidden rounded-[2rem] rounded-tr-[7rem] border-[3px] border-cocoa/15 shadow-[0_30px_54px_-28px_rgba(138,90,51,0.55)]">
              <img
                src={IMG.cutOpen}
                alt="A cronut cut in half showing its open honeycomb layers and custard centre"
                className="aspect-square w-full object-cover"
                loading="lazy"
              />
            </div>
            {CALLUPS.map((c, i) => (
              <div key={c.title} className="anim-float absolute hidden lg:block" style={{ top: c.top, left: c.left, animationDelay: `${i * 0.8}s`, ["--tilt" as string]: "0deg" }}>
                <span className="block rounded-full border-2 border-caramel bg-creamlite px-3.5 py-1.5 font-display text-xs font-semibold text-cocoa shadow-md">
                  {c.title}
                </span>
              </div>
            ))}
          </Reveal>
          <div className="space-y-4">
            {CALLUPS.map((c, i) => (
              <Reveal key={c.title} delay={i * 110}>
                <div className="card card-hover flex items-start gap-4 p-5">
                  <span className="font-display grid h-10 w-10 shrink-0 place-items-center rounded-full bg-vanilla text-sm font-semibold text-caramel-deep">{i + 1}</span>
                  <div>
                    <h3 className="font-display text-lg font-semibold text-cocoa">{c.title}</h3>
                    <p className="text-sm font-semibold text-cocoa-soft">{c.copy}</p>
                  </div>
                </div>
              </Reveal>
            ))}
            <Reveal delay={330}>
              <blockquote className="rounded-2xl border-l-[5px] border-caramel bg-vanilla/60 p-6">
                <p className="font-display text-lg font-medium leading-relaxed text-cocoa">
                  “A good cronut should be a small, buttery event. Not a dessert. An event.”
                </p>
                <footer className="mt-3 text-sm font-extrabold text-caramel-deep">— Mara Osei, head baker & Gerald's keeper</footer>
              </blockquote>
            </Reveal>
          </div>
        </div>
      </section>

      {/* promises */}
      <section className="pt-24">
        <SectionHead
          overline="Small print, big promises"
          title={["The rules of the house."]}
        />
        <div className="mt-10 grid gap-4 sm:grid-cols-2">
          {PROMISES.map((p, i) => (
            <Reveal key={p.t} delay={i * 90}>
              <div className="card card-hover flex items-start gap-4 p-6">
                <Sparkle className="mt-1 h-5 w-5 shrink-0 text-caramel" />
                <div>
                  <h3 className="font-display text-lg font-semibold text-cocoa">{p.t}</h3>
                  <p className="mt-1 text-sm font-semibold leading-relaxed text-cocoa-soft">{p.d}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>
    </div>
  );
}
