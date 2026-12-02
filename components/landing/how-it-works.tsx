"use client";

import { useEffect, useRef, useState } from "react";
import { Eye, ScanSearch, MousePointerClick, CheckCircle2, HandHelping } from "lucide-react";
import { STEPS } from "@/lib/content";
import { Reveal, SectionHeading, useInView } from "./primitives";

const ICONS = [Eye, ScanSearch, MousePointerClick, CheckCircle2, HandHelping];
const STEP_MS = 4200;

export function HowItWorks() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const visible = useInView(ref);

  // Auto-advance through the steps while the section is on screen.
  useEffect(() => {
    if (!visible || paused) return;
    const t = setTimeout(() => setActive((a) => (a + 1) % STEPS.length), STEP_MS);
    return () => clearTimeout(t);
  }, [active, visible, paused]);

  const step = STEPS[active];
  const Icon = ICONS[active];

  return (
    <section id="how-it-works" className="panel scroll-mt-24 py-24 md:py-32">
      <div className="container-x">
        <SectionHeading
          label="How it works"
          title={
            <>
              From a glance <span className="accent">to a glass</span> of water.
            </>
          }
          lead="The user never steers a single joint. They choose what they want — EyeServe works out how to get it."
        />

        {/* Timeline */}
        <div ref={ref} onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
          <Reveal className="mt-16">
            <ol className="relative grid grid-cols-5 gap-2" role="tablist" aria-label="Steps">
              <span className="absolute top-[7px] right-[10%] left-[10%] h-[2px] bg-line" />
              <span
                className="absolute top-[7px] left-[10%] h-[2px] bg-sky transition-[width] duration-700"
                style={{ width: `${(active / (STEPS.length - 1)) * 80}%` }}
              />
              {STEPS.map((s, i) => {
                const on = i === active;
                const past = i < active;
                return (
                  <li key={s.key} className="relative flex flex-col items-center text-center">
                    <button
                      type="button"
                      role="tab"
                      aria-selected={on}
                      onClick={() => setActive(i)}
                      className="group flex flex-col items-center"
                    >
                      <span
                        className={`relative z-10 h-4 w-4 rounded-full border-2 transition-all duration-500 ${
                          on ? "scale-125 border-sky bg-lime" : past ? "border-sky bg-sky" : "border-line-strong bg-surface"
                        }`}
                      />
                      <span className="mt-4 font-mono text-[10px] tracking-[0.2em] text-blue uppercase">Step 0{i + 1}</span>
                      <span
                        className={`mt-1 font-display text-xl font-black uppercase transition-colors md:text-3xl ${
                          on ? "text-navy" : "text-navy/35 group-hover:text-navy/70"
                        }`}
                      >
                        {s.title}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ol>
          </Reveal>

          {/* Active step */}
          <Reveal delay={120} className="mt-12">
            <div className="relative grid overflow-hidden rounded-[24px] border border-line bg-surface-2 md:grid-cols-12">
              <div className="relative p-8 md:col-span-7 md:p-12">
                <div key={active} className="animate-[rise_0.6s_ease-out]">
                  <div className="flex items-center gap-3">
                    <span className="rounded-full bg-surface px-3 py-1 font-mono text-[11px] text-navy">
                      0{active + 1} / 05
                    </span>
                    <span className="rounded-full bg-lime/70 px-3 py-1 font-mono text-[11px] text-lime-ink">{step.detail}</span>
                  </div>
                  <h3 className="display mt-6 text-6xl md:text-8xl">{step.title}</h3>
                  <p className="mt-4 max-w-lg text-lg leading-relaxed text-muted">{step.body}</p>
                </div>
                <div className="absolute right-0 bottom-0 left-0 h-1 bg-line">
                  <span
                    key={`${active}-${paused}`}
                    className="block h-full bg-sky"
                    style={{ width: paused ? "100%" : undefined, animation: paused ? undefined : `grow ${STEP_MS}ms linear forwards` }}
                  />
                </div>
              </div>
              <div className="relative hidden min-h-[320px] items-center justify-center overflow-hidden bg-[linear-gradient(160deg,var(--hero-from),var(--hero-mid)_60%,var(--hero-to))] md:col-span-5 md:flex">
                <div className="bg-grid absolute inset-0 opacity-40 [--navy:#fff]" />
                <div key={`i-${active}`} className="relative grid h-40 w-40 animate-[rise_0.6s_ease-out] place-items-center rounded-full border border-white/30 bg-white/10 backdrop-blur">
                  <span className="animate-ping-soft absolute inset-6 rounded-full bg-lime/40" />
                  <Icon className="relative h-16 w-16 text-white" strokeWidth={1.3} />
                </div>
              </div>
            </div>
          </Reveal>
        </div>

        <Reveal className="mt-8">
          <p className="text-center text-[15px] text-muted">
            Eyes getting tired? EyeServe switches by itself to <span className="font-semibold text-navy">blink scanning</span>{" "}
            — tiles light up one by one and a single long blink picks the lit one.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
