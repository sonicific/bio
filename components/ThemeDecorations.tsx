import type { ThemeTemplateId } from "@/lib/theme-templates";

/**
 * Full-viewport ambient background illustrations & aurora glows rendered inside the fixed backdrop.
 * Zero external images, GPU-friendly inline SVGs, completely pointer-events-none.
 */
export function ThemeBackdropDecorations({
  theme,
}: {
  theme: ThemeTemplateId;
}) {
  switch (theme) {
    case "default":
      return (
        <>
          <div className="hidden dark:block absolute -top-24 -left-24 w-[420px] h-[420px] rounded-full bg-[#10B981]/20 blur-[110px]" />
          <div className="hidden dark:block absolute top-1/3 -right-28 w-[380px] h-[380px] rounded-full bg-[#0EA5E9]/14 blur-[120px]" />
          <div className="hidden dark:block absolute -bottom-28 left-1/4 w-[400px] h-[400px] rounded-full bg-[#047857]/22 blur-[120px]" />
        </>
      );

    case "halloween":
      return (
        <>
          {/* Warm spooky ambient glow orbs */}
          <div className="absolute -top-20 -left-20 w-[340px] h-[340px] rounded-full bg-[#9333EA]/26 blur-[100px]" />
          <div className="absolute top-1/4 -right-24 w-[320px] h-[320px] rounded-full bg-[#F97316]/18 blur-[110px]" />
          <div className="absolute -bottom-24 left-1/3 w-[360px] h-[360px] rounded-full bg-[#6B21A8]/24 blur-[110px]" />

          {/* Top-left delicate spiderweb */}
          <svg
            aria-hidden="true"
            viewBox="0 0 180 180"
            className="absolute top-0 left-0 w-40 h-40 sm:w-52 sm:h-52 text-[#C4B5FD]/18"
            fill="none"
          >
            <path
              d="M0 0 L180 0 M0 0 L165 68 M0 0 L128 128 M0 0 L68 165 M0 0 L0 180"
              stroke="currentColor"
              strokeWidth="1"
            />
            <path
              d="M42 0 Q38 22 30 30 Q22 38 0 42"
              stroke="currentColor"
              strokeWidth="1"
            />
            <path
              d="M84 0 Q76 42 60 60 Q42 76 0 84"
              stroke="currentColor"
              strokeWidth="1"
            />
            <path
              d="M126 0 Q114 64 90 90 Q64 114 0 126"
              stroke="currentColor"
              strokeWidth="1"
            />
            <path
              d="M168 0 Q152 84 120 120 Q84 152 0 168"
              stroke="currentColor"
              strokeWidth="1"
            />
          </svg>

          {/* Top-right mirrored spiderweb */}
          <svg
            aria-hidden="true"
            viewBox="0 0 180 180"
            className="absolute top-0 right-0 w-40 h-40 sm:w-52 sm:h-52 text-[#C4B5FD]/18 -scale-x-100"
            fill="none"
          >
            <path
              d="M0 0 L180 0 M0 0 L165 68 M0 0 L128 128 M0 0 L68 165 M0 0 L0 180"
              stroke="currentColor"
              strokeWidth="1"
            />
            <path
              d="M42 0 Q38 22 30 30 Q22 38 0 42"
              stroke="currentColor"
              strokeWidth="1"
            />
            <path
              d="M84 0 Q76 42 60 60 Q42 76 0 84"
              stroke="currentColor"
              strokeWidth="1"
            />
            <path
              d="M126 0 Q114 64 90 90 Q64 114 0 126"
              stroke="currentColor"
              strokeWidth="1"
            />
            <path
              d="M168 0 Q152 84 120 120 Q84 152 0 168"
              stroke="currentColor"
              strokeWidth="1"
            />
          </svg>
        </>
      );

    case "thanksgiving":
      return (
        <>
          <div className="absolute -top-24 left-1/4 w-[380px] h-[380px] rounded-full bg-[#FBBF24]/20 dark:bg-[#D97706]/18 blur-[110px]" />
          <div className="absolute bottom-0 -right-20 w-[340px] h-[340px] rounded-full bg-[#7C2D12]/28 blur-[110px]" />

          {/* Subtle scattered floating autumn leaves along outer margins */}
          <svg
            aria-hidden="true"
            viewBox="0 0 64 64"
            className="absolute top-14 left-3 sm:left-10 w-10 h-10 text-[#FDE68A]/22 -rotate-12"
            fill="currentColor"
          >
            <path d="M32 4 L37 18 L50 14 L42 26 L56 32 L42 38 L46 48 L34 45 L32 60 L30 45 L18 48 L22 38 L8 32 L22 26 L14 14 L27 18 Z" />
          </svg>
          <svg
            aria-hidden="true"
            viewBox="0 0 64 64"
            className="absolute top-1/3 right-2 sm:right-12 w-12 h-12 text-[#FED7AA]/18 rotate-24"
            fill="currentColor"
          >
            <path d="M32 4 L37 18 L50 14 L42 26 L56 32 L42 38 L46 48 L34 45 L32 60 L30 45 L18 48 L22 38 L8 32 L22 26 L14 14 L27 18 Z" />
          </svg>
          <svg
            aria-hidden="true"
            viewBox="0 0 64 64"
            className="absolute bottom-20 left-5 sm:left-14 w-9 h-9 text-[#FDE68A]/18 rotate-45"
            fill="currentColor"
          >
            <path d="M32 4 L37 18 L50 14 L42 26 L56 32 L42 38 L46 48 L34 45 L32 60 L30 45 L18 48 L22 38 L8 32 L22 26 L14 14 L27 18 Z" />
          </svg>
        </>
      );

    case "july4":
      return (
        <>
          <div className="hidden dark:block absolute -top-20 -left-16 w-[360px] h-[360px] rounded-full bg-[#2563EB]/24 blur-[110px]" />
          <div className="hidden dark:block absolute top-1/3 -right-24 w-[320px] h-[320px] rounded-full bg-[#DC2626]/16 blur-[110px]" />
          {/* Subtle light ambient blue wash */}
          <div className="dark:hidden absolute -bottom-24 right-0 w-[340px] h-[340px] rounded-full bg-[#93C5FD]/25 blur-[110px]" />
        </>
      );

    case "black-friday":
      return (
        <>
          <div className="absolute -top-24 -left-24 w-[380px] h-[380px] rounded-full bg-[#E5B84B]/18 dark:bg-[#E5B84B]/12 blur-[120px]" />
          <div className="absolute top-1/4 -right-28 w-[340px] h-[340px] rounded-full bg-[#EC4899]/10 dark:bg-[#EC4899]/14 blur-[125px]" />
          <div className="absolute -bottom-24 left-1/4 w-[360px] h-[360px] rounded-full bg-[#06B6D4]/10 dark:bg-[#06B6D4]/14 blur-[125px]" />
        </>
      );

    case "christmas":
      return (
        <>
          <div className="absolute -top-24 -left-20 w-[360px] h-[360px] rounded-full bg-[#10B981]/14 dark:bg-[#10B981]/18 blur-[110px]" />
          <div className="absolute top-1/3 -right-24 w-[320px] h-[320px] rounded-full bg-[#DC2626]/10 dark:bg-[#DC2626]/14 blur-[115px]" />
          <div className="absolute -bottom-24 left-1/3 w-[340px] h-[340px] rounded-full bg-[#F59E0B]/10 dark:bg-[#F59E0B]/12 blur-[115px]" />
          {/* Subtle snow crystals scattered across backdrop */}
          <svg
            aria-hidden="true"
            viewBox="0 0 320 420"
            className="absolute inset-0 w-full h-full text-[#15803D]/14 dark:text-white/15"
            fill="currentColor"
            preserveAspectRatio="xMidYMid slice"
          >
            <circle cx="38" cy="64" r="2.2" />
            <circle cx="282" cy="96" r="2.6" />
            <circle cx="64" cy="196" r="1.8" />
            <circle cx="256" cy="242" r="2.1" />
            <circle cx="44" cy="336" r="2.5" />
            <circle cx="294" cy="364" r="1.9" />
            <circle cx="152" cy="48" r="1.6" />
            <circle cx="212" cy="148" r="1.7" />
          </svg>
        </>
      );

    case "valentine":
      return (
        <>
          <div className="absolute -top-20 -left-20 w-[360px] h-[360px] rounded-full bg-[#FB7185]/22 dark:bg-[#E11D48]/20 blur-[110px]" />
          <div className="absolute bottom-10 -right-20 w-[340px] h-[340px] rounded-full bg-[#F472B6]/20 dark:bg-[#BE123C]/18 blur-[110px]" />
        </>
      );

    case "flash-sale":
      return (
        <>
          <div className="absolute -top-24 -left-20 w-[360px] h-[360px] rounded-full bg-[#EF4444]/12 dark:bg-[#EF4444]/20 blur-[115px]" />
          <div className="absolute top-1/3 -right-24 w-[340px] h-[340px] rounded-full bg-[#F59E0B]/14 dark:bg-[#F59E0B]/16 blur-[120px]" />
          <div className="absolute -bottom-24 left-1/4 w-[360px] h-[360px] rounded-full bg-[#F97316]/10 dark:bg-[#6366F1]/16 blur-[120px]" />
        </>
      );
  }
}

/**
 * Seasonal artwork anchored to edges inside the Hero Profile Banner Card.
 * Positioned behind content (`z-0`) and kept soft enough that text always has crisp contrast.
 */
export function ThemeHeroDecorations({ theme }: { theme: ThemeTemplateId }) {
  switch (theme) {
    case "halloween":
      return (
        <div
          aria-hidden="true"
          className="pointer-events-none select-none absolute inset-0 overflow-hidden rounded-[inherit]"
        >
          {/* Subtle top-left web highlight inside hero */}
          <svg
            viewBox="0 0 90 90"
            className="absolute -top-1 -left-1 w-16 h-16 text-[#E9D5FF]/15"
            fill="none"
          >
            <path
              d="M0 0 L90 0 M0 0 L76 42 M0 0 L42 76 M0 0 L0 90 M32 0 Q24 24 0 32 M64 0 Q48 48 0 64"
              stroke="currentColor"
              strokeWidth="1.2"
            />
          </svg>

          {/* Flying bats + glowing pumpkins in right corner */}
          <svg
            viewBox="0 0 180 110"
            className="absolute right-0 bottom-0 h-full w-auto max-w-[46%] opacity-90"
            fill="none"
          >
            {/* Flying bats top-right */}
            <path
              d="M84 19 C88 12 96 14 98 20 C100 17 104 17 106 20 C108 14 116 12 120 19 C114 21 110 25 106 24 C104 26 100 26 98 24 C94 25 90 21 84 19 Z"
              fill="#140824"
              fillOpacity="0.65"
            />
            <path
              d="M126 30 C129 25 135 26 136 31 C138 29 140 29 142 31 C143 26 149 25 152 30 C148 31 145 34 142 33 C140 35 138 35 136 33 C133 34 130 31 126 30 Z"
              fill="#140824"
              fillOpacity="0.58"
            />
            <path
              d="M148 15 C150 11 155 12 156 16 C157 14 159 14 160 16 C161 12 166 11 168 15 C165 16 162 18 160 17 C159 19 157 19 156 17 C154 18 151 16 148 15 Z"
              fill="#140824"
              fillOpacity="0.5"
            />

            {/* Small left pumpkin */}
            <g transform="translate(88 68)">
              <path d="M16 4 C16 0 19 -1 21 1" stroke="#4D7C0F" strokeWidth="2.4" strokeLinecap="round" />
              <ellipse cx="16" cy="20" rx="15" ry="12" fill="#EA580C" />
              <ellipse cx="16" cy="20" rx="9" ry="12" fill="#F97316" />
              <polygon points="10,16 13,18 10,20" fill="#FEF08A" />
              <polygon points="22,16 19,18 22,20" fill="#FEF08A" />
              <path d="M10 24 Q16 28 22 24" stroke="#FEF08A" strokeWidth="2" strokeLinecap="round" />
            </g>

            {/* Main jack-o'-lantern pumpkin bottom-right */}
            <g transform="translate(120 52)">
              <path d="M24 6 C24 1 28 -1 31 2" stroke="#65A30D" strokeWidth="3.2" strokeLinecap="round" />
              <ellipse cx="24" cy="30" rx="23" ry="18" fill="#DC4A0A" />
              <ellipse cx="24" cy="30" rx="15" ry="18" fill="#F97316" />
              <ellipse cx="24" cy="30" rx="7" ry="18" fill="#FB923C" />
              <polygon points="13,22 20,25 14,28" fill="#FEF08A" />
              <polygon points="35,22 28,25 34,28" fill="#FEF08A" />
              <polygon points="24,26 22,30 26,30" fill="#FEF08A" />
              <path
                d="M12 34 L16 37 L20 35 L24 38 L28 35 L32 37 L36 34 Q24 44 12 34 Z"
                fill="#FEF08A"
              />
            </g>
          </svg>
        </div>
      );

    case "thanksgiving":
      return (
        <div
          aria-hidden="true"
          className="pointer-events-none select-none absolute inset-0 overflow-hidden rounded-[inherit]"
        >
          {/* Autumn maple & oak foliage cluster on right edge */}
          <svg
            viewBox="0 0 180 110"
            className="absolute right-0 bottom-0 h-full w-auto max-w-[44%] opacity-90"
            fill="none"
          >
            {/* Golden maple leaf top-right */}
            <path
              d="M142 6 L147 20 L160 16 L151 28 L165 34 L151 39 L155 49 L144 45 L142 58 L140 45 L129 49 L133 39 L119 34 L133 28 L124 16 L137 20 Z"
              fill="#F59E0B"
              fillOpacity="0.82"
            />
            {/* Deep crimson leaf behind */}
            <path
              d="M116 48 L120 59 L130 56 L124 66 L134 71 L123 75 L126 84 L117 80 L116 91 L114 80 L105 84 L108 75 L98 71 L108 66 L102 56 L112 59 Z"
              fill="#DC2626"
              fillOpacity="0.72"
            />
            {/* Warm orange oak leaf bottom-right */}
            <path
              d="M158 54 C166 56 172 64 168 74 C172 80 166 90 156 90 C152 96 142 96 138 88 C130 86 128 76 134 70 C130 62 138 54 146 58 C150 52 155 52 158 54 Z"
              fill="#EA580C"
              fillOpacity="0.85"
            />
            {/* Cute acorn accent */}
            <g transform="translate(132 76) rotate(18)">
              <ellipse cx="10" cy="13" rx="7" ry="8.5" fill="#D97706" />
              <path d="M2 8 C2 3 18 3 18 8 Z" fill="#78350F" />
              <path d="M10 1 L10 4" stroke="#78350F" strokeWidth="2" strokeLinecap="round" />
            </g>
          </svg>
        </div>
      );

    case "july4":
      return (
        <div
          aria-hidden="true"
          className="pointer-events-none select-none absolute inset-0 overflow-hidden rounded-[inherit]"
        >
          {/* Patriotic red/white/blue bunting triangles across top-left */}
          <svg
            viewBox="0 0 180 42"
            className="absolute top-0 left-0 w-36 sm:w-44 h-auto opacity-90"
            fill="none"
          >
            <path d="M0 0 L24 0 L10 18 Z" fill="#C82333" />
            <path d="M24 0 L48 0 L34 20 Z" fill="#FFFFFF" fillOpacity="0.92" />
            <path d="M48 0 L72 0 L58 18 Z" fill="#1D4ED8" />
            <path d="M72 0 L96 0 L82 16 Z" fill="#C82333" />
            <path d="M96 0 L120 0 L106 14 Z" fill="#FFFFFF" fillOpacity="0.85" />
          </svg>

          {/* Sparkling fireworks bursts on the right */}
          <svg
            viewBox="0 0 180 110"
            className="absolute right-0 top-0 h-full w-auto max-w-[46%] opacity-90"
            fill="none"
          >
            {/* Large silver-white firework burst */}
            <g stroke="#FFFFFF" strokeWidth="1.4" strokeLinecap="round" opacity="0.85">
              <line x1="138" y1="44" x2="138" y2="14" />
              <line x1="138" y1="44" x2="138" y2="74" />
              <line x1="138" y1="44" x2="108" y2="44" />
              <line x1="138" y1="44" x2="168" y2="44" />
              <line x1="138" y1="44" x2="117" y2="23" />
              <line x1="138" y1="44" x2="159" y2="23" />
              <line x1="138" y1="44" x2="117" y2="65" />
              <line x1="138" y1="44" x2="159" y2="65" />
            </g>
            {/* Red firework sparks */}
            <g stroke="#F87171" strokeWidth="1.6" strokeLinecap="round" opacity="0.9">
              <line x1="138" y1="44" x2="127" y2="18" />
              <line x1="138" y1="44" x2="164" y2="32" />
              <line x1="138" y1="44" x2="150" y2="70" />
              <line x1="138" y1="44" x2="112" y2="56" />
            </g>
            {/* Secondary small firework burst */}
            <g stroke="#93C5FD" strokeWidth="1.3" strokeLinecap="round" opacity="0.8">
              <line x1="100" y1="76" x2="100" y2="60" />
              <line x1="100" y1="76" x2="100" y2="92" />
              <line x1="100" y1="76" x2="84" y2="76" />
              <line x1="100" y1="76" x2="116" y2="76" />
              <line x1="100" y1="76" x2="89" y2="65" />
              <line x1="100" y1="76" x2="111" y2="87" />
              <line x1="100" y1="76" x2="111" y2="65" />
              <line x1="100" y1="76" x2="89" y2="87" />
            </g>
            <circle cx="138" cy="44" r="3" fill="#FFFFFF" />
            <circle cx="100" cy="76" r="2.2" fill="#FCA5A5" />
            <circle cx="162" cy="84" r="1.8" fill="#FFFFFF" opacity="0.7" />
            <circle cx="114" cy="24" r="1.5" fill="#FDE68A" opacity="0.8" />
          </svg>
        </div>
      );

    case "black-friday":
      return (
        <div
          aria-hidden="true"
          className="pointer-events-none select-none absolute inset-0 overflow-hidden rounded-[inherit]"
        >
          {/* Neon shopping bags & golden sparkles on the right */}
          <svg
            viewBox="0 0 180 110"
            className="absolute right-0 bottom-0 h-full w-auto max-w-[44%] opacity-92"
            fill="none"
          >
            {/* Golden sparkles */}
            <path
              d="M94 26 L96.5 32 L102.5 34.5 L96.5 37 L94 43 L91.5 37 L85.5 34.5 L91.5 32 Z"
              fill="#F8D477"
            />
            <path
              d="M158 18 L159.5 22 L163.5 23.5 L159.5 25 L158 29 L156.5 25 L152.5 23.5 L156.5 22 Z"
              fill="#22D3EE"
            />
            <circle cx="112" cy="22" r="2" fill="#F472B6" />
            <circle cx="98" cy="84" r="1.8" fill="#F8D477" />

            {/* Tall magenta neon shopping bag */}
            <g transform="translate(110 38)">
              <path
                d="M11 14 V10 C11 5.5 14.5 2 19 2 C23.5 2 27 5.5 27 10 V14"
                stroke="#F472B6"
                strokeWidth="2.2"
                strokeLinecap="round"
              />
              <rect
                x="4"
                y="14"
                width="30"
                height="40"
                rx="4"
                fill="#EC4899"
                fillOpacity="0.16"
                stroke="#EC4899"
                strokeWidth="2.2"
              />
            </g>

            {/* Front cyan neon shopping bag */}
            <g transform="translate(132 50)">
              <path
                d="M9 12 V8.5 C9 4.8 12 2 15.5 2 C19 2 22 4.8 22 8.5 V12"
                stroke="#67E8F9"
                strokeWidth="2.2"
                strokeLinecap="round"
              />
              <rect
                x="3"
                y="12"
                width="25"
                height="34"
                rx="4"
                fill="#06B6D4"
                fillOpacity="0.2"
                stroke="#22D3EE"
                strokeWidth="2.2"
              />
            </g>
          </svg>
        </div>
      );

    case "christmas":
      return (
        <div
          aria-hidden="true"
          className="pointer-events-none select-none absolute inset-0 overflow-hidden rounded-[inherit]"
        >
          {/* Pine sprig, holly berries, and snowflakes on right */}
          <svg
            viewBox="0 0 180 110"
            className="absolute right-0 top-0 h-full w-auto max-w-[44%] opacity-88"
            fill="none"
          >
            {/* Snowflake */}
            <g stroke="#FEF3C7" strokeWidth="1.5" strokeLinecap="round" opacity="0.82">
              <line x1="146" y1="24" x2="146" y2="50" />
              <line x1="133" y1="37" x2="159" y2="37" />
              <line x1="137" y1="28" x2="155" y2="46" />
              <line x1="155" y1="28" x2="137" y2="46" />
            </g>
            {/* Smaller snowflake */}
            <g stroke="#FFFFFF" strokeWidth="1.2" strokeLinecap="round" opacity="0.6">
              <line x1="108" y1="20" x2="108" y2="34" />
              <line x1="101" y1="27" x2="115" y2="27" />
              <line x1="103" y1="22" x2="113" y2="32" />
              <line x1="113" y1="22" x2="103" y2="32" />
            </g>
            {/* Evergreen holly leaves bottom-right */}
            <path
              d="M126 88 C134 74 150 72 166 78 C158 92 142 96 126 88 Z"
              fill="#15803D"
              fillOpacity="0.88"
            />
            <path
              d="M114 96 C118 82 132 76 146 78 C142 92 128 100 114 96 Z"
              fill="#166534"
              fillOpacity="0.9"
            />
            {/* Gold & ruby berries */}
            <circle cx="144" cy="78" r="4.2" fill="#FDE68A" />
            <circle cx="152" cy="83" r="4.2" fill="#FCA5A5" />
            <circle cx="143" cy="86" r="4.2" fill="#F59E0B" />
          </svg>
        </div>
      );

    case "valentine":
      return (
        <div
          aria-hidden="true"
          className="pointer-events-none select-none absolute inset-0 overflow-hidden rounded-[inherit]"
        >
          <svg
            viewBox="0 0 180 110"
            className="absolute right-0 bottom-0 h-full w-auto max-w-[44%] opacity-85"
            fill="none"
          >
            <path
              d="M144 68 C144 58 158 54 162 64 C166 54 180 58 180 68 C180 80 162 92 162 92 C162 92 144 80 144 68 Z"
              fill="#FDA4AF"
              fillOpacity="0.45"
            />
            <path
              d="M116 32 C116 25 126 22 129 29 C132 22 142 25 142 32 C142 40 129 49 129 49 C129 49 116 40 116 32 Z"
              fill="#FFE4EC"
              fillOpacity="0.35"
            />
            <path
              d="M104 68 C104 63 111 61 113 66 C115 61 122 63 122 68 C122 74 113 80 113 80 C113 80 104 74 104 68 Z"
              fill="#FBCFE8"
              fillOpacity="0.38"
            />
            <path
              d="M150 22 L152 27 L157 29 L152 31 L150 36 L148 31 L143 29 L148 27 Z"
              fill="#FFF1F5"
              fillOpacity="0.8"
            />
          </svg>
        </div>
      );

    case "flash-sale":
      return (
        <div
          aria-hidden="true"
          className="pointer-events-none select-none absolute inset-0 overflow-hidden rounded-[inherit]"
        >
          <svg
            viewBox="0 0 180 110"
            className="absolute right-0 bottom-0 h-full w-auto max-w-[44%] opacity-88"
            fill="none"
          >
            {/* Electric lightning bolt */}
            <path
              d="M148 12 L124 52 H142 L130 94 L164 46 H144 Z"
              fill="#FBBF24"
              fillOpacity="0.28"
              stroke="#FDE68A"
              strokeWidth="2"
              strokeLinejoin="round"
            />
            <path
              d="M112 24 L114 30 L120 32 L114 34 L112 40 L110 34 L104 32 L110 30 Z"
              fill="#FDBA74"
            />
            <circle cx="164" cy="78" r="2.5" fill="#FDE68A" />
          </svg>
        </div>
      );

    default:
      return null;
  }
}

/**
 * Subtle seasonal corner stickers/ribbons on each Store Card.
 * Kept crisp, small, and anchored at card corners so they never interfere with text or buttons.
 */
export function ThemeCardCornerDecor({
  theme,
  index,
}: {
  theme: ThemeTemplateId;
  index: number;
}) {
  switch (theme) {
    case "halloween": {
      const variant = index % 3;
      if (variant === 0) {
        // Tiny jack-o'-lantern in bottom-right
        return (
          <svg
            aria-hidden="true"
            viewBox="0 0 28 24"
            className="pointer-events-none select-none absolute bottom-1.5 right-2 w-6 h-5 opacity-85"
            fill="none"
          >
            <path d="M14 4 C14 1.5 16 1 17.5 2.5" stroke="#4D7C0F" strokeWidth="2" strokeLinecap="round" />
            <ellipse cx="14" cy="14" rx="11" ry="8.5" fill="#EA580C" />
            <ellipse cx="14" cy="14" rx="6.5" ry="8.5" fill="#F97316" />
            <polygon points="9,11 12,12.5 9.5,14" fill="#FEF08A" />
            <polygon points="19,11 16,12.5 18.5,14" fill="#FEF08A" />
            <path d="M9.5 17 Q14 20 18.5 17" stroke="#FEF08A" strokeWidth="1.6" strokeLinecap="round" />
          </svg>
        );
      }
      if (variant === 1) {
        // Mini flying bat in bottom-right
        return (
          <svg
            aria-hidden="true"
            viewBox="0 0 36 18"
            className="pointer-events-none select-none absolute bottom-2 right-2.5 w-7 h-3.5 text-[#3B1D5E]/80 dark:text-[#C4B5FD]/50"
            fill="currentColor"
          >
            <path d="M2 8 C6 2 13 4 15 9 C16.5 6.5 19.5 6.5 21 9 C23 4 30 2 34 8 C29 10 25 13 21 12 C19.5 14 16.5 14 15 12 C11 13 7 10 2 8 Z" />
          </svg>
        );
      }
      // Subtle spiderweb in bottom-right
      return (
        <svg
          aria-hidden="true"
          viewBox="0 0 42 42"
          className="pointer-events-none select-none absolute bottom-0 right-0 w-9 h-9 text-[#9A3412]/25 dark:text-[#C4B5FD]/22 rotate-180"
          fill="none"
        >
          <path
            d="M0 0 L42 0 M0 0 L34 22 M0 0 L22 34 M0 0 L0 42 M18 0 Q14 14 0 18 M34 0 Q26 26 0 34"
            stroke="currentColor"
            strokeWidth="1.2"
          />
        </svg>
      );
    }

    case "thanksgiving": {
      const rotationClass =
        index % 2 === 0
          ? "bottom-1.5 right-2 rotate-12"
          : "bottom-1.5 right-2 -rotate-18";
      const leafColor =
        index % 3 === 0
          ? "text-[#D97706]/55"
          : index % 3 === 1
            ? "text-[#C2410C]/50"
            : "text-[#65A30D]/48";
      return (
        <svg
          aria-hidden="true"
          viewBox="0 0 32 32"
          className={`pointer-events-none select-none absolute w-5 h-5 ${rotationClass} ${leafColor}`}
          fill="currentColor"
        >
          <path d="M16 2 L19 10 L26 8 L21 14 L28 17 L21 20 L23 25 L17 23 L16 30 L15 23 L9 25 L11 20 L4 17 L11 14 L6 8 L13 10 Z" />
        </svg>
      );
    }

    case "july4":
      return (
        <>
          {/* Classic patriotic red/white/navy corner ribbon accents */}
          <svg
            aria-hidden="true"
            viewBox="0 0 34 34"
            className="pointer-events-none select-none absolute top-0 left-0 w-7 h-7 opacity-90"
            fill="none"
          >
            <path d="M0 0 H14 L0 14 Z" fill="#1D4ED8" />
            <path d="M14 0 H20 L0 20 V14 Z" fill="#FFFFFF" />
            <path d="M20 0 H28 L0 28 V20 Z" fill="#C82333" />
          </svg>
          <svg
            aria-hidden="true"
            viewBox="0 0 34 34"
            className="pointer-events-none select-none absolute top-0 right-0 w-7 h-7 opacity-90 -scale-x-100"
            fill="none"
          >
            <path d="M0 0 H14 L0 14 Z" fill="#1D4ED8" />
            <path d="M14 0 H20 L0 20 V14 Z" fill="#FFFFFF" />
            <path d="M20 0 H28 L0 28 V20 Z" fill="#C82333" />
          </svg>
        </>
      );

    case "black-friday":
      return (
        <div
          aria-hidden="true"
          className="pointer-events-none select-none absolute inset-x-4 top-0 h-[1px] bg-gradient-to-r from-transparent via-[#F8D477]/55 to-transparent"
        />
      );

    case "christmas":
      return index % 2 === 0 ? (
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          className="pointer-events-none select-none absolute bottom-1.5 right-2 w-4 h-4 text-[#CA8A04]/45 dark:text-[#FDE68A]/35"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
        >
          <line x1="12" y1="3" x2="12" y2="21" />
          <line x1="3" y1="12" x2="21" y2="12" />
          <line x1="5.6" y1="5.6" x2="18.4" y2="18.4" />
          <line x1="18.4" y1="5.6" x2="5.6" y2="18.4" />
        </svg>
      ) : (
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          className="pointer-events-none select-none absolute bottom-1.5 right-2 w-4 h-4 opacity-75"
          fill="none"
        >
          <path d="M4 16 C8 10 14 9 20 12 C16 18 10 20 4 16 Z" fill="#15803D" />
          <circle cx="15" cy="11" r="2.2" fill="#DC2626" />
          <circle cx="18" cy="14" r="2.2" fill="#EF4444" />
        </svg>
      );

    case "valentine":
      return (
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          className="pointer-events-none select-none absolute bottom-1.5 right-2 w-4 h-4 text-[#FB7185]/45"
          fill="currentColor"
        >
          <path d="M12 20 C12 20 4 14.2 4 8.8 C4 6 6.2 4 8.8 4 C10.4 4 11.5 4.9 12 6 C12.5 4.9 13.6 4 15.2 4 C17.8 4 20 6 20 8.8 C20 14.2 12 20 12 20 Z" />
        </svg>
      );

    case "flash-sale":
      return (
        <div
          aria-hidden="true"
          className="pointer-events-none select-none absolute inset-x-4 top-0 h-[1px] bg-gradient-to-r from-transparent via-[#F97316]/60 to-transparent"
        />
      );

    default:
      return null;
  }
}
