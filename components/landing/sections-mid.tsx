import {
  BatteryMedium,
  BellRing,
  Crosshair,
  Eye,
  Languages,
  RefreshCw,
  ShieldCheck,
  OctagonX,
  Undo2,
  HeartPulse,
  Ruler,
  Webcam,
  Cpu,
  CircuitBoard,
  Bot,
  ArrowRight,
} from "lucide-react";
import { ARCH, FEATURES, SAFETY } from "@/lib/content";
import { Overline, Reveal, SectionHeading } from "./primitives";

const FEATURE_ICONS = {
  eye: Eye,
  refresh: RefreshCw,
  battery: BatteryMedium,
  crosshair: Crosshair,
  languages: Languages,
  bell: BellRing,
} as const;

export function Features() {
  return (
    <section id="features" className="relative py-24 md:py-32">
      <div className="container-x">
        <SectionHeading
          label="Capabilities"
          title={
            <>
              An ordinary webcam, <span className="accent">made dependable.</span>
            </>
          }
          lead="A normal webcam is not an eye tracker. EyeServe never asks it for an exact point — only left, centre or right — and then removes its weak points one by one."
        />

        <div className="mt-14 grid gap-4 md:grid-cols-3">
          {FEATURES.map((f, i) => {
            const Icon = FEATURE_ICONS[f.icon];
            const full = f.size === "xl";
            const big = f.size === "lg";
            const navy = i === 0;
            return (
              <Reveal
                key={f.title}
                delay={(i % 3) * 90}
                className={`card-hover group relative overflow-hidden rounded-[24px] border p-7 md:p-8 ${
                  full ? "md:col-span-3" : big ? "md:col-span-2" : ""
                } ${navy ? "border-transparent bg-[#192752] text-white dark:bg-surface-2" : "border-line bg-surface"}`}
              >
                {navy && <div className="pointer-events-none absolute -top-24 -right-16 h-72 w-72 rounded-full bg-[#3f97d6]/40 blur-3xl" />}
                <div className={full ? "relative md:flex md:items-center md:justify-between md:gap-10" : "relative"}>
                  <div>
                    <span
                      className={`grid h-12 w-12 place-items-center rounded-full ${
                        navy ? "bg-lime text-lime-ink" : "bg-surface-2 text-blue"
                      }`}
                    >
                      <Icon className="h-5 w-5" strokeWidth={1.8} />
                    </span>
                    <h3 className={`mt-6 font-display text-3xl font-black uppercase ${navy ? "text-white" : "text-navy"}`}>
                      {f.title}
                    </h3>
                    <p className={`mt-2 max-w-xl leading-relaxed ${navy ? "text-white/75" : "text-muted"}`}>{f.body}</p>
                  </div>
                  {f.icon === "eye" && <ConfidenceSpark />}
                  {f.icon === "bell" && (
                    <div className="mt-6 inline-flex shrink-0 items-center gap-2 rounded-full bg-lime px-4 py-2 text-sm font-semibold text-lime-ink md:mt-0">
                      <BellRing className="h-4 w-4" /> আমার সাহায্য প্রয়োজন · “I need help”
                    </div>
                  )}
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/** Decorative chart: confidence rising over frames until it crosses the 95% gate. */
function ConfidenceSpark() {
  return (
    <svg viewBox="0 0 400 80" className="relative mt-6 h-20 w-full max-w-xl" aria-hidden="true">
      <line x1="0" y1="14" x2="400" y2="14" stroke="#d9f34a" strokeDasharray="4 6" strokeWidth="1" opacity="0.8" />
      <text x="400" y="9" textAnchor="end" fill="#d9f34a" fontSize="10" fontFamily="ui-monospace, monospace">
        95% gate
      </text>
      <path
        d="M0 72 C40 70 60 64 90 58 S140 52 170 44 S220 38 250 28 S310 18 340 13 L400 11"
        fill="none"
        stroke="#8cc3ec"
        strokeWidth="2"
        className="animate-dash"
      />
      <circle cx="340" cy="13" r="5" fill="#d9f34a" />
    </svg>
  );
}

const SAFETY_ICONS = [Ruler, Undo2, OctagonX, HeartPulse];

export function Safety() {
  return (
    <section id="safety" className="panel relative scroll-mt-24 overflow-hidden bg-[linear-gradient(135deg,var(--surface)_0%,color-mix(in_oklab,var(--sky)_8%,var(--surface))_55%,color-mix(in_oklab,var(--sky)_18%,var(--surface))_100%)] py-24 md:py-32">
      <div className="container-x relative">
        <div className="grid items-center gap-14 lg:grid-cols-2">
          <div>
            <Overline>Safety by design</Overline>
            <Reveal>
              <h2 className="display mt-5 text-6xl md:text-8xl">
                <span className="bg-gradient-to-b from-sky to-blue bg-clip-text text-transparent">Caution</span>
                <br />
                near the face<span className="dot" />
              </h2>
              <p className="mt-6 max-w-lg text-lg leading-relaxed text-muted">
                A wrong selection on a robot is a wrong physical action. So looking alone never moves the arm, and several
                independent layers can stop it.
              </p>
              <div className="mt-7 inline-flex items-center gap-2 rounded-full border border-line bg-surface px-4 py-2 text-sm text-navy">
                <ShieldCheck className="h-4 w-4 text-blue" />
                Tested only with consenting healthy volunteers — no clinical claims.
              </div>
            </Reveal>
          </div>

          <Reveal delay={150}>
            <SafetyRings />
          </Reveal>
        </div>

        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {SAFETY.map((s, i) => {
            const Icon = SAFETY_ICONS[i];
            return (
              <Reveal key={s.title} delay={i * 90} className="card card-hover p-6">
                <span className="grid h-11 w-11 place-items-center rounded-full bg-surface-2 text-blue">
                  <Icon className="h-5 w-5" strokeWidth={1.8} />
                </span>
                <h3 className="mt-5 font-display text-2xl font-black text-navy uppercase">{s.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-muted">{s.body}</p>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/** Concentric safety zones around the user's face. */
function SafetyRings() {
  return (
    <div className="relative mx-auto aspect-square w-full max-w-[440px]">
      {[1, 0.72, 0.46].map((s, i) => (
        <div
          key={s}
          className="absolute inset-0 m-auto rounded-full border"
          style={{
            width: `${s * 100}%`,
            height: `${s * 100}%`,
            borderColor: i === 2 ? "var(--sky)" : "var(--line-strong)",
            borderStyle: i === 0 ? "dashed" : "solid",
            background: i === 2 ? "radial-gradient(closest-side, color-mix(in oklab, var(--lime) 35%, transparent), transparent)" : undefined,
          }}
        />
      ))}
      <div className="animate-orbit absolute inset-0">
        <span className="absolute top-0 left-1/2 h-3 w-3 -translate-x-1/2 rounded-full bg-sky shadow-[0_0_16px_4px_rgba(63,151,214,0.5)]" />
      </div>
      <div className="absolute inset-0 m-auto grid h-[26%] w-[26%] place-items-center rounded-full bg-[#192752] shadow-xl">
        <Eye className="h-1/2 w-1/2 text-lime" strokeWidth={1.4} />
      </div>
      <RingLabel className="top-[6%] right-[2%]">Waiting point</RingLabel>
      <RingLabel className="top-[22%] left-[0%]">Approach zone</RingLabel>
      <RingLabel className="right-[6%] bottom-[22%]" strong>
        10 cm · no entry
      </RingLabel>
    </div>
  );
}

function RingLabel({ children, className, strong = false }: { children: React.ReactNode; className: string; strong?: boolean }) {
  return (
    <span
      className={`absolute rounded-full px-3 py-1 font-mono text-[11px] shadow-sm ${
        strong ? "bg-lime text-lime-ink" : "border border-line bg-surface text-navy"
      } ${className}`}
    >
      {children}
    </span>
  );
}

const ARCH_ICONS = [Webcam, Cpu, CircuitBoard, Bot];

export function Architecture() {
  return (
    <section id="technology" className="relative scroll-mt-24 py-24 md:py-32">
      <div className="container-x">
        <SectionHeading
          label="Technology"
          center
          title={
            <>
              Smart where it matters, <span className="accent">simple elsewhere.</span>
            </>
          }
          lead="All intelligence runs on an ordinary laptop. The microcontroller only moves motors and reports sensors — and freezes the arm if the laptop goes quiet."
        />

        <ol className="relative mt-16 grid gap-4 lg:grid-cols-4">
          {ARCH.map((a, i) => {
            const Icon = ARCH_ICONS[i];
            return (
              <Reveal as="li" key={a.title} delay={i * 120} className="card card-hover relative p-6">
                <div className="flex items-center justify-between">
                  <span className="grid h-12 w-12 place-items-center rounded-full bg-[#192752] text-lime dark:bg-surface-2">
                    <Icon className="h-5 w-5" strokeWidth={1.7} />
                  </span>
                  <span className="rounded-full bg-surface-2 px-3 py-1 font-mono text-[10px] tracking-widest text-blue uppercase">
                    {a.tag}
                  </span>
                </div>
                <span className="mt-6 block font-mono text-[10px] tracking-[0.2em] text-faint uppercase">Layer 0{i + 1}</span>
                <h3 className="mt-1 font-display text-3xl font-black text-navy uppercase">{a.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-muted">{a.sub}</p>
                {i < ARCH.length - 1 && (
                  <span className="absolute top-1/2 -right-4 z-10 hidden h-8 w-8 -translate-y-1/2 place-items-center rounded-full border border-line bg-lime text-lime-ink lg:grid">
                    <ArrowRight className="h-4 w-4" />
                  </span>
                )}
              </Reveal>
            );
          })}
        </ol>

        <Reveal className="mt-4">
          <div className="grid gap-px overflow-hidden rounded-[24px] border border-line bg-line md:grid-cols-3">
            {[
              ["Rough → precise", "Taught poses bring the arm close; the gripper camera guides the last few centimetres."],
              ["Learns each spot", "The correction needed at each table position is remembered, so the next pick starts closer."],
              ["Gentle grip", "Laser ranging says when to close, an IMU keeps the gripper level, current sensing stops over-squeezing."],
            ].map(([t, b]) => (
              <div key={t} className="bg-surface p-6 md:p-7">
                <h3 className="font-display text-2xl font-black text-blue uppercase">{t}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-muted">{b}</p>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
