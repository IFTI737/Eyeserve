import { InterfaceDemo } from "./interface-demo";
import { LimeButton, OutlineButton } from "./primitives";

export function Hero() {
  return (
    <section id="top" className="relative px-2 pt-2 md:px-3 md:pt-3">
      <div className="relative overflow-hidden rounded-[28px] bg-[linear-gradient(180deg,var(--hero-from)_0%,var(--hero-mid)_45%,var(--hero-to)_100%)]">
        {/* Giant faded wordmark behind everything */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-20 flex justify-center select-none md:top-16">
          <span
            className="font-display text-[23vw] leading-[0.8] font-black tracking-tight text-transparent uppercase lg:text-[20vw]"
            style={{
              backgroundImage: "linear-gradient(180deg, rgba(255,255,255,0.9) 0%, rgba(255,255,255,0.3) 55%, rgba(255,255,255,0) 88%)",
              WebkitBackgroundClip: "text",
              backgroundClip: "text",
            }}
          >
            EyeServe
          </span>
        </div>

        {/* Soft light blobs */}
        <div className="animate-drift pointer-events-none absolute -top-24 -left-24 h-[420px] w-[420px] rounded-full bg-white/30 blur-3xl" />
        <div className="animate-drift pointer-events-none absolute right-0 bottom-0 h-[380px] w-[520px] rounded-full bg-[#3f97d6]/30 blur-3xl [animation-delay:-4s]" />

        <div className="container-x relative grid min-h-[100svh] items-end gap-12 pt-48 pb-10 sm:pt-[34vh] sm:pb-14 lg:grid-cols-12 lg:gap-10 lg:pt-40 lg:pb-16">
          {/* Copy */}
          <div className="hero-in lg:col-span-6 lg:self-end">
            <span className="inline-flex items-center gap-2 rounded-full bg-[#192752]/55 px-3.5 py-1.5 text-xs font-medium text-white backdrop-blur">
              <span className="h-2 w-2 rounded-full bg-lime" />
              Eye-controlled assistive robotics · AIUB, Dhaka
            </span>

            <h1 className="mt-5 font-display text-[64px] leading-[0.86] font-black tracking-[-0.005em] text-white uppercase sm:text-[84px] lg:text-[96px]">
              Look<span className="dot" />
              <br />
              Blink<span className="dot" />
              <br />
              Reach<span className="dot" />
            </h1>

            <p className="mt-6 max-w-md text-[17px] leading-[1.65] text-white/85">
              EyeServe is a low-cost robotic arm for people with severe paralysis. Look at what you need, blink to confirm,
              and the arm brings water, medicine or a spoon to you — safely, for under{" "}
              <span className="font-semibold text-white">৳20,000</span>.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <LimeButton href="#how-it-works">See how it works</LimeButton>
              <OutlineButton href="#product" onDark>
                Watch the interface
              </OutlineButton>
            </div>
          </div>

          {/* Product screen */}
          <div id="product" className="scroll-mt-28 animate-[rise_1s_0.5s_both] lg:col-span-6">
            <InterfaceDemo />
            <p className="mt-3 text-center font-mono text-[10.5px] text-white/55">
              Interface preview · illustrative flow from the design, not recorded data
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
