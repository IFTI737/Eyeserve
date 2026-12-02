"use client";

import { useRef } from "react";
import { useInView } from "./primitives";

type Item = { readonly name: string; readonly price: string; readonly value: number; readonly tone: string };

/** Horizontal bars that grow when scrolled into view. Drawn for a navy card. */
export function CostBars({ items }: { items: readonly Item[] }) {
  const ref = useRef<HTMLDivElement>(null);
  const shown = useInView(ref);
  const max = Math.max(...items.map((i) => i.value));

  return (
    <div ref={ref} className="relative mt-8 space-y-6">
      {items.map((item, i) => {
        const pct = Math.max(1.5, (item.value / max) * 100);
        const ours = item.tone === "teal";
        return (
          <div key={item.name}>
            <div className="mb-2 flex items-baseline justify-between gap-4">
              <span className={ours ? "font-semibold text-white" : "text-white/70"}>{item.name}</span>
              <span className={`font-mono text-sm ${ours ? "text-lime" : "text-white/60"}`}>{item.price}</span>
            </div>
            <div className="h-3 overflow-hidden rounded-full bg-white/10">
              <div
                className={`h-full rounded-full transition-[width] duration-[1400ms] ease-[cubic-bezier(.2,.7,.2,1)] ${
                  ours ? "bg-lime shadow-[0_0_18px_rgba(217,243,74,0.9)]" : "bg-gradient-to-r from-[#3f97d6] to-[#8cc3ec]"
                }`}
                style={{ width: shown ? `${pct}%` : "0%", transitionDelay: `${i * 180}ms` }}
              />
            </div>
          </div>
        );
      })}
    </div>
  );
}
