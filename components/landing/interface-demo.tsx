"use client";

import { useEffect, useState } from "react";
import { Check, CupSoda, Pill, Utensils, Volume2 } from "lucide-react";

/*
  A looping, scripted preview of the user screen. It is an illustration of the
  planned flow, not live data: scan → look at a tile → blink to confirm → pick → deliver.
*/

const TILES = [
  { key: "water", en: "Water cup", bn: "পানির কাপ", Icon: CupSoda },
  { key: "medicine", en: "Medicine", bn: "ওষুধ", Icon: Pill },
  { key: "spoon", en: "Spoon", bn: "চামচ", Icon: Utensils },
] as const;

type Phase = "scan" | "gaze" | "confirm" | "pick" | "deliver";

const TIMING: Record<Phase, number> = {
  scan: 1700,
  gaze: 2600,
  confirm: 1900,
  pick: 2300,
  deliver: 2100,
};
const ORDER: Phase[] = ["scan", "gaze", "confirm", "pick", "deliver"];

const STATUS: Record<Phase, string> = {
  scan: "Scanning table",
  gaze: "Reading gaze",
  confirm: "Waiting for long blink",
  pick: "Arm moving · grasping",
  deliver: "Holding at safe distance",
};

export function InterfaceDemo() {
  const [phase, setPhase] = useState<Phase>("scan");
  const [target, setTarget] = useState(0);

  useEffect(() => {
    const t = setTimeout(() => {
      const i = ORDER.indexOf(phase);
      if (i === ORDER.length - 1) {
        setTarget((v) => (v + 1) % TILES.length);
        setPhase("scan");
      } else {
        setPhase(ORDER[i + 1]);
      }
    }, TIMING[phase]);
    return () => clearTimeout(t);
  }, [phase]);

  const tile = TILES[target];
  const gazeOn = phase !== "scan";
  const confidence = phase === "scan" ? 8 : phase === "gaze" ? 96 : 100;
  const step = ORDER.indexOf(phase);
  // Iris offset inside the small eye widget, follows the chosen tile.
  const irisX = phase === "scan" ? 0 : (target - 1) * 6;
  const blinking = phase === "confirm";

  return (
    <div className="force-dark relative overflow-hidden rounded-[24px] border border-white/15 bg-[#0b1430]/85 text-ink shadow-[0_40px_100px_-30px_rgba(5,15,45,0.8)] backdrop-blur-xl">
      {/* Window chrome */}
      <div className="flex items-center justify-between border-b border-line px-4 py-3">
        <div className="flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]/80" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]/80" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]/80" />
        </div>
        <div className="font-mono text-[11px] text-muted">eyeserve · user session</div>
        <div className="flex items-center gap-1.5 font-mono text-[11px] text-red">
          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-red" />
          LIVE
        </div>
      </div>

      <div className="relative p-4 md:p-6">
        <div className="animate-scanline pointer-events-none absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-transparent via-sky/[0.05] to-transparent" />

        {/* Status row */}
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <EyeWidget irisX={irisX} blinking={blinking} />
            <div>
              <div className="font-mono text-[10px] tracking-widest text-faint uppercase">Mode · 3-tile gaze</div>
              <div className="flex items-center gap-2 text-sm text-ink">
                {phase === "deliver" ? (
                  <Check className="h-3.5 w-3.5 text-lime" />
                ) : (
                  <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-lime" />
                )}
                <span key={phase} className="animate-[rise_0.4s_ease-out]">
                  {STATUS[phase]}
                </span>
              </div>
            </div>
          </div>
          <div className="flex gap-1">
            {ORDER.map((p, i) => (
              <span
                key={p}
                className={`h-1 w-7 rounded-full transition-colors duration-500 ${i <= step ? "bg-lime" : "bg-line-strong"}`}
              />
            ))}
          </div>
        </div>

        {/* Tiles */}
        <div className="relative grid grid-cols-3 gap-2.5 md:gap-4">
          {TILES.map((t, i) => {
            const chosen = gazeOn && i === target;
            return (
              <div
                key={t.key}
                className={`relative flex aspect-[4/5] flex-col items-center justify-center gap-2 rounded-2xl border transition-all duration-700 md:gap-3 ${
                  chosen
                    ? "scale-[1.03] border-lime bg-lime/10 shadow-[0_0_40px_-8px_rgba(217,243,74,0.6)]"
                    : "border-line bg-surface/60"
                } ${phase === "scan" ? "opacity-60" : "opacity-100"}`}
              >
                <t.Icon className={`h-7 w-7 transition-colors md:h-10 md:w-10 ${chosen ? "text-lime" : "text-muted"}`} strokeWidth={1.5} />
                <div className="text-center">
                  <div className="text-xs font-medium text-ink md:text-sm">{t.en}</div>
                  <div className="text-[11px] text-muted md:text-xs">{t.bn}</div>
                </div>
                {chosen && (phase === "pick" || phase === "deliver") && (
                  <span className="absolute top-2 right-2 rounded-full bg-lime p-1 text-lime-ink">
                    <Check className="h-3 w-3" strokeWidth={3} />
                  </span>
                )}
              </div>
            );
          })}

          {/* Gaze point */}
          <div
            className="pointer-events-none absolute top-1/2 h-0 w-0 transition-[left,opacity] duration-[1100ms] ease-[cubic-bezier(.3,.7,.2,1)]"
            style={{ left: `${gazeOn ? 16.66 + target * 33.33 : 50}%`, opacity: phase === "scan" ? 0 : 1 }}
          >
            <span className="animate-ping-soft absolute -top-4 -left-4 h-8 w-8 rounded-full bg-lime/40" />
            <span className="absolute -top-2 -left-2 h-4 w-4 rounded-full border-2 border-white bg-lime/80" />
          </div>
        </div>

        {/* Confidence meter */}
        <div className="mt-5">
          <div className="mb-1.5 flex justify-between font-mono text-[11px] text-muted">
            <span>Selection confidence</span>
            <span className={confidence >= 95 ? "text-lime" : ""}>{confidence}%</span>
          </div>
          <div className="relative h-1.5 overflow-hidden rounded-full bg-line-strong">
            <div
              className="h-full rounded-full bg-gradient-to-r from-sky to-lime transition-[width] duration-[2000ms] ease-out"
              style={{ width: `${confidence}%` }}
            />
            <span className="absolute top-0 left-[95%] h-full w-px bg-amber" title="95% gate" />
          </div>
        </div>

        {/* Voice prompt */}
        <div className="mt-4 flex items-start gap-3 rounded-xl border border-line bg-surface/70 p-3">
          <Volume2 className="mt-0.5 h-4 w-4 shrink-0 text-lime" />
          <div key={`${phase}-${target}`} className="min-w-0 animate-[rise_0.5s_ease-out] text-sm">
            {phase === "scan" && (
              <>
                <p className="text-ink">টেবিলে পানির কাপ, ওষুধ এবং চামচ পাওয়া গেছে।</p>
                <p className="text-xs text-muted">“A water cup, medicine and a spoon are on the table.”</p>
              </>
            )}
            {phase === "gaze" && (
              <>
                <p className="text-ink">কোনটি লাগবে?</p>
                <p className="text-xs text-muted">“Which one do you need?”</p>
              </>
            )}
            {phase === "confirm" && (
              <>
                <p className="text-ink">Bring the {tile.en.toLowerCase()}?</p>
                <p className="text-xs text-muted">Long blink to confirm · do nothing to cancel</p>
              </>
            )}
            {phase === "pick" && (
              <>
                <p className="text-ink">Picking up the {tile.en.toLowerCase()}…</p>
                <p className="text-xs text-muted">Gripper camera centring the object</p>
              </>
            )}
            {phase === "deliver" && (
              <>
                <p className="text-ink">Ready when you are.</p>
                <p className="text-xs text-muted">Arm holds ≥ 10 cm from the face</p>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

function EyeWidget({ irisX, blinking }: { irisX: number; blinking: boolean }) {
  return (
    <div className="relative grid h-10 w-14 place-items-center rounded-xl border border-line bg-surface">
      <svg viewBox="0 0 44 24" className="h-6 w-11" aria-hidden="true">
        <defs>
          <clipPath id="eye-clip">
            <path d="M2 12c5-7 12-10 20-10s15 3 20 10c-5 7-12 10-20 10S7 19 2 12z" />
          </clipPath>
        </defs>
        <path d="M2 12c5-7 12-10 20-10s15 3 20 10c-5 7-12 10-20 10S7 19 2 12z" fill="#0c1322" stroke="#8b97ad" strokeWidth="1.3" />
        <g clipPath="url(#eye-clip)">
        <g style={{ transform: `translateX(${irisX}px)`, transition: "transform 0.9s cubic-bezier(.3,.7,.2,1)" }}>
          <circle cx="22" cy="12" r="6" fill="#d9f34a" />
          <circle cx="23.5" cy="10.5" r="1.8" fill="#192752" />
        </g>
        {/* Eyelid */}
        <rect
          x="0"
          y="0"
          width="44"
          height="24"
          fill="#111a2d"
          style={{
            transformOrigin: "22px 0px",
            transform: `scaleY(${blinking ? 1 : 0})`,
            transition: "transform 0.25s ease",
          }}
        />
        </g>
      </svg>
    </div>
  );
}
