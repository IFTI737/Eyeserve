export function LogoMark({ className = "h-9 w-9" }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="lg-eye" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#3f97d6" />
          <stop offset="1" stopColor="#192752" />
        </linearGradient>
      </defs>
      <rect width="40" height="40" rx="12" fill="url(#lg-eye)" />
      <path
        d="M6 20c4-6.5 8.6-9.5 14-9.5S30 13.5 34 20c-4 6.5-8.6 9.5-14 9.5S10 26.5 6 20z"
        fill="none"
        stroke="#fff"
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
      <circle cx="20" cy="20" r="5.2" fill="#d9f34a" />
      <circle cx="21.8" cy="18.3" r="1.6" fill="#192752" />
    </svg>
  );
}

export function Logo({ light = false }: { light?: boolean }) {
  return (
    <span className="flex items-center gap-2.5">
      <LogoMark />
      <span className="flex flex-col leading-none">
        <span className={`font-display text-[22px] font-black tracking-wide uppercase ${light ? "text-white" : "text-navy"}`}>
          Eye<span className={light ? "text-lime" : "text-blue"}>Serve</span>
        </span>
        <span className={`mt-0.5 font-mono text-[8.5px] tracking-[0.18em] uppercase ${light ? "text-white/60" : "text-faint"}`}>
          Assistive robotics
        </span>
      </span>
    </span>
  );
}
