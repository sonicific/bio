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
          <div className="absolute -top-20 -left-20 w-[340px] h-[340px] rounded-full bg-[#9333EA]/16 dark:bg-[#9333EA]/26 blur-[105px]" />
          <div className="absolute top-1/4 -right-24 w-[320px] h-[320px] rounded-full bg-[#F97316]/14 dark:bg-[#F97316]/18 blur-[110px]" />
          <div className="absolute -bottom-24 left-1/3 w-[360px] h-[360px] rounded-full bg-[#6B21A8]/12 dark:bg-[#6B21A8]/24 blur-[110px]" />

          {/* Top-left delicate spiderweb */}
          <svg
            aria-hidden="true"
            viewBox="0 0 180 180"
            className="absolute top-0 left-0 w-36 h-36 sm:w-52 sm:h-52 text-[#7C3AED]/12 dark:text-[#C4B5FD]/18"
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
            className="absolute top-0 right-0 w-36 h-36 sm:w-52 sm:h-52 text-[#7C3AED]/12 dark:text-[#C4B5FD]/18 -scale-x-100"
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
          <div className="absolute -top-24 -left-16 w-[380px] h-[380px] rounded-full bg-[#F59E0B]/16 dark:bg-[#D97706]/20 blur-[115px]" />
          <div className="absolute top-1/3 -right-20 w-[340px] h-[340px] rounded-full bg-[#EA580C]/12 dark:bg-[#9A3412]/22 blur-[115px]" />
          <div className="absolute -bottom-24 left-1/4 w-[360px] h-[360px] rounded-full bg-[#B45309]/10 dark:bg-[#7C2D12]/24 blur-[115px]" />

          {/* Subtle botanical autumn leaves along outer margins */}
          <svg
            aria-hidden="true"
            viewBox="0 0 64 64"
            className="absolute top-14 left-3 sm:left-10 w-10 h-10 text-[#C2410C]/14 dark:text-[#FDE68A]/16 -rotate-12"
            fill="currentColor"
          >
            <path d="M32 4 L37 18 L50 14 L42 26 L56 32 L42 38 L46 48 L34 45 L32 60 L30 45 L18 48 L22 38 L8 32 L22 26 L14 14 L27 18 Z" />
          </svg>
          <svg
            aria-hidden="true"
            viewBox="0 0 64 64"
            className="absolute top-1/3 right-2 sm:right-12 w-11 h-11 text-[#B45309]/12 dark:text-[#FED7AA]/14 rotate-24"
            fill="currentColor"
          >
            <path d="M32 4 L37 18 L50 14 L42 26 L56 32 L42 38 L46 48 L34 45 L32 60 L30 45 L18 48 L22 38 L8 32 L22 26 L14 14 L27 18 Z" />
          </svg>
          <svg
            aria-hidden="true"
            viewBox="0 0 64 64"
            className="absolute bottom-20 left-5 sm:left-14 w-9 h-9 text-[#4D7C0F]/12 dark:text-[#FDE68A]/14 rotate-45"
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
          <div className="dark:hidden absolute -bottom-24 right-0 w-[340px] h-[340px] rounded-full bg-[#93C5FD]/25 blur-[110px]" />
        </>
      );

    case "black-friday":
      return (
        <>
          <div className="absolute -top-24 -left-24 w-[380px] h-[380px] rounded-full bg-[#E5B84B]/16 dark:bg-[#E5B84B]/12 blur-[120px]" />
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
          <div className="absolute top-1/2 left-1/3 w-[280px] h-[280px] rounded-full bg-[#FDE68A]/18 dark:bg-[#F59E0B]/8 blur-[115px]" />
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

    case "new-year":
      return (
        <>
          <div className="absolute -top-24 -left-20 w-[380px] h-[380px] rounded-full bg-[#E5B84B]/18 dark:bg-[#E5B84B]/16 blur-[115px]" />
          <div className="absolute top-1/3 -right-24 w-[350px] h-[350px] rounded-full bg-[#3B82F6]/12 dark:bg-[#3B82F6]/16 blur-[120px]" />
          <div className="absolute -bottom-24 left-1/4 w-[360px] h-[360px] rounded-full bg-[#F5D076]/14 dark:bg-[#1E3A8A]/24 blur-[120px]" />
          {/* Delicate gala stardust & diamond confetti */}
          <svg
            aria-hidden="true"
            viewBox="0 0 360 460"
            className="absolute inset-0 w-full h-full text-[#C8962E]/22 dark:text-[#F8DA82]/26"
            fill="currentColor"
            preserveAspectRatio="xMidYMid slice"
          >
            <path d="M44 74 L46 80 L52 82 L46 84 L44 90 L42 84 L36 82 L42 80 Z" />
            <path d="M312 118 L314.5 125 L321.5 127.5 L314.5 130 L312 137 L309.5 130 L302.5 127.5 L309.5 125 Z" />
            <path d="M58 312 L60 317 L65 319 L60 321 L58 326 L56 321 L51 319 L56 317 Z" />
            <circle cx="290" cy="340" r="2.2" />
            <circle cx="88" cy="186" r="1.8" />
            <circle cx="268" cy="212" r="1.6" />
            <circle cx="322" cy="56" r="1.9" />
            <circle cx="36" cy="404" r="2" />
          </svg>
        </>
      );

    case "easter":
      return (
        <>
          <div className="absolute -top-20 -left-20 w-[360px] h-[360px] rounded-full bg-[#C4B5FD]/30 dark:bg-[#8B5CF6]/20 blur-[110px]" />
          <div className="absolute top-1/3 -right-24 w-[340px] h-[340px] rounded-full bg-[#A7F3D0]/30 dark:bg-[#10B981]/14 blur-[115px]" />
          <div className="absolute -bottom-24 left-1/4 w-[360px] h-[360px] rounded-full bg-[#FDE68A]/26 dark:bg-[#EC4899]/14 blur-[115px]" />
        </>
      );

    case "mother-day":
      return (
        <>
          <div className="absolute -top-20 -left-20 w-[360px] h-[360px] rounded-full bg-[#F5C6D4]/32 dark:bg-[#BE3E63]/20 blur-[110px]" />
          <div className="absolute top-1/3 -right-24 w-[340px] h-[340px] rounded-full bg-[#F3D5BE]/32 dark:bg-[#C2855A]/16 blur-[115px]" />
          <div className="absolute -bottom-24 left-1/4 w-[340px] h-[340px] rounded-full bg-[#C6E5D9]/24 dark:bg-[#3F7A68]/16 blur-[115px]" />
        </>
      );

    case "father-day":
      return (
        <>
          <div className="absolute -top-24 -left-20 w-[380px] h-[380px] rounded-full bg-[#1E3A5F]/12 dark:bg-[#2563EB]/16 blur-[115px]" />
          <div className="absolute top-1/3 -right-24 w-[340px] h-[340px] rounded-full bg-[#D9822B]/14 dark:bg-[#D9822B]/14 blur-[120px]" />
          <div className="absolute -bottom-24 left-1/4 w-[360px] h-[360px] rounded-full bg-[#64748B]/12 dark:bg-[#1E293B]/30 blur-[120px]" />
          {/* Subtle architectural herringbone hairline pattern */}
          <svg
            aria-hidden="true"
            className="absolute inset-0 w-full h-full opacity-[0.045] dark:opacity-[0.06] text-[#1E3A5F] dark:text-[#93C5FD]"
          >
            <defs>
              <pattern
                id="father-day-grid"
                width="36"
                height="36"
                patternUnits="userSpaceOnUse"
              >
                <path
                  d="M36 0 L0 36 M-9 9 L9 -9 M27 45 L45 27"
                  stroke="currentColor"
                  strokeWidth="1"
                  fill="none"
                />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#father-day-grid)" />
          </svg>
        </>
      );

    case "back-to-school":
      return (
        <>
          <div className="absolute -top-24 -left-20 w-[360px] h-[360px] rounded-full bg-[#3B82F6]/16 dark:bg-[#2563EB]/20 blur-[110px]" />
          <div className="absolute top-1/3 -right-24 w-[340px] h-[340px] rounded-full bg-[#F59E0B]/14 dark:bg-[#F59E0B]/14 blur-[115px]" />
          <div className="absolute -bottom-24 left-1/4 w-[360px] h-[360px] rounded-full bg-[#14B8A6]/12 dark:bg-[#0F766E]/18 blur-[115px]" />
          {/* Subtle editorial notebook dot-grid */}
          <svg
            aria-hidden="true"
            className="absolute inset-0 w-full h-full opacity-[0.18] dark:opacity-[0.12] text-[#2563EB] dark:text-[#93C5FD]"
          >
            <defs>
              <pattern
                id="bts-dot-grid"
                width="24"
                height="24"
                patternUnits="userSpaceOnUse"
              >
                <circle cx="2" cy="2" r="1" fill="currentColor" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#bts-dot-grid)" />
          </svg>
        </>
      );

    case "labor-day":
      return (
        <>
          <div className="absolute -top-24 -left-16 w-[380px] h-[380px] rounded-full bg-[#FDBA74]/26 dark:bg-[#EA580C]/16 blur-[115px]" />
          <div className="absolute top-1/3 -right-20 w-[360px] h-[360px] rounded-full bg-[#F07148]/18 dark:bg-[#DC5338]/16 blur-[115px]" />
          <div className="absolute -bottom-24 left-1/4 w-[380px] h-[380px] rounded-full bg-[#56CBE0]/22 dark:bg-[#0E6476]/24 blur-[115px]" />
        </>
      );

    case "cyber-monday":
      return (
        <>
          <div className="absolute -top-24 -left-24 w-[380px] h-[380px] rounded-full bg-[#06B6D4]/16 dark:bg-[#06B6D4]/18 blur-[120px]" />
          <div className="absolute top-1/4 -right-28 w-[360px] h-[360px] rounded-full bg-[#6366F1]/14 dark:bg-[#6366F1]/22 blur-[125px]" />
          <div className="absolute -bottom-24 left-1/4 w-[380px] h-[380px] rounded-full bg-[#A855F7]/10 dark:bg-[#A855F7]/16 blur-[125px]" />
          {/* Precision neo-cyber grid lines */}
          <svg
            aria-hidden="true"
            className="absolute inset-0 w-full h-full opacity-[0.06] dark:opacity-[0.09] text-[#4F46E5] dark:text-[#22D3EE]"
          >
            <defs>
              <pattern
                id="cyber-monday-grid"
                width="44"
                height="44"
                patternUnits="userSpaceOnUse"
              >
                <path
                  d="M44 0 L0 0 0 44"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="0.9"
                />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#cyber-monday-grid)" />
          </svg>
        </>
      );

    case "prime-day":
      return (
        <>
          <div className="absolute -top-24 -left-20 w-[380px] h-[380px] rounded-full bg-[#00A8E1]/16 dark:bg-[#00A8E1]/20 blur-[115px]" />
          <div className="absolute top-1/3 -right-24 w-[340px] h-[340px] rounded-full bg-[#FF9900]/14 dark:bg-[#FF9900]/14 blur-[120px]" />
          <div className="absolute -bottom-24 left-1/4 w-[360px] h-[360px] rounded-full bg-[#0284C7]/12 dark:bg-[#1D4ED8]/20 blur-[120px]" />
        </>
      );

    case "super-bowl":
      return (
        <>
          <div className="absolute -top-28 left-1/2 -translate-x-1/2 w-[460px] h-[300px] rounded-full bg-[#16A34A]/14 dark:bg-[#22C55E]/18 blur-[120px]" />
          <div className="absolute top-1/3 -right-24 w-[340px] h-[340px] rounded-full bg-[#EAB308]/12 dark:bg-[#EAB308]/14 blur-[120px]" />
          <div className="absolute -bottom-24 -left-20 w-[360px] h-[360px] rounded-full bg-[#15803D]/12 dark:bg-[#14532D]/26 blur-[120px]" />
          {/* Subtle stadium yard-line ticks along outer side edges */}
          <svg
            aria-hidden="true"
            viewBox="0 0 360 480"
            className="absolute inset-0 w-full h-full text-[#15803D]/10 dark:text-[#FACC15]/10"
            fill="none"
            preserveAspectRatio="xMidYMid slice"
          >
            <g stroke="currentColor" strokeWidth="1.2" strokeLinecap="round">
              <line x1="12" y1="80" x2="26" y2="80" />
              <line x1="12" y1="120" x2="20" y2="120" />
              <line x1="12" y1="160" x2="26" y2="160" />
              <line x1="12" y1="200" x2="20" y2="200" />
              <line x1="12" y1="240" x2="26" y2="240" />
              <line x1="12" y1="280" x2="20" y2="280" />
              <line x1="12" y1="320" x2="26" y2="320" />
              <line x1="334" y1="80" x2="348" y2="80" />
              <line x1="340" y1="120" x2="348" y2="120" />
              <line x1="334" y1="160" x2="348" y2="160" />
              <line x1="340" y1="200" x2="348" y2="200" />
              <line x1="334" y1="240" x2="348" y2="240" />
              <line x1="340" y1="280" x2="348" y2="280" />
              <line x1="334" y1="320" x2="348" y2="320" />
            </g>
          </svg>
        </>
      );
  }
}

/**
 * Seasonal artwork anchored to edges inside the Hero Profile Banner Card.
 * Positioned behind content (`z-0`) and kept refined so text always has crisp contrast.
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
            className="absolute -top-1 -left-1 w-16 h-16 text-[#E9D5FF]/16"
            fill="none"
          >
            <path
              d="M0 0 L90 0 M0 0 L76 42 M0 0 L42 76 M0 0 L0 90 M32 0 Q24 24 0 32 M64 0 Q48 48 0 64"
              stroke="currentColor"
              strokeWidth="1.1"
            />
          </svg>

          {/* Glowing crescent moon, bats & jack-o'-lantern in right corner */}
          <svg
            viewBox="0 0 180 110"
            className="absolute right-0 bottom-0 h-full w-auto max-w-[46%] opacity-90"
            fill="none"
          >
            {/* Soft harvest crescent moon */}
            <path
              d="M150 14 A16 16 0 1 0 166 36 A13 13 0 1 1 150 14 Z"
              fill="#FDE68A"
              fillOpacity="0.34"
            />

            {/* Minimal flying bats */}
            <path
              d="M90 24 C94 17 101 19 103 24 C105 21 109 21 111 24 C113 19 120 17 124 24 C118 26 115 29 111 28 C109 30 105 30 103 28 C99 29 96 26 90 24 Z"
              fill="#140824"
              fillOpacity="0.62"
            />
            <path
              d="M124 38 C127 33 132 34 133 38 C135 36 137 36 139 38 C140 34 145 33 148 38 C144 39 142 42 139 41 C137 42 135 42 133 41 C130 42 128 39 124 38 Z"
              fill="#140824"
              fillOpacity="0.54"
            />

            {/* Main jack-o'-lantern pumpkin bottom-right */}
            <g transform="translate(116 54)">
              <path
                d="M24 6 C24 1 28 -1 31 2"
                stroke="#65A30D"
                strokeWidth="3"
                strokeLinecap="round"
              />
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
          {/* Editorial autumn botanical cluster on right edge */}
          <svg
            viewBox="0 0 180 110"
            className="absolute right-0 bottom-0 h-full w-auto max-w-[44%] opacity-90"
            fill="none"
          >
            {/* Golden maple leaf top-right */}
            <path
              d="M142 8 L147 22 L160 18 L151 30 L165 36 L151 41 L155 51 L144 47 L142 60 L140 47 L129 51 L133 41 L119 36 L133 30 L124 18 L137 22 Z"
              fill="#F59E0B"
              fillOpacity="0.82"
            />
            {/* Fine golden leaf vein */}
            <path
              d="M142 16 V54 M142 36 L128 30 M142 36 L156 30"
              stroke="#FEF3C7"
              strokeWidth="0.9"
              strokeOpacity="0.45"
            />
            {/* Warm spiced oak silhouette */}
            <path
              d="M158 56 C166 58 172 66 168 76 C172 82 166 92 156 92 C152 98 142 98 138 90 C130 88 128 78 134 72 C130 64 138 56 146 60 C150 54 155 54 158 56 Z"
              fill="#EA580C"
              fillOpacity="0.78"
            />
            {/* Minimalist wheat stalk curve */}
            <path
              d="M104 96 Q114 68 126 48"
              stroke="#FDE68A"
              strokeWidth="1.2"
              strokeOpacity="0.55"
              strokeLinecap="round"
            />
            <ellipse
              cx="116"
              cy="64"
              rx="3"
              ry="6"
              transform="rotate(-30 116 64)"
              fill="#FDE68A"
              fillOpacity="0.45"
            />
            <ellipse
              cx="124"
              cy="54"
              rx="2.8"
              ry="5.5"
              transform="rotate(-24 124 54)"
              fill="#FDE68A"
              fillOpacity="0.5"
            />
          </svg>
        </div>
      );

    case "july4":
      return (
        <div
          aria-hidden="true"
          className="pointer-events-none select-none absolute inset-0 overflow-hidden rounded-[inherit]"
        >
          {/* Sleek top-left diagonal Americana ribbon */}
          <svg
            viewBox="0 0 110 42"
            className="absolute top-0 left-0 w-24 h-auto opacity-85"
            fill="none"
          >
            <path d="M0 0 H22 L0 22 Z" fill="#C82333" />
            <path d="M22 0 H30 L0 30 V22 Z" fill="#FFFFFF" fillOpacity="0.9" />
            <path d="M30 0 H40 L0 40 V30 Z" fill="#60A5FA" fillOpacity="0.55" />
          </svg>

          {/* Precision celebratory fireworks starbursts */}
          <svg
            viewBox="0 0 180 110"
            className="absolute right-0 top-0 h-full w-auto max-w-[46%] opacity-90"
            fill="none"
          >
            <g stroke="#FFFFFF" strokeWidth="1.3" strokeLinecap="round" opacity="0.82">
              <line x1="138" y1="44" x2="138" y2="14" />
              <line x1="138" y1="44" x2="138" y2="74" />
              <line x1="138" y1="44" x2="108" y2="44" />
              <line x1="138" y1="44" x2="168" y2="44" />
              <line x1="138" y1="44" x2="117" y2="23" />
              <line x1="138" y1="44" x2="159" y2="23" />
              <line x1="138" y1="44" x2="117" y2="65" />
              <line x1="138" y1="44" x2="159" y2="65" />
            </g>
            <g stroke="#F87171" strokeWidth="1.5" strokeLinecap="round" opacity="0.9">
              <line x1="138" y1="44" x2="127" y2="18" />
              <line x1="138" y1="44" x2="164" y2="32" />
              <line x1="138" y1="44" x2="150" y2="70" />
              <line x1="138" y1="44" x2="112" y2="56" />
            </g>
            <g stroke="#93C5FD" strokeWidth="1.2" strokeLinecap="round" opacity="0.78">
              <line x1="100" y1="76" x2="100" y2="60" />
              <line x1="100" y1="76" x2="100" y2="92" />
              <line x1="100" y1="76" x2="84" y2="76" />
              <line x1="100" y1="76" x2="116" y2="76" />
              <line x1="100" y1="76" x2="89" y2="65" />
              <line x1="100" y1="76" x2="111" y2="87" />
              <line x1="100" y1="76" x2="111" y2="65" />
              <line x1="100" y1="76" x2="89" y2="87" />
            </g>
            <circle cx="138" cy="44" r="2.8" fill="#FFFFFF" />
            <circle cx="100" cy="76" r="2" fill="#FCA5A5" />
            <circle cx="162" cy="84" r="1.8" fill="#FFFFFF" opacity="0.72" />
            <circle cx="114" cy="24" r="1.6" fill="#FDE68A" opacity="0.85" />
          </svg>
        </div>
      );

    case "black-friday":
      return (
        <div
          aria-hidden="true"
          className="pointer-events-none select-none absolute inset-0 overflow-hidden rounded-[inherit]"
        >
          {/* Neon shopping bags & champagne diamond glints */}
          <svg
            viewBox="0 0 180 110"
            className="absolute right-0 bottom-0 h-full w-auto max-w-[44%] opacity-92"
            fill="none"
          >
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

            <g transform="translate(110 38)">
              <path
                d="M11 14 V10 C11 5.5 14.5 2 19 2 C23.5 2 27 5.5 27 10 V14"
                stroke="#F472B6"
                strokeWidth="2.1"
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
                strokeWidth="2.1"
              />
            </g>

            <g transform="translate(132 50)">
              <path
                d="M9 12 V8.5 C9 4.8 12 2 15.5 2 C19 2 22 4.8 22 8.5 V12"
                stroke="#67E8F9"
                strokeWidth="2.1"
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
                strokeWidth="2.1"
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
          {/* Fine crystalline snowflake, delicate pine needles & ornaments */}
          <svg
            viewBox="0 0 180 110"
            className="absolute right-0 top-0 h-full w-auto max-w-[44%] opacity-90"
            fill="none"
          >
            {/* Geometric 8-point snowflake with crystalline tips */}
            <g stroke="#FEF3C7" strokeWidth="1.4" strokeLinecap="round" opacity="0.88">
              <line x1="146" y1="18" x2="146" y2="52" />
              <line x1="129" y1="35" x2="163" y2="35" />
              <line x1="134" y1="23" x2="158" y2="47" />
              <line x1="158" y1="23" x2="134" y2="47" />
              <path d="M142 22 L146 26 L150 22 M142 48 L146 44 L150 48" />
              <path d="M133 31 L137 35 L133 39 M159 31 L155 35 L159 39" />
            </g>
            {/* Secondary delicate sparkle star */}
            <path
              d="M108 18 L110 24 L116 26 L110 28 L108 34 L106 28 L100 26 L106 24 Z"
              fill="#FDE68A"
              fillOpacity="0.72"
            />
            {/* Minimalist pine bough arc + golden ornament bauble */}
            <path
              d="M112 96 Q138 78 168 72"
              stroke="#4ADE80"
              strokeWidth="1.6"
              strokeOpacity="0.58"
              strokeLinecap="round"
            />
            <path
              d="M126 88 L120 79 M138 82 L134 72 M152 77 L149 68 M136 84 L142 93 M150 78 L156 87"
              stroke="#86EFAC"
              strokeWidth="1.2"
              strokeOpacity="0.5"
              strokeLinecap="round"
            />
            <circle
              cx="148"
              cy="86"
              r="7.5"
              fill="#F59E0B"
              fillOpacity="0.32"
              stroke="#FDE68A"
              strokeWidth="1.4"
            />
            <circle cx="134" cy="91" r="4.5" fill="#FCA5A5" fillOpacity="0.72" />
            <circle cx="161" cy="79" r="3.2" fill="#FDE68A" fillOpacity="0.85" />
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
            className="absolute right-0 bottom-0 h-full w-auto max-w-[44%] opacity-88"
            fill="none"
          >
            {/* Delicate rose-gold silk ribbon curve */}
            <path
              d="M96 96 C118 82 126 56 156 44"
              stroke="#FDE68A"
              strokeWidth="1.2"
              strokeOpacity="0.45"
              strokeLinecap="round"
            />
            <path
              d="M142 66 C142 56 156 52 160 62 C164 52 178 56 178 66 C178 78 160 90 160 90 C160 90 142 78 142 66 Z"
              fill="#FDA4AF"
              fillOpacity="0.46"
              stroke="#FFE4EC"
              strokeWidth="1.1"
              strokeOpacity="0.5"
            />
            <path
              d="M114 30 C114 23 124 20 127 27 C130 20 140 23 140 30 C140 38 127 47 127 47 C127 47 114 38 114 30 Z"
              fill="#FFE4EC"
              fillOpacity="0.35"
            />
            <path
              d="M104 68 C104 63 111 61 113 66 C115 61 122 63 122 68 C122 74 113 80 113 80 C113 80 104 74 104 68 Z"
              fill="#FBCFE8"
              fillOpacity="0.38"
            />
            <path
              d="M150 20 L152 25 L157 27 L152 29 L150 34 L148 29 L143 27 L148 25 Z"
              fill="#FEF3C7"
              fillOpacity="0.85"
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
            className="absolute right-0 bottom-0 h-full w-auto max-w-[44%] opacity-90"
            fill="none"
          >
            {/* Kinetic speed accent lines */}
            <path
              d="M92 24 L112 24 M84 44 L106 44 M96 76 L116 76"
              stroke="#FDBA74"
              strokeWidth="1.2"
              strokeOpacity="0.38"
              strokeLinecap="round"
            />
            {/* Faceted electric lightning bolt */}
            <path
              d="M148 12 L124 52 H142 L130 94 L164 46 H144 Z"
              fill="#FBBF24"
              fillOpacity="0.3"
              stroke="#FDE68A"
              strokeWidth="2"
              strokeLinejoin="round"
            />
            <path
              d="M112 22 L114 28 L120 30 L114 32 L112 38 L110 32 L104 30 L110 28 Z"
              fill="#FDBA74"
            />
            <circle cx="164" cy="78" r="2.5" fill="#FDE68A" />
          </svg>
        </div>
      );

    case "new-year":
      return (
        <div
          aria-hidden="true"
          className="pointer-events-none select-none absolute inset-0 overflow-hidden rounded-[inherit]"
        >
          {/* Art Deco champagne starburst fireworks & floating diamond confetti */}
          <svg
            viewBox="0 0 180 110"
            className="absolute right-0 top-0 h-full w-auto max-w-[46%] opacity-92"
            fill="none"
          >
            {/* Art Deco corner geometric arc */}
            <circle
              cx="144"
              cy="48"
              r="34"
              stroke="#F5D076"
              strokeWidth="0.9"
              strokeOpacity="0.22"
              strokeDasharray="3 5"
            />
            {/* Main champagne starburst */}
            <g stroke="#F8DA82" strokeWidth="1.4" strokeLinecap="round" opacity="0.88">
              <line x1="144" y1="48" x2="144" y2="14" />
              <line x1="144" y1="48" x2="144" y2="82" />
              <line x1="144" y1="48" x2="110" y2="48" />
              <line x1="144" y1="48" x2="178" y2="48" />
              <line x1="144" y1="48" x2="122" y2="26" />
              <line x1="144" y1="48" x2="166" y2="26" />
              <line x1="144" y1="48" x2="122" y2="70" />
              <line x1="144" y1="48" x2="166" y2="70" />
            </g>
            {/* Silver-white secondary rays */}
            <g stroke="#E2E8F0" strokeWidth="1.1" strokeLinecap="round" opacity="0.7">
              <line x1="144" y1="48" x2="132" y2="22" />
              <line x1="144" y1="48" x2="170" y2="36" />
              <line x1="144" y1="48" x2="156" y2="74" />
              <line x1="144" y1="48" x2="118" y2="60" />
            </g>
            <circle cx="144" cy="48" r="3.4" fill="#FFF7D6" />
            {/* Crisp 4-point gala sparkle & floating diamonds */}
            <path
              d="M104 22 L106.5 28 L112.5 30.5 L106.5 33 L104 39 L101.5 33 L95.5 30.5 L101.5 28 Z"
              fill="#F8DA82"
              fillOpacity="0.88"
            />
            <polygon
              points="106,76 110,80 106,84 102,80"
              fill="#93C5FD"
              fillOpacity="0.65"
            />
            <polygon
              points="126,88 129,91 126,94 123,91"
              fill="#F8DA82"
              fillOpacity="0.75"
            />
            <circle cx="168" cy="84" r="2" fill="#FFF7D6" fillOpacity="0.72" />
          </svg>
        </div>
      );

    case "easter":
      return (
        <div
          aria-hidden="true"
          className="pointer-events-none select-none absolute inset-0 overflow-hidden rounded-[inherit]"
        >
          {/* Minimalist Parisian spring tulip & decorative geometric Easter egg */}
          <svg
            viewBox="0 0 180 110"
            className="absolute right-0 bottom-0 h-full w-auto max-w-[44%] opacity-90"
            fill="none"
          >
            {/* Soft botanical spring sparkle */}
            <path
              d="M106 20 L108 25 L113 27 L108 29 L106 34 L104 29 L99 27 L104 25 Z"
              fill="#FEF08A"
              fillOpacity="0.88"
            />
            <circle cx="164" cy="24" r="2.2" fill="#A7F3D0" fillOpacity="0.75" />

            {/* Stylized botanical tulip stem on left */}
            <path
              d="M116 96 Q116 74 120 56"
              stroke="#A7F3D0"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeOpacity="0.78"
            />
            <path
              d="M116 82 C106 78 104 68 112 66 C115 71 116 76 116 82 Z"
              fill="#6EE7B7"
              fillOpacity="0.45"
            />
            <path
              d="M112 52 C112 42 120 38 120 48 C120 38 128 42 128 52 C128 58 124 62 120 62 C116 62 112 58 112 52 Z"
              fill="#FBCFE8"
              fillOpacity="0.72"
            />

            {/* Elegant patterned geometric Easter egg */}
            <g transform="translate(132 42)">
              <path
                d="M18 4 C28 4 34 20 34 33 C34 45 27 52 18 52 C9 52 2 45 2 33 C2 20 8 4 18 4 Z"
                fill="#FEF9C3"
                fillOpacity="0.22"
                stroke="#FDE68A"
                strokeWidth="1.6"
              />
              <path
                d="M4 26 L10 21 L18 26 L26 21 L32 26"
                stroke="#DDD6FE"
                strokeWidth="1.4"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M4 36 Q18 42 32 36"
                stroke="#A7F3D0"
                strokeWidth="1.4"
                strokeLinecap="round"
              />
              <circle cx="18" cy="14" r="2" fill="#FBCFE8" />
            </g>
          </svg>
        </div>
      );

    case "mother-day":
      return (
        <div
          aria-hidden="true"
          className="pointer-events-none select-none absolute inset-0 overflow-hidden rounded-[inherit]"
        >
          {/* Fine-line luxury botanical peony bloom & eucalyptus sprig */}
          <svg
            viewBox="0 0 180 110"
            className="absolute right-0 bottom-0 h-full w-auto max-w-[44%] opacity-90"
            fill="none"
          >
            {/* Graceful eucalyptus stem & leaves */}
            <path
              d="M104 98 Q126 70 156 26"
              stroke="#F2CDBB"
              strokeWidth="1.3"
              strokeOpacity="0.55"
              strokeLinecap="round"
            />
            <ellipse
              cx="118"
              cy="76"
              rx="6"
              ry="9"
              transform="rotate(-40 118 76)"
              fill="#A7DFCD"
              fillOpacity="0.32"
              stroke="#C6EFE2"
              strokeWidth="1"
              strokeOpacity="0.55"
            />
            <ellipse
              cx="134"
              cy="52"
              rx="5.5"
              ry="8.5"
              transform="rotate(35 134 52)"
              fill="#A7DFCD"
              fillOpacity="0.3"
              stroke="#C6EFE2"
              strokeWidth="1"
              strokeOpacity="0.55"
            />
            {/* Layered botanical peony blossom bottom-right */}
            <g transform="translate(128 52)">
              <circle
                cx="22"
                cy="24"
                r="17"
                fill="#FCE7EE"
                fillOpacity="0.16"
                stroke="#FBCFE8"
                strokeWidth="1.2"
                strokeOpacity="0.58"
              />
              <path
                d="M22 10 C29 10 34 16 32 23 C36 27 32 35 25 35 C20 39 12 36 12 29 C8 25 11 16 17 15 C18 11 20 10 22 10 Z"
                fill="#FBCFE8"
                fillOpacity="0.26"
                stroke="#FFF1F5"
                strokeWidth="1.2"
                strokeOpacity="0.65"
              />
              <circle
                cx="22"
                cy="24"
                r="6.5"
                fill="#F4D3C2"
                fillOpacity="0.45"
                stroke="#FFF8F5"
                strokeWidth="1"
              />
              <circle cx="22" cy="24" r="2.2" fill="#FFF8F5" />
            </g>
            {/* Pearl & rose-gold glint */}
            <path
              d="M116 24 L117.8 28.5 L122.3 30.3 L117.8 32.1 L116 36.6 L114.2 32.1 L109.7 30.3 L114.2 28.5 Z"
              fill="#FDE8DC"
              fillOpacity="0.82"
            />
            <circle cx="164" cy="26" r="2" fill="#F4D3C2" fillOpacity="0.72" />
          </svg>
        </div>
      );

    case "father-day":
      return (
        <div
          aria-hidden="true"
          className="pointer-events-none select-none absolute inset-0 overflow-hidden rounded-[inherit]"
        >
          {/* Tailored precision chronograph watch dial & compass geometry */}
          <svg
            viewBox="0 0 180 110"
            className="absolute right-0 top-0 h-full w-auto max-w-[44%] opacity-88"
            fill="none"
          >
            {/* Subtle tailored diagonal pinstripe accents */}
            <path
              d="M96 0 L132 110 M112 0 L148 110"
              stroke="#F3B05C"
              strokeWidth="0.8"
              strokeOpacity="0.14"
            />
            {/* Minimalist architectural watch / compass dial */}
            <g transform="translate(142 56)">
              <circle
                cx="0"
                cy="0"
                r="31"
                stroke="#E5A254"
                strokeWidth="1.4"
                strokeOpacity="0.55"
              />
              <circle
                cx="0"
                cy="0"
                r="24"
                stroke="#93C5FD"
                strokeWidth="0.9"
                strokeOpacity="0.35"
                strokeDasharray="2 4"
              />
              {/* 12/3/6/9 dial indices */}
              <g stroke="#FBD39A" strokeWidth="1.6" strokeLinecap="round" opacity="0.8">
                <line x1="0" y1="-27" x2="0" y2="-21" />
                <line x1="27" y1="0" x2="21" y2="0" />
                <line x1="0" y1="27" x2="0" y2="21" />
                <line x1="-27" y1="0" x2="-21" y2="0" />
              </g>
              {/* Sleek chronograph hands */}
              <line
                x1="0"
                y1="0"
                x2="0"
                y2="-15"
                stroke="#FFFFFF"
                strokeWidth="1.8"
                strokeLinecap="round"
                opacity="0.85"
              />
              <line
                x1="0"
                y1="0"
                x2="12"
                y2="-7"
                stroke="#F3B05C"
                strokeWidth="1.6"
                strokeLinecap="round"
              />
              <circle cx="0" cy="0" r="2.6" fill="#FBD39A" />
            </g>
          </svg>
        </div>
      );

    case "back-to-school":
      return (
        <div
          aria-hidden="true"
          className="pointer-events-none select-none absolute inset-0 overflow-hidden rounded-[inherit]"
        >
          {/* Editorial academic grid, minimalist open book & star sparkle */}
          <svg
            viewBox="0 0 180 110"
            className="absolute right-0 bottom-0 h-full w-auto max-w-[44%] opacity-90"
            fill="none"
          >
            {/* Subtle graph-paper corner lines */}
            <path
              d="M108 16 H172 M108 32 H172 M124 8 V64 M140 8 V64 M156 8 V64"
              stroke="#DBEAFE"
              strokeWidth="0.8"
              strokeOpacity="0.18"
            />
            {/* Minimalist open notebook / book geometry */}
            <g transform="translate(110 48)">
              <path
                d="M6 12 C16 8 24 10 30 15 C36 10 44 8 54 12 V42 C44 38 36 40 30 45 C24 40 16 38 6 42 Z"
                fill="#FFFFFF"
                fillOpacity="0.14"
                stroke="#FDE68A"
                strokeWidth="1.6"
                strokeLinejoin="round"
              />
              <line
                x1="30"
                y1="15"
                x2="30"
                y2="45"
                stroke="#FDE68A"
                strokeWidth="1.4"
              />
              <path
                d="M12 22 H24 M12 29 H22 M36 22 H48 M36 29 H46"
                stroke="#DBEAFE"
                strokeWidth="1.2"
                strokeLinecap="round"
                strokeOpacity="0.7"
              />
            </g>
            {/* Golden academic sparkle */}
            <path
              d="M150 20 L152.5 26 L158.5 28.5 L152.5 31 L150 37 L147.5 31 L141.5 28.5 L147.5 26 Z"
              fill="#FDE047"
              fillOpacity="0.9"
            />
            <circle cx="116" cy="30" r="2" fill="#93C5FD" fillOpacity="0.8" />
          </svg>
        </div>
      );

    case "labor-day":
      return (
        <div
          aria-hidden="true"
          className="pointer-events-none select-none absolute inset-0 overflow-hidden rounded-[inherit]"
        >
          {/* Minimalist golden-hour horizon sun & coastal wave arcs */}
          <svg
            viewBox="0 0 180 110"
            className="absolute right-0 bottom-0 h-full w-auto max-w-[46%] opacity-90"
            fill="none"
          >
            {/* Warm golden-hour sun halo */}
            <circle cx="144" cy="54" r="24" fill="#F8C872" fillOpacity="0.24" />
            <circle
              cx="144"
              cy="54"
              r="15"
              fill="#FDBA74"
              fillOpacity="0.45"
              stroke="#FEF0C7"
              strokeWidth="1.2"
              strokeOpacity="0.7"
            />
            {/* Delicate geometric sunbeams */}
            <g stroke="#FDE0A6" strokeWidth="1.2" strokeLinecap="round" opacity="0.6">
              <line x1="144" y1="22" x2="144" y2="14" />
              <line x1="122" y1="32" x2="116" y2="26" />
              <line x1="166" y1="32" x2="172" y2="26" />
            </g>
            {/* Layered stylized coastal ocean wave ribbons */}
            <path
              d="M92 78 Q112 68 132 76 T176 74"
              stroke="#8BE0EE"
              strokeWidth="1.8"
              strokeOpacity="0.65"
              strokeLinecap="round"
            />
            <path
              d="M98 88 Q118 79 138 87 T178 85"
              stroke="#FDE0A6"
              strokeWidth="1.5"
              strokeOpacity="0.58"
              strokeLinecap="round"
            />
            <path
              d="M108 98 Q128 90 148 97 T178 95"
              stroke="#FFFFFF"
              strokeWidth="1.2"
              strokeOpacity="0.4"
              strokeLinecap="round"
            />
          </svg>
        </div>
      );

    case "cyber-monday":
      return (
        <div
          aria-hidden="true"
          className="pointer-events-none select-none absolute inset-0 overflow-hidden rounded-[inherit]"
        >
          {/* Neo-cyber glowing circuit traces & precision prism geometry */}
          <svg
            viewBox="0 0 180 110"
            className="absolute right-0 top-0 h-full w-auto max-w-[46%] opacity-92"
            fill="none"
          >
            {/* Illuminated circuit paths */}
            <path
              d="M96 26 H124 L136 38 H168"
              stroke="#22D3EE"
              strokeWidth="1.5"
              strokeOpacity="0.72"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M106 82 H128 L140 70 H172"
              stroke="#A78BFA"
              strokeWidth="1.5"
              strokeOpacity="0.68"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M116 54 H132"
              stroke="#67E8F9"
              strokeWidth="1.3"
              strokeOpacity="0.55"
              strokeLinecap="round"
            />
            {/* Glowing circuit nodes */}
            <circle cx="96" cy="26" r="2.6" fill="#67E8F9" />
            <circle cx="106" cy="82" r="2.4" fill="#C4B5FD" />
            <circle cx="116" cy="54" r="2" fill="#22D3EE" />
            {/* Sleek holographic hexagon core */}
            <polygon
              points="148,38 162,46 162,62 148,70 134,62 134,46"
              fill="#06B6D4"
              fillOpacity="0.16"
              stroke="#67E8F9"
              strokeWidth="1.6"
            />
            <polygon
              points="148,45 156,50 156,58 148,63 140,58 140,50"
              fill="#818CF8"
              fillOpacity="0.28"
              stroke="#C4B5FD"
              strokeWidth="1.2"
            />
            <circle cx="148" cy="54" r="2.4" fill="#FFFFFF" />
          </svg>
        </div>
      );

    case "prime-day":
      return (
        <div
          aria-hidden="true"
          className="pointer-events-none select-none absolute inset-0 overflow-hidden rounded-[inherit]"
        >
          {/* Flagship deal-smile arc, sleek isometric parcel & deal sparks */}
          <svg
            viewBox="0 0 180 110"
            className="absolute right-0 bottom-0 h-full w-auto max-w-[46%] opacity-92"
            fill="none"
          >
            {/* Isometric gift parcel wireframe */}
            <g transform="translate(118 22)">
              <polygon
                points="26,6 46,16 26,26 6,16"
                fill="#38BDF8"
                fillOpacity="0.22"
                stroke="#7DD3FC"
                strokeWidth="1.5"
                strokeLinejoin="round"
              />
              <polygon
                points="6,16 26,26 26,48 6,38"
                fill="#0284C7"
                fillOpacity="0.22"
                stroke="#7DD3FC"
                strokeWidth="1.5"
                strokeLinejoin="round"
              />
              <polygon
                points="46,16 26,26 26,48 46,38"
                fill="#0EA5E9"
                fillOpacity="0.15"
                stroke="#7DD3FC"
                strokeWidth="1.5"
                strokeLinejoin="round"
              />
              {/* Ribbon tape line */}
              <path
                d="M16 11 L36 21 V32"
                stroke="#FFAD1F"
                strokeWidth="1.8"
                strokeLinecap="round"
              />
            </g>
            {/* Signature energetic deal smile arc */}
            <path
              d="M104 78 Q138 96 168 74"
              stroke="#FFAD1F"
              strokeWidth="2.6"
              strokeLinecap="round"
            />
            <path
              d="M162 72 L170 73 L166 80"
              stroke="#FFAD1F"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            {/* Deal star spark */}
            <path
              d="M104 26 L106 31 L111 33 L106 35 L104 40 L102 35 L97 33 L102 31 Z"
              fill="#7DD3FC"
              fillOpacity="0.88"
            />
            <circle cx="168" cy="24" r="2" fill="#FDE68A" fillOpacity="0.85" />
          </svg>
        </div>
      );

    case "super-bowl":
      return (
        <div
          aria-hidden="true"
          className="pointer-events-none select-none absolute inset-0 overflow-hidden rounded-[inherit]"
        >
          {/* Stadium floodlight beams, minimalist pro football laces & championship star */}
          <svg
            viewBox="0 0 180 110"
            className="absolute right-0 top-0 h-full w-auto max-w-[46%] opacity-90"
            fill="none"
          >
            {/* Angled stadium floodlight beams */}
            <polygon
              points="166,0 180,0 132,110 106,110"
              fill="#FACC15"
              fillOpacity="0.09"
            />
            <polygon
              points="138,0 154,0 96,110 78,110"
              fill="#4ADE80"
              fillOpacity="0.08"
            />
            {/* Minimalist stylized championship football */}
            <g transform="translate(142 62) rotate(-26)">
              <ellipse
                cx="0"
                cy="0"
                rx="24"
                ry="14"
                fill="#15803D"
                fillOpacity="0.28"
                stroke="#FACC15"
                strokeWidth="1.7"
              />
              {/* Crisp laces */}
              <line
                x1="-9"
                y1="0"
                x2="9"
                y2="0"
                stroke="#FFFFFF"
                strokeWidth="1.6"
                strokeLinecap="round"
              />
              <g stroke="#FFFFFF" strokeWidth="1.4" strokeLinecap="round">
                <line x1="-6" y1="-3.5" x2="-6" y2="3.5" />
                <line x1="-2" y1="-3.5" x2="-2" y2="3.5" />
                <line x1="2" y1="-3.5" x2="2" y2="3.5" />
                <line x1="6" y1="-3.5" x2="6" y2="3.5" />
              </g>
            </g>
            {/* Championship gold star */}
            <path
              d="M114 18 L116.5 24 L122.5 26.5 L116.5 29 L114 35 L111.5 29 L105.5 26.5 L111.5 24 Z"
              fill="#FACC15"
              fillOpacity="0.9"
            />
            <circle cx="164" cy="22" r="2" fill="#86EFAC" fillOpacity="0.8" />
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
        return (
          <svg
            aria-hidden="true"
            viewBox="0 0 28 24"
            className="pointer-events-none select-none absolute bottom-1.5 right-2 w-6 h-5 opacity-82"
            fill="none"
          >
            <path
              d="M14 4 C14 1.5 16 1 17.5 2.5"
              stroke="#4D7C0F"
              strokeWidth="2"
              strokeLinecap="round"
            />
            <ellipse cx="14" cy="14" rx="11" ry="8.5" fill="#EA580C" />
            <ellipse cx="14" cy="14" rx="6.5" ry="8.5" fill="#F97316" />
            <polygon points="9,11 12,12.5 9.5,14" fill="#FEF08A" />
            <polygon points="19,11 16,12.5 18.5,14" fill="#FEF08A" />
            <path
              d="M9.5 17 Q14 20 18.5 17"
              stroke="#FEF08A"
              strokeWidth="1.6"
              strokeLinecap="round"
            />
          </svg>
        );
      }
      if (variant === 1) {
        return (
          <svg
            aria-hidden="true"
            viewBox="0 0 36 18"
            className="pointer-events-none select-none absolute bottom-2 right-2.5 w-7 h-3.5 text-[#581C87]/65 dark:text-[#C4B5FD]/50"
            fill="currentColor"
          >
            <path d="M2 8 C6 2 13 4 15 9 C16.5 6.5 19.5 6.5 21 9 C23 4 30 2 34 8 C29 10 25 13 21 12 C19.5 14 16.5 14 15 12 C11 13 7 10 2 8 Z" />
          </svg>
        );
      }
      return (
        <svg
          aria-hidden="true"
          viewBox="0 0 42 42"
          className="pointer-events-none select-none absolute bottom-0 right-0 w-9 h-9 text-[#9A3412]/22 dark:text-[#C4B5FD]/22 rotate-180"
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
          ? "text-[#D97706]/50"
          : index % 3 === 1
            ? "text-[#C2410C]/45"
            : "text-[#65A30D]/45";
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
          <svg
            aria-hidden="true"
            viewBox="0 0 34 34"
            className="pointer-events-none select-none absolute top-0 left-0 w-6 h-6 opacity-85"
            fill="none"
          >
            <path d="M0 0 H12 L0 12 Z" fill="#1D4ED8" />
            <path d="M12 0 H17 L0 17 V12 Z" fill="#FFFFFF" />
            <path d="M17 0 H24 L0 24 V17 Z" fill="#C82333" />
          </svg>
          <svg
            aria-hidden="true"
            viewBox="0 0 34 34"
            className="pointer-events-none select-none absolute top-0 right-0 w-6 h-6 opacity-85 -scale-x-100"
            fill="none"
          >
            <path d="M0 0 H12 L0 12 Z" fill="#1D4ED8" />
            <path d="M12 0 H17 L0 17 V12 Z" fill="#FFFFFF" />
            <path d="M17 0 H24 L0 24 V17 Z" fill="#C82333" />
          </svg>
        </>
      );

    case "black-friday":
      return (
        <div
          aria-hidden="true"
          className="pointer-events-none select-none absolute inset-x-4 top-0 h-[1px] bg-gradient-to-r from-transparent via-[#F8D477]/60 to-transparent"
        />
      );

    case "christmas":
      return index % 2 === 0 ? (
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          className="pointer-events-none select-none absolute bottom-1.5 right-2 w-4 h-4 text-[#CA8A04]/48 dark:text-[#FDE68A]/38"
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
          className="pointer-events-none select-none absolute bottom-1.5 right-2 w-4 h-4 text-[#FB7185]/48"
          fill="currentColor"
        >
          <path d="M12 20 C12 20 4 14.2 4 8.8 C4 6 6.2 4 8.8 4 C10.4 4 11.5 4.9 12 6 C12.5 4.9 13.6 4 15.2 4 C17.8 4 20 6 20 8.8 C20 14.2 12 20 12 20 Z" />
        </svg>
      );

    case "flash-sale":
      return (
        <div
          aria-hidden="true"
          className="pointer-events-none select-none absolute inset-x-4 top-0 h-[1px] bg-gradient-to-r from-transparent via-[#F97316]/65 to-transparent"
        />
      );

    case "new-year":
      return (
        <>
          <div
            aria-hidden="true"
            className="pointer-events-none select-none absolute inset-x-5 top-0 h-[1px] bg-gradient-to-r from-transparent via-[#F5D076]/60 to-transparent"
          />
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            className="pointer-events-none select-none absolute bottom-1.5 right-2 w-4 h-4 text-[#C8962E]/48 dark:text-[#F8DA82]/48"
            fill="currentColor"
          >
            <path d="M12 2 L14.4 9.6 L22 12 L14.4 14.4 L12 22 L9.6 14.4 L2 12 L9.6 9.6 Z" />
          </svg>
        </>
      );

    case "easter": {
      const petalColor =
        index % 3 === 0
          ? "text-[#8B5CF6]/42 dark:text-[#C4B5FD]/40"
          : index % 3 === 1
            ? "text-[#10B981]/42 dark:text-[#6EE7B7]/38"
            : "text-[#EC4899]/40 dark:text-[#F9A8D4]/38";
      return (
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          className={`pointer-events-none select-none absolute bottom-1.5 right-2 w-4 h-4 ${petalColor}`}
          fill="currentColor"
        >
          <circle cx="12" cy="6.5" r="3.2" />
          <circle cx="17.5" cy="12" r="3.2" />
          <circle cx="12" cy="17.5" r="3.2" />
          <circle cx="6.5" cy="12" r="3.2" />
          <circle cx="12" cy="12" r="2.2" fill="#FDE047" />
        </svg>
      );
    }

    case "mother-day":
      return (
        <>
          <div
            aria-hidden="true"
            className="pointer-events-none select-none absolute inset-x-5 top-0 h-[1px] bg-gradient-to-r from-transparent via-[#E5A99C]/55 to-transparent"
          />
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            className="pointer-events-none select-none absolute bottom-1.5 right-2 w-4 h-4 text-[#BE3E63]/38 dark:text-[#F48FB1]/42"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
          >
            <path d="M12 19 C12 19 6 14 6 9 C6 6.5 8 5 10 6 C11 6.5 11.6 7.4 12 8.2 C12.4 7.4 13 6.5 14 6 C16 5 18 6.5 18 9 C18 14 12 19 12 19 Z" />
          </svg>
        </>
      );

    case "father-day":
      return (
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          className="pointer-events-none select-none absolute bottom-1.5 right-1.5 w-4 h-4 text-[#C2691A]/42 dark:text-[#F3B05C]/45"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
        >
          <path d="M20 8 V20 H8" />
        </svg>
      );

    case "back-to-school":
      return (
        <div
          aria-hidden="true"
          className="pointer-events-none select-none absolute inset-x-4 top-0 h-[1.5px] bg-gradient-to-r from-[#2563EB]/35 via-[#F59E0B]/45 to-transparent"
        />
      );

    case "labor-day":
      return (
        <svg
          aria-hidden="true"
          viewBox="0 0 36 14"
          className="pointer-events-none select-none absolute bottom-1.5 right-2 w-7 h-3 text-[#0E6476]/35 dark:text-[#56CBE0]/38"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
        >
          <path d="M2 9 Q9 3 18 8 T34 7" />
        </svg>
      );

    case "cyber-monday":
      return (
        <>
          <div
            aria-hidden="true"
            className="pointer-events-none select-none absolute inset-x-4 top-0 h-[1px] bg-gradient-to-r from-transparent via-[#22D3EE]/70 to-transparent"
          />
          <svg
            aria-hidden="true"
            viewBox="0 0 20 20"
            className="pointer-events-none select-none absolute bottom-1.5 right-1.5 w-3.5 h-3.5 text-[#0891B2]/45 dark:text-[#22D3EE]/50"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
          >
            <path d="M16 7 V16 H7" />
            <circle cx="13" cy="13" r="1.4" fill="currentColor" stroke="none" />
          </svg>
        </>
      );

    case "prime-day":
      return (
        <>
          <div
            aria-hidden="true"
            className="pointer-events-none select-none absolute inset-x-5 top-0 h-[1px] bg-gradient-to-r from-transparent via-[#38BDF8]/65 to-transparent"
          />
          <svg
            aria-hidden="true"
            viewBox="0 0 28 12"
            className="pointer-events-none select-none absolute bottom-1.5 right-2 w-6 h-2.5 text-[#EA8A00]/55 dark:text-[#FFAD1F]/60"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
          >
            <path d="M3 4 Q14 11 25 4" />
          </svg>
        </>
      );

    case "super-bowl":
      return (
        <>
          <div
            aria-hidden="true"
            className="pointer-events-none select-none absolute inset-x-5 top-0 h-[1px] bg-gradient-to-r from-transparent via-[#EAB308]/58 to-transparent"
          />
          <svg
            aria-hidden="true"
            viewBox="0 0 28 12"
            className="pointer-events-none select-none absolute bottom-1.5 right-2 w-6 h-2.5 text-[#15803D]/42 dark:text-[#FACC15]/45"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
          >
            <line x1="4" y1="6" x2="24" y2="6" />
            <line x1="9" y1="3" x2="9" y2="9" />
            <line x1="14" y1="3" x2="14" y2="9" />
            <line x1="19" y1="3" x2="19" y2="9" />
          </svg>
        </>
      );

    default:
      return null;
  }
}
