export function ChromeBrowserIcon({
  className = "w-6 h-6",
}: {
  className?: string;
}) {
  return (
    <svg className={className} viewBox="0 0 48 48" aria-hidden="true">
      <defs>
        <clipPath id="chrome-outer-clip">
          <circle cx="24" cy="24" r="21" />
        </clipPath>
      </defs>
      <g clipPath="url(#chrome-outer-clip)">
        <circle cx="24" cy="24" r="21" fill="#FBBC04" />
        <path
          fill="#34A853"
          d="M0.77 2.77 L15.77 28.75 L24 24 L32.23 28.75 L17.23 54.73 L-4 54.73 L-4 2.77 Z"
        />
        <path
          fill="#EA4335"
          d="M0.77 2.77 L15.77 28.75 L24 24 L24 14.5 L52 14.5 L52 -4 L0.77 -4 Z"
        />
      </g>
      <circle cx="24" cy="24" r="9.8" fill="#FFFFFF" />
      <circle cx="24" cy="24" r="7.7" fill="#4285F4" />
    </svg>
  );
}

const SAFARI_TICK_ANGLES = [
  0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330,
] as const;

export function SafariBrowserIcon({
  className = "w-6 h-6",
}: {
  className?: string;
}) {
  return (
    <svg className={className} viewBox="0 0 48 48" aria-hidden="true">
      <defs>
        <linearGradient
          id="safari-dial-grad"
          x1="24"
          y1="5"
          x2="24"
          y2="43"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#38C6FF" />
          <stop offset="100%" stopColor="#1B6EF3" />
        </linearGradient>
      </defs>
      <circle
        cx="24"
        cy="24"
        r="21"
        fill="#FFFFFF"
        stroke="#E2E8F0"
        strokeWidth="1.2"
      />
      <circle cx="24" cy="24" r="18.2" fill="url(#safari-dial-grad)" />
      {SAFARI_TICK_ANGLES.map((deg) => (
        <line
          key={deg}
          x1="24"
          y1="7.8"
          x2="24"
          y2={deg % 90 === 0 ? "11" : "9.8"}
          stroke="#FFFFFF"
          strokeWidth={deg % 90 === 0 ? "1.6" : "1.1"}
          strokeLinecap="round"
          opacity="0.88"
          transform={`rotate(${deg} 24 24)`}
        />
      ))}
      <g transform="rotate(45 24 24)">
        <polygon points="24,9.5 27.6,24 20.4,24" fill="#FF3B30" />
        <polygon points="24,38.5 27.6,24 20.4,24" fill="#FFFFFF" />
        <circle cx="24" cy="24" r="1.7" fill="#E2E8F0" />
      </g>
    </svg>
  );
}
