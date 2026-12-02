"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowUpRight } from "lucide-react";

/** Fades a block up the first time it scrolls into view. */
export function Reveal({
  children,
  className = "",
  delay = 0,
  as: Tag = "div",
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  as?: "div" | "li" | "section";
}) {
  const ref = useRef<HTMLElement>(null);
  const shown = useInView(ref);
  return (
    <Tag
      ref={ref as never}
      className={`reveal ${shown ? "is-shown" : ""} ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </Tag>
  );
}

/** True once the element has entered the viewport (fires once). */
export function useInView(ref: React.RefObject<HTMLElement | null>, margin = "0px 0px -10% 0px") {
  const [shown, setShown] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (!("IntersectionObserver" in window)) {
      setShown(true);
      return;
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShown(true);
          io.disconnect();
        }
      },
      { rootMargin: margin },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [ref, margin]);
  return shown;
}

/** Counts up from 0 to `to` when it becomes visible. */
export function CountUp({ to, duration = 1600 }: { to: number; duration?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const shown = useInView(ref);
  const [n, setN] = useState(0);

  useEffect(() => {
    if (!shown) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setN(to);
      return;
    }
    let raf = 0;
    const start = performance.now();
    const tick = (t: number) => {
      const p = Math.min(1, (t - start) / duration);
      setN(Math.round(to * (1 - Math.pow(1 - p, 3))));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [shown, to, duration]);

  return <span ref={ref}>{n.toLocaleString("en-US")}</span>;
}

/** Small white pill with a coloured dot, used above section headings. */
export function Pill({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <span
      className={`inline-flex items-center gap-2 rounded-full border border-line bg-surface px-3 py-1 text-xs font-medium text-navy shadow-[0_1px_2px_rgba(25,39,82,0.06)] ${className}`}
    >
      <span className="h-1.5 w-1.5 rounded-full bg-sky" />
      {children}
    </span>
  );
}

/** Mono overline with a short rule, e.g. "—— OUR COMMUNITY". */
export function Overline({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={`flex items-center gap-3 font-mono text-[11px] tracking-[0.2em] text-blue uppercase ${className}`}>
      <span className="h-px w-10 bg-blue/60" />
      {children}
    </div>
  );
}

export function SectionHeading({
  label,
  title,
  lead,
  center = false,
  action,
}: {
  label: string;
  title: React.ReactNode;
  lead?: React.ReactNode;
  center?: boolean;
  action?: React.ReactNode;
}) {
  return (
    <Reveal className={center ? "mx-auto max-w-3xl text-center" : ""}>
      <div className={`flex flex-col gap-6 md:flex-row md:items-end ${center ? "items-center md:justify-center" : "md:justify-between"}`}>
        <div className={center ? "flex flex-col items-center" : "max-w-3xl"}>
          <Pill>{label}</Pill>
          <h2 className="display mt-5 text-5xl text-balance md:text-7xl">{title}</h2>
          {lead && <p className="mt-5 max-w-2xl text-lg leading-relaxed text-pretty text-muted">{lead}</p>}
        </div>
        {action && <div className="shrink-0">{action}</div>}
      </div>
    </Reveal>
  );
}

type BtnProps = {
  href: string;
  children: React.ReactNode;
  className?: string;
  external?: boolean;
};

function linkProps(href: string, external?: boolean) {
  return external ? { href, target: "_blank", rel: "noreferrer" } : { href };
}

/** Lime pill with a navy circular arrow — the main call to action. */
export function LimeButton({ href, children, className = "", external }: BtnProps) {
  return (
    <a
      {...linkProps(href, external)}
      className={`btn-lime group inline-flex items-center gap-3 rounded-full bg-lime py-1.5 pr-1.5 pl-6 font-semibold text-lime-ink transition hover:brightness-105 ${className}`}
    >
      {children}
      <span className="grid h-9 w-9 place-items-center rounded-full bg-lime-ink text-lime transition-transform duration-300 group-hover:rotate-45">
        <ArrowUpRight className="h-4 w-4" />
      </span>
    </a>
  );
}

/** Navy pill with a lime circular arrow. */
export function NavyButton({ href, children, className = "", external }: BtnProps) {
  return (
    <a
      {...linkProps(href, external)}
      className={`group inline-flex items-center gap-3 rounded-full bg-[#192752] py-1.5 pr-1.5 pl-5 text-sm font-semibold text-white transition hover:bg-[#22346b] dark:bg-lime dark:text-lime-ink ${className}`}
    >
      {children}
      <span className="grid h-8 w-8 place-items-center rounded-full bg-lime text-lime-ink transition-transform duration-300 group-hover:rotate-45 dark:bg-lime-ink dark:text-lime">
        <ArrowUpRight className="h-4 w-4" />
      </span>
    </a>
  );
}

/** Quiet outlined pill. `onDark` for use on the blue hero. */
export function OutlineButton({ href, children, className = "", external, onDark = false }: BtnProps & { onDark?: boolean }) {
  return (
    <a
      {...linkProps(href, external)}
      className={`inline-flex items-center gap-2 rounded-full border px-6 py-3 font-semibold transition ${
        onDark
          ? "border-white/40 bg-[#192752]/30 text-white backdrop-blur hover:bg-white/15"
          : "border-line-strong bg-surface text-navy hover:border-sky"
      } ${className}`}
    >
      {children}
    </a>
  );
}
