import { ArrowUpRight, Check, MapPin } from "lucide-react";
import { IMPACT, ROADMAP, TEAM, NAV_LINKS } from "@/lib/content";
import { LimeButton, Overline, OutlineButton, Pill, Reveal, SectionHeading } from "./primitives";
import { Logo } from "./logo";

export function Impact() {
  return (
    <section id="impact" className="relative scroll-mt-24 py-24 md:py-32">
      <div className="container-x grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <Overline>Who it&apos;s for</Overline>
          <Reveal>
            <h2 className="display mt-5 text-6xl md:text-7xl">
              <span className="bg-gradient-to-b from-sky to-blue bg-clip-text text-transparent">Built in Dhaka</span>
              <br />
              for <span className="whitespace-nowrap">Bangladesh<span className="dot" /></span>
            </h2>
            <p className="mt-6 max-w-md text-lg leading-relaxed text-muted">
              Every part is sold in local electronics markets and can be repaired locally. Voice prompts speak the user&apos;s
              own language.
            </p>
            <blockquote className="mt-8 border-l-2 border-lime pl-5 font-serif text-2xl leading-snug text-navy italic">
              “Independence and dignity, one sip of water at a time.”
            </blockquote>
          </Reveal>
        </div>

        <div className="space-y-4 lg:col-span-7 lg:pt-10">
          {IMPACT.map((it, i) => (
            <Reveal key={it.who} delay={i * 100} className="card card-hover flex gap-6 p-6 md:p-8">
              <span className="font-display text-6xl leading-none font-black text-sky/40">0{i + 1}</span>
              <div>
                <h3 className="font-display text-3xl font-black text-navy uppercase">{it.who}</h3>
                <p className="mt-2 leading-relaxed text-muted">{it.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Roadmap() {
  return (
    <section id="roadmap" className="panel scroll-mt-24 py-24 md:py-28">
      <div className="container-x">
        <SectionHeading
          label="Roadmap"
          title={
            <>
              From prototype <span className="accent">to trials.</span>
            </>
          }
          lead="We buy and build in stages, so no money is spent on precision parts before the basic arm is proven to work."
        />

        <ol className="relative mt-16 grid gap-10 md:grid-cols-4 md:gap-6">
          <span className="pointer-events-none absolute top-[7px] right-0 left-0 hidden h-[2px] bg-line md:block" />
          {ROADMAP.map((r, i) => {
            const done = r.status === "done";
            const now = r.status === "now";
            return (
              <Reveal as="li" key={r.label} delay={i * 110} className="relative">
                <span
                  className={`relative z-10 grid h-4 w-4 place-items-center rounded-full border-2 ${
                    done ? "border-sky bg-sky" : now ? "border-sky bg-lime" : "border-line-strong bg-surface"
                  }`}
                >
                  {now && <span className="animate-ping-soft absolute inset-0 rounded-full bg-lime" />}
                </span>
                <div className="mt-6 flex items-center justify-between gap-2">
                  <span className="font-mono text-[11px] tracking-[0.2em] text-blue uppercase">{r.label}</span>
                  <span
                    className={`rounded-full px-2.5 py-0.5 text-[11px] font-medium ${
                      done ? "bg-surface-2 text-navy" : now ? "bg-lime text-lime-ink" : "bg-surface-2 text-faint"
                    }`}
                  >
                    {done ? (
                      <span className="flex items-center gap-1">
                        <Check className="h-3 w-3" strokeWidth={3} /> Done
                      </span>
                    ) : now ? (
                      "In progress"
                    ) : (
                      "Next"
                    )}
                  </span>
                </div>
                <h3 className="mt-3 font-display text-3xl font-black text-navy uppercase">{r.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-muted">{r.body}</p>
              </Reveal>
            );
          })}
        </ol>
      </div>
    </section>
  );
}

export function Team() {
  return (
    <section id="team" className="relative scroll-mt-24 py-24 md:py-32">
      <div className="container-x">
        <SectionHeading
          label="Team"
          title={
            <>
              Four builders, <span className="accent">one arm.</span>
            </>
          }
          lead="Human Computer Interaction project · Department of Computer Science, American International University-Bangladesh (AIUB). Supervised by Dr. Abdus Salam."
        />

        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {TEAM.map((m, i) => (
            <Reveal
              key={m.name}
              delay={i * 90}
              className="card-hover group relative overflow-hidden rounded-[24px] bg-[#192752] p-6 text-white dark:bg-surface-2"
            >
              <svg className="pointer-events-none absolute inset-0 h-full w-full opacity-[0.12]" aria-hidden="true">
                <defs>
                  <pattern id={`circuit-${i}`} width="40" height="40" patternUnits="userSpaceOnUse">
                    <path d="M0 20h12l6-6h22M20 0v8M20 40v-14l6-6" fill="none" stroke="#8cc3ec" strokeWidth="1" />
                    <circle cx="12" cy="20" r="1.8" fill="#8cc3ec" />
                    <circle cx="26" cy="20" r="1.8" fill="#8cc3ec" />
                  </pattern>
                </defs>
                <rect width="100%" height="100%" fill={`url(#circuit-${i})`} />
              </svg>
              <div className="relative">
                <div className="flex items-center justify-between">
                  <span className="grid h-14 w-14 place-items-center rounded-full bg-lime font-display text-2xl font-black text-lime-ink">
                    {m.initials}
                  </span>
                  {i === 0 && (
                    <span className="rounded-full bg-white/15 px-2.5 py-1 font-mono text-[10px] tracking-widest uppercase">Lead</span>
                  )}
                </div>
                <h3 className="mt-8 font-display text-3xl leading-none font-black uppercase">{m.name}</h3>
                <p className="mt-3 text-sm leading-relaxed text-white/70">{m.role}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function CTA() {
  return (
    <section id="contact" className="scroll-mt-24 py-20 md:py-28">
      <Reveal className="container-x flex flex-col items-center text-center">
        <Pill>Get involved</Pill>
        <h2 className="display mt-6 text-6xl md:text-[110px]">
          Follow the build<span className="dot" />
          <br />
          Help shape it<span className="dot" />
        </h2>
        <p className="mt-6 max-w-xl text-lg text-muted">
          Rehabilitation centre, researcher, maker or caregiver? We&apos;d love your feedback as EyeServe moves from prototype to
          volunteer trials.
        </p>
        <div className="mt-9 flex flex-wrap justify-center gap-3">
          <LimeButton href="https://iftekharbinshoib.vercel.app/#contact" external>
            Contact the team
          </LimeButton>
          <OutlineButton href="https://github.com/IFTI737" external>
            View on GitHub <ArrowUpRight className="h-4 w-4" />
          </OutlineButton>
        </div>
      </Reveal>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="px-2 pb-2 md:px-3 md:pb-3">
      <div className="relative overflow-hidden rounded-[28px] bg-footer pt-16 text-[#e3e7f2]">
        <div className="container-x relative z-10">
          <div className="grid gap-10 md:grid-cols-12">
            <div className="md:col-span-4">
              <Logo light />
              <p className="mt-5 font-mono text-[11px] tracking-[0.2em] text-white/50 uppercase">Look · Blink · Reach</p>
              <p className="mt-4 max-w-xs text-sm leading-relaxed text-white/65">
                A low-cost, eye-controlled assistive robotic arm with adaptive gaze selection and Bangla voice.
              </p>
            </div>
            <FooterCol title="Explore" className="md:col-span-2">
              {NAV_LINKS.map((l) => (
                <li key={l.href}>
                  <a href={l.href} className="transition hover:text-lime">
                    {l.label}
                  </a>
                </li>
              ))}
            </FooterCol>
            <FooterCol title="Project" className="md:col-span-3">
              <li>Human Computer Interaction [E]</li>
              <li>Supervisor: Dr. Abdus Salam</li>
              <li>
                <a href="#roadmap" className="transition hover:text-lime">
                  Roadmap
                </a>
              </li>
              <li>
                <a
                  href="https://iftekharbinshoib.vercel.app/"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 transition hover:text-lime"
                >
                  Team lead portfolio <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </li>
            </FooterCol>
            <FooterCol title="Find us" className="md:col-span-3">
              <li className="flex gap-2">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0" />
                American International University-Bangladesh, Kuratoli, Dhaka
              </li>
            </FooterCol>
          </div>

          <div className="mt-14 flex flex-col justify-between gap-3 border-t border-white/10 pt-6 text-xs text-white/50 sm:flex-row">
            <span>
              Lab prototype · not a medical device. © {new Date().getFullYear()} EyeServe team. Design, code and parts list to be
              released openly.
            </span>
            <a href="#top" className="transition hover:text-lime">
              Back to top ↑
            </a>
          </div>
        </div>

        {/* Giant wordmark at the bottom */}
        <div aria-hidden="true" className="pointer-events-none relative -mb-[4vw] flex justify-center select-none">
          <span
            className="font-display text-[24vw] leading-none font-black text-transparent uppercase"
            style={{
              backgroundImage: "linear-gradient(180deg, rgba(99,181,238,0.35), rgba(99,181,238,0))",
              WebkitBackgroundClip: "text",
              backgroundClip: "text",
            }}
          >
            EyeServe
          </span>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({ title, children, className }: { title: string; children: React.ReactNode; className?: string }) {
  return (
    <div className={className}>
      <h3 className="font-mono text-[11px] tracking-[0.2em] text-white/50 uppercase">{title}</h3>
      <ul className="mt-4 space-y-2.5 text-sm text-white/80">{children}</ul>
    </div>
  );
}
