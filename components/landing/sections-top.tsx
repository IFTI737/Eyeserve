import { TICKER, STATS, COST_COMPARISON, PROBLEMS } from "@/lib/content";
import { CountUp, Overline, Reveal, SectionHeading, NavyButton } from "./primitives";
import { CostBars } from "./cost-bars";
import { RobotArm } from "./robot-arm";

export function Ticker() {
  const items = [...TICKER, ...TICKER];
  return (
    <section aria-label="Technology used" className="py-8">
      <div className="marquee-mask overflow-hidden">
        <ul className="animate-marquee flex w-max gap-10 pr-10">
          {items.map((t, i) => (
            <li key={i} className="flex items-center gap-10 font-display text-2xl font-extrabold tracking-wide whitespace-nowrap text-navy/35 uppercase">
              {t}
              <span className="inline-block h-2 w-2 bg-lime" />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/** Project snapshot: the arm on one side, key numbers on the other. */
export function Snapshot() {
  return (
    <section aria-label="Project snapshot" className="py-6 md:py-10">
      <div className="container-x grid gap-4 lg:grid-cols-12">
        <Reveal className="card relative overflow-hidden p-6 lg:col-span-5">
          <div className="bg-grid pointer-events-none absolute inset-0 opacity-60" />
          <div className="relative flex items-center justify-between">
            <div className="flex items-center gap-3">
              <span className="grid h-9 w-9 place-items-center rounded-full bg-lime">
                <span className="h-3 w-3 rounded-full border-2 border-lime-ink" />
              </span>
              <div>
                <div className="font-semibold text-navy">Project snapshot</div>
                <div className="text-xs text-muted">6-DOF arm · camera-guided</div>
              </div>
            </div>
            <span className="rounded-full bg-surface-2 px-3 py-1 font-mono text-[11px] text-navy">Est. 2026</span>
          </div>
          <RobotArm className="animate-float relative mx-auto mt-4 w-full max-w-[400px]" />
        </Reveal>

        <div className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
          {STATS.map((s, i) => (
            <Reveal key={s.label} delay={i * 90} className="card card-hover flex flex-col justify-between p-6">
              <span className="font-mono text-[11px] tracking-[0.16em] text-faint uppercase">{s.label}</span>
              <div className="mt-6">
                <div className="font-display text-5xl leading-none font-black whitespace-nowrap text-navy md:text-6xl">
                  {"display" in s ? (
                    <span>{s.display}</span>
                  ) : (
                    <>
                      {s.prefix && <span className="text-blue">{s.prefix}</span>}
                      <CountUp to={s.value} />
                      <span className="text-blue">{s.suffix}</span>
                    </>
                  )}
                </div>
                <div className="mt-2 text-sm text-muted">{s.note}</div>
              </div>
            </Reveal>
          ))}
          <p className="text-right font-mono sm:col-span-2 text-[11px] text-faint">Design targets from the project proposal</p>
        </div>
      </div>
    </section>
  );
}

export function Problem() {
  return (
    <section id="problem" className="relative py-24 md:py-32">
      <div className="container-x">
        <SectionHeading
          label="The problem"
          title={
            <>
              A glass of water <br className="hidden md:block" />
              <span className="accent">shouldn&apos;t need</span> another person.
            </>
          }
          lead="People with high spinal cord injury, ALS or a severe stroke often can't move their arms — but they can still move their eyes. Today, every sip of water or dose of medicine ties a family member to the bedside."
          action={<NavyButton href="#how-it-works">Our answer</NavyButton>}
        />

        <div className="mt-14 grid gap-4 lg:grid-cols-12">
          <ul className="grid gap-4 lg:col-span-6">
            {PROBLEMS.map((p, i) => (
              <Reveal as="li" key={p.title} delay={i * 100} className="card card-hover flex gap-5 p-6">
                <span className="font-display text-4xl leading-none font-black text-blue/40">0{i + 1}</span>
                <div>
                  <h3 className="font-display text-2xl font-extrabold tracking-wide text-navy uppercase">{p.title}</h3>
                  <p className="mt-1.5 text-[15px] leading-relaxed text-muted">{p.body}</p>
                </div>
              </Reveal>
            ))}
          </ul>

          <Reveal delay={150} className="lg:col-span-6">
            <div className="relative h-full overflow-hidden rounded-[24px] bg-[#192752] p-7 text-white md:p-9 dark:bg-surface-2">
              <div className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-[#3f97d6]/40 blur-3xl" />
              <Overline className="!text-lime [&>span]:!bg-lime/60">Price of independence</Overline>
              <h3 className="relative mt-4 font-display text-4xl font-black text-white uppercase">Assistive arms, compared</h3>
              <CostBars items={COST_COMPARISON} />
              <p className="relative mt-7 border-t border-white/15 pt-5 text-sm leading-relaxed text-white/75">
                EyeServe swaps research-grade hardware for an ordinary webcam, hobby servos and parts sold in Dhaka — about{" "}
                <span className="font-semibold text-lime">175× cheaper</span> than a commercial arm.
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
