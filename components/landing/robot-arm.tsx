/** Animated line drawing of the 6-DOF arm. Joints rotate in a slow pick-and-lift loop. */
export function RobotArm({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 480 360" className={className} role="img" aria-label="Illustration of the EyeServe robotic arm picking up a cup">
      <defs>
        <linearGradient id="arm-metal" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#e4ebf5" />
          <stop offset="1" stopColor="#6d7d9c" />
        </linearGradient>
        <linearGradient id="arm-dark" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#24366b" />
          <stop offset="1" stopColor="#192752" />
        </linearGradient>
        <radialGradient id="arm-floor" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#3f97d6" stopOpacity="0.35" />
          <stop offset="1" stopColor="#3f97d6" stopOpacity="0" />
        </radialGradient>
        <filter id="arm-glow" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="3" result="b" />
          <feMerge>
            <feMergeNode in="b" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      {/* Table */}
      <ellipse cx="200" cy="334" rx="200" ry="18" fill="url(#arm-floor)" />
      <line x1="10" y1="332" x2="470" y2="332" stroke="rgba(148,163,184,0.25)" strokeWidth="1.5" />

      {/* Cup on the table */}
      <g>
        <path d="M382 286h40l-5 46h-30z" fill="url(#arm-dark)" stroke="#3f97d6" strokeWidth="1.5" />
        <path d="M422 296c10 0 12 18 0 18" fill="none" stroke="#3f97d6" strokeWidth="1.5" />
        <rect x="374" y="278" width="56" height="62" rx="8" fill="none" stroke="#3f97d6" strokeWidth="1" strokeDasharray="4 4" opacity="0.7" />
        <text x="374" y="270" fill="#3f97d6" fontSize="10" fontFamily="ui-monospace, monospace">cup · 0.97</text>
      </g>

      {/* Base */}
      <rect x="78" y="296" width="84" height="36" rx="9" fill="url(#arm-dark)" stroke="rgba(148,163,184,0.35)" />
      <rect x="92" y="306" width="22" height="4" rx="2" fill="#3f97d6" opacity="0.8" />

      {/* Shoulder → elbow → wrist → gripper, nested so each joint carries the next */}
      <g className="arm-shoulder">
        <line x1="120" y1="300" x2="160" y2="170" stroke="url(#arm-metal)" strokeWidth="22" strokeLinecap="round" />
        <line x1="120" y1="300" x2="160" y2="170" stroke="#0c1322" strokeWidth="6" strokeLinecap="round" opacity="0.35" />
        <circle cx="120" cy="300" r="17" fill="url(#arm-dark)" stroke="rgba(148,163,184,0.5)" strokeWidth="2" />
        <circle cx="120" cy="300" r="5" fill="#d9f34a" />

        <g className="arm-elbow">
          <line x1="160" y1="170" x2="300" y2="140" stroke="url(#arm-metal)" strokeWidth="17" strokeLinecap="round" />
          <line x1="160" y1="170" x2="300" y2="140" stroke="#0c1322" strokeWidth="4" strokeLinecap="round" opacity="0.35" />
          <circle cx="160" cy="170" r="14" fill="url(#arm-dark)" stroke="rgba(148,163,184,0.5)" strokeWidth="2" />
          <circle cx="160" cy="170" r="4.5" fill="#d9f34a" />

          <g className="arm-wrist">
            <line x1="300" y1="140" x2="338" y2="160" stroke="url(#arm-metal)" strokeWidth="12" strokeLinecap="round" />
            <circle cx="300" cy="140" r="10" fill="url(#arm-dark)" stroke="rgba(148,163,184,0.5)" strokeWidth="2" />
            <rect x="334" y="141" width="20" height="38" rx="5" fill="url(#arm-dark)" stroke="rgba(148,163,184,0.5)" />
            {/* Gripper camera */}
            <circle cx="344" cy="186" r="3.5" fill="#d9f34a" filter="url(#arm-glow)" />
            <line x1="344" y1="190" x2="398" y2="282" stroke="#3f97d6" strokeWidth="1.2" className="animate-dash" opacity="0.8" />

            <g className="arm-grip-l">
              <path d="M352 150 L384 144 L388 152 L356 156 Z" fill="url(#arm-metal)" />
            </g>
            <g className="arm-grip-r">
              <path d="M352 170 L384 176 L388 168 L356 164 Z" fill="url(#arm-metal)" />
            </g>
          </g>
        </g>
      </g>
    </svg>
  );
}
