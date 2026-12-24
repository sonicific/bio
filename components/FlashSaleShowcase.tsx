"use client";

import { CategoryBadgeIcon } from "@/components/CategoryBadgeIcon";
import {
  getCategoryIconMeta,
  resolveCategoryIconType,
} from "@/lib/category-icons";
import {
  CONTACT_EMAIL,
  ChannelLinkItem,
  DEFAULT_AVATAR_URL,
  RichTextSegment,
  ShopProfile,
  buildContactMailHref,
} from "@/lib/mintify-data";
import {
  ArrowRight,
  Dumbbell,
  Flame,
  Gem,
  Gift,
  Menu,
  Search,
  ShieldCheck,
  Smartphone,
  Truck,
} from "lucide-react";
import {
  type CSSProperties,
  type MutableRefObject,
  useCallback,
  useEffect,
  useRef,
  useState,
} from "react";

interface FlashSaleShowcaseProps {
  profile: ShopProfile;
  channels: ChannelLinkItem[];
  isMobile: boolean;
  cardNodesRef: MutableRefObject<Map<string, HTMLLIElement>>;
  onHeaderClick: () => void;
  onChannelClick: (channel: ChannelLinkItem, position: number) => void;
  onContactClick: (channel: ChannelLinkItem, position: number) => void;
}

interface ParsedCardCopy {
  descText: string;
  descRich?: RichTextSegment[];
  priceText?: string;
  priceRich?: RichTextSegment[];
}

const PRICE_OR_DEAL_REGEX =
  /(?:(?:from|starting\s+at|starts\s+at|under|only|just|up\s+to|save|extra|flat|get)\s+(?:[$€£¥₫]\s*\d[\d.,]*k?|\d[\d.,]*\s*(?:%|₫|vnd|usd|k)\b(?:\s*off)?)|[$€£¥₫]\s*\d[\d.,]*k?(?:\s*[-–]\s*[$€£¥₫]?\s*\d[\d.,]*k?)?|\d{1,3}\s*%\s*off\b|free\s+shipping\b)/i;

const TRAILING_PRICE_REGEX =
  /(?:\s*(?:[|•·—–]|-\s+)\s*|\s+)((?:(?:from|starting\s+at|starts\s+at|under|only|just|up\s+to|save|extra|flat)\s+(?:[$€£¥₫]\s*\d[\d.,]*k?|\d[\d.,]*\s*(?:%|₫|vnd|usd|k)\b(?:\s*off)?)|[$€£¥₫]\s*\d[\d.,]*k?(?:\s*[-–]\s*[$€£¥₫]?\s*\d[\d.,]*k?)?|\d{1,3}\s*%\s*off\b)[^|•·\n]*)$/i;

function looksLikePriceOrDeal(text: string): boolean {
  return PRICE_OR_DEAL_REGEX.test(text.trim());
}

function splitRichSegmentsByNewline(
  segments: RichTextSegment[],
): RichTextSegment[][] {
  const lines: RichTextSegment[][] = [[]];
  for (const seg of segments) {
    const parts = seg.text.split("\n");
    parts.forEach((part, idx) => {
      if (idx > 0) {
        lines.push([]);
      }
      if (part.length > 0) {
        lines[lines.length - 1].push({ ...seg, text: part });
      }
    });
  }
  return lines.filter((line) => line.some((seg) => seg.text.trim().length > 0));
}

function sliceRichSegmentsAtOffset(
  segments: RichTextSegment[],
  splitIndex: number,
  skipMatchLength = 0,
): { before: RichTextSegment[]; after: RichTextSegment[] } {
  const before: RichTextSegment[] = [];
  const after: RichTextSegment[] = [];
  const afterStart = splitIndex + skipMatchLength;
  let cursor = 0;

  for (const seg of segments) {
    const segStart = cursor;
    const segEnd = cursor + seg.text.length;
    cursor = segEnd;

    if (segEnd <= splitIndex) {
      before.push(seg);
    } else if (segStart >= afterStart) {
      after.push(seg);
    } else {
      if (segStart < splitIndex) {
        const left = seg.text.slice(0, splitIndex - segStart);
        if (left) before.push({ ...seg, text: left });
      }
      if (segEnd > afterStart) {
        const right = seg.text.slice(Math.max(0, afterStart - segStart));
        if (right) after.push({ ...seg, text: right });
      }
    }
  }

  return { before, after };
}

function trimRichSegments(segments: RichTextSegment[]): RichTextSegment[] {
  const copy = segments.map((s) => ({ ...s }));
  while (copy.length > 0) {
    copy[0].text = copy[0].text.replace(/^[\s|•·—–-]+/, "");
    if (!copy[0].text) copy.shift();
    else break;
  }
  while (copy.length > 0) {
    const last = copy[copy.length - 1];
    last.text = last.text.replace(/[\s|•·—–-]+$/, "");
    if (!last.text) copy.pop();
    else break;
  }
  return copy;
}

function parseCardDescAndPrice(
  subtitle: string,
  subtitleRich?: RichTextSegment[],
): ParsedCardCopy {
  if (subtitleRich && subtitleRich.length > 0) {
    const richLines = splitRichSegmentsByNewline(subtitleRich);
    if (richLines.length >= 2) {
      const lastLine = richLines[richLines.length - 1];
      const lastPlain = lastLine.map((s) => s.text).join("").trim();
      const lastHasHighlight =
        looksLikePriceOrDeal(lastPlain) ||
        lastLine.some((s) => Boolean(s.color || s.bold));

      if (lastHasHighlight) {
        const descMerged: RichTextSegment[] = [];
        richLines.slice(0, -1).forEach((line, idx) => {
          if (idx > 0) descMerged.push({ text: "\n" });
          descMerged.push(...line);
        });
        return {
          descText: descMerged.map((s) => s.text).join("").trim(),
          descRich: trimRichSegments(descMerged),
          priceText: lastPlain,
          priceRich: trimRichSegments(lastLine),
        };
      }
    }

    const fullPlain = subtitleRich.map((s) => s.text).join("");
    const match = fullPlain.match(TRAILING_PRICE_REGEX);
    if (match && typeof match.index === "number" && match[1]) {
      const priceText = match[1].trim();
      const sepLen = match[0].length - match[1].length;
      const { before, after } = sliceRichSegmentsAtOffset(
        subtitleRich,
        match.index,
        sepLen,
      );
      const cleanBefore = trimRichSegments(before);
      const cleanAfter = trimRichSegments(after);
      if (cleanBefore.length > 0 && cleanAfter.length > 0) {
        return {
          descText: cleanBefore.map((s) => s.text).join("").trim(),
          descRich: cleanBefore,
          priceText,
          priceRich: cleanAfter,
        };
      }
    }

    if (looksLikePriceOrDeal(fullPlain) && fullPlain.trim().length <= 28) {
      return {
        descText: "",
        priceText: fullPlain.trim(),
        priceRich: trimRichSegments(subtitleRich),
      };
    }

    return {
      descText: fullPlain.trim(),
      descRich: subtitleRich,
    };
  }

  const trimmed = (subtitle || "").trim();
  if (!trimmed) {
    return { descText: "" };
  }

  const lines = trimmed
    .split(/\r?\n/)
    .map((l) => l.trim())
    .filter(Boolean);
  if (lines.length >= 2) {
    const lastLine = lines[lines.length - 1];
    if (looksLikePriceOrDeal(lastLine)) {
      return {
        descText: lines.slice(0, -1).join(" · "),
        priceText: lastLine,
      };
    }
  }

  const match = trimmed.match(TRAILING_PRICE_REGEX);
  if (match && typeof match.index === "number" && match[1]) {
    const descPart = trimmed
      .slice(0, match.index)
      .replace(/[\s|•·—–-]+$/, "")
      .trim();
    const pricePart = match[1].trim();
    if (descPart && pricePart) {
      return {
        descText: descPart,
        priceText: pricePart,
      };
    }
  }

  if (looksLikePriceOrDeal(trimmed) && trimmed.length <= 28) {
    return {
      descText: "",
      priceText: trimmed,
    };
  }

  return { descText: trimmed };
}

function renderRichSegments(
  segments: RichTextSegment[],
  inheritDefaultColor = false,
) {
  return segments.map((seg, segIdx) => {
    const hasFormatting = Boolean(
      seg.color || seg.bold || seg.italic || seg.underline || seg.strikethrough,
    );
    if (!hasFormatting) {
      return <span key={segIdx}>{seg.text}</span>;
    }

    const inlineStyle: CSSProperties & {
      "--rt-light"?: string;
      "--rt-dark"?: string;
    } = {};
    if (seg.color && !inheritDefaultColor) {
      inlineStyle["--rt-light"] = seg.color;
      inlineStyle["--rt-dark"] = seg.darkColor || seg.color;
    }
    if (seg.underline && seg.strikethrough) {
      inlineStyle.textDecorationLine = "underline line-through";
    }

    const classNames = [
      seg.color && !inheritDefaultColor ? "sheet-rich-color" : "",
      seg.bold ? "font-bold" : "",
      seg.italic ? "italic" : "",
      seg.underline && !seg.strikethrough ? "underline underline-offset-2" : "",
      seg.strikethrough && !seg.underline ? "line-through" : "",
      seg.underline && seg.strikethrough ? "underline-offset-2" : "",
    ]
      .filter(Boolean)
      .join(" ");

    return (
      <span
        key={segIdx}
        style={Object.keys(inlineStyle).length > 0 ? inlineStyle : undefined}
        className={classNames || undefined}
      >
        {seg.text}
      </span>
    );
  });
}

function splitBrandName(name: string): { lead: string; accent: string } {
  const words = name.trim().split(/\s+/).filter(Boolean);
  if (words.length <= 1) {
    return { lead: name.trim() || "THE FIND", accent: "" };
  }
  return {
    lead: words.slice(0, -1).join(" "),
    accent: words[words.length - 1],
  };
}

function BrandShoppingBagIcon() {
  return (
    <svg
      viewBox="0 0 36 36"
      fill="none"
      className="w-7 h-7 sm:w-8 sm:h-8 shrink-0 drop-shadow-[0_2px_8px_rgba(251,191,36,0.35)]"
      aria-hidden="true"
    >
      <path
        d="M12.5 11.5V9.5C12.5 6.46 14.96 4 18 4C21.04 4 23.5 6.46 23.5 9.5V11.5"
        stroke="#FBBF24"
        strokeWidth="2.6"
        strokeLinecap="round"
      />
      <rect
        x="6.5"
        y="11"
        width="23"
        height="20.5"
        rx="5"
        fill="#171C30"
        stroke="#FBBF24"
        strokeWidth="2.6"
      />
      <path
        d="M13 18.5L16.8 22.5L23.5 16"
        stroke="#FDE047"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function HeroSlideArtwork({ variant }: { variant: "gift" | "flash" | "verified" }) {
  if (variant === "flash") {
    return (
      <svg
        viewBox="0 0 180 155"
        fill="none"
        className="w-full h-full max-w-[155px] sm:max-w-[185px] select-none pointer-events-none"
        aria-hidden="true"
      >
        <defs>
          <radialGradient id="fs-glow-2" cx="55%" cy="55%" r="50%">
            <stop offset="0%" stopColor="#F97316" stopOpacity="0.65" />
            <stop offset="60%" stopColor="#EA580C" stopOpacity="0.18" />
            <stop offset="100%" stopColor="#EA580C" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="fs-bolt-grad" x1="65" y1="30" x2="135" y2="145" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FEF08A" />
            <stop offset="50%" stopColor="#F59E0B" />
            <stop offset="100%" stopColor="#EA580C" />
          </linearGradient>
        </defs>
        <circle cx="98" cy="86" r="70" fill="url(#fs-glow-2)" />
        {/* Burst rays */}
        <path
          d="M150 38L165 28M156 64L172 60M36 96L18 104M144 128L162 138"
          stroke="#FDBA74"
          strokeWidth="2.5"
          strokeLinecap="round"
          opacity="0.7"
        />
        {/* Lightning bolt centerpiece */}
        <path
          d="M108 26L58 90H94L80 146L144 74H104L108 26Z"
          fill="url(#fs-bolt-grad)"
          stroke="#FEF9C3"
          strokeWidth="2.4"
          strokeLinejoin="round"
        />
        {/* Promo badge top-right */}
        <g transform="translate(92, 6)">
          <rect
            x="2"
            y="2"
            width="76"
            height="34"
            rx="17"
            fill="#DC2626"
            stroke="#FDBA74"
            strokeWidth="2"
          />
          <text
            x="40"
            y="16"
            textAnchor="middle"
            fill="#FEF08A"
            fontSize="9"
            fontWeight="800"
            fontFamily="sans-serif"
          >
            DAILY
          </text>
          <text
            x="40"
            y="29"
            textAnchor="middle"
            fill="#FFFFFF"
            fontSize="12"
            fontWeight="900"
            fontFamily="sans-serif"
          >
            DROPS
          </text>
        </g>
        <circle cx="46" cy="54" r="3" fill="#FDE047" />
        <circle cx="152" cy="108" r="2.5" fill="#FDBA74" />
      </svg>
    );
  }

  if (variant === "verified") {
    return (
      <svg
        viewBox="0 0 180 155"
        fill="none"
        className="w-full h-full max-w-[155px] sm:max-w-[185px] select-none pointer-events-none"
        aria-hidden="true"
      >
        <defs>
          <radialGradient id="fs-glow-3" cx="55%" cy="55%" r="50%">
            <stop offset="0%" stopColor="#F59E0B" stopOpacity="0.58" />
            <stop offset="65%" stopColor="#C2410C" stopOpacity="0.18" />
            <stop offset="100%" stopColor="#0B0E1D" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="fs-shield-grad" x1="56" y1="36" x2="136" y2="140" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FDE68A" />
            <stop offset="52%" stopColor="#F59E0B" />
            <stop offset="100%" stopColor="#B45309" />
          </linearGradient>
        </defs>
        <circle cx="96" cy="86" r="70" fill="url(#fs-glow-3)" />
        {/* Golden Shield */}
        <path
          d="M96 30L142 46V84C142 114 122 134 96 144C70 134 50 114 50 84V46L96 30Z"
          fill="#1B1F38"
          stroke="url(#fs-shield-grad)"
          strokeWidth="4"
          strokeLinejoin="round"
        />
        <path
          d="M77 86L91 100L119 70"
          stroke="#FDE047"
          strokeWidth="6.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* Starburst Tag */}
        <g transform="translate(100, 6)">
          <rect
            x="2"
            y="2"
            width="70"
            height="32"
            rx="16"
            fill="#EA580C"
            stroke="#FDE68A"
            strokeWidth="2"
          />
          <text
            x="37"
            y="22"
            textAnchor="middle"
            fill="#FFFFFF"
            fontSize="11"
            fontWeight="900"
            fontFamily="sans-serif"
          >
            VERIFIED
          </text>
        </g>
        <path
          d="M36 52L39 59L46 62L39 65L36 72L33 65L26 62L33 59Z"
          fill="#FDE047"
        />
        <path
          d="M154 96L156 101L161 103L156 105L154 110L152 105L147 103L152 101Z"
          fill="#FDBA74"
        />
      </svg>
    );
  }

  // Default Slide 1: Red scalloped "UP TO 70% OFF" badge + glowing 3D gift box matching the reference image
  return (
    <svg
      viewBox="0 0 185 158"
      fill="none"
      className="w-full h-full max-w-[162px] sm:max-w-[192px] select-none pointer-events-none"
      aria-hidden="true"
    >
      <defs>
        <radialGradient id="fs-glow-1" cx="55%" cy="62%" r="52%">
          <stop offset="0%" stopColor="#FF7A18" stopOpacity="0.72" />
          <stop offset="55%" stopColor="#DC2626" stopOpacity="0.26" />
          <stop offset="100%" stopColor="#DC2626" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="fs-box-front" x1="48" y1="92" x2="104" y2="152" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FDE2B8" />
          <stop offset="100%" stopColor="#E6B27E" />
        </linearGradient>
        <linearGradient id="fs-box-side" x1="104" y1="92" x2="156" y2="152" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#D79A63" />
          <stop offset="100%" stopColor="#9A6138" />
        </linearGradient>
        <linearGradient id="fs-lid-top" x1="42" y1="74" x2="158" y2="108" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFF0D6" />
          <stop offset="100%" stopColor="#E7B37F" />
        </linearGradient>
        <linearGradient id="fs-badge-red" x1="74" y1="6" x2="150" y2="82" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#EF4444" />
          <stop offset="55%" stopColor="#DC2626" />
          <stop offset="100%" stopColor="#991B1B" />
        </linearGradient>
      </defs>

      {/* Warm fiery backlight */}
      <circle cx="102" cy="96" r="76" fill="url(#fs-glow-1)" />

      {/* Speed sparks / rays */}
      <path
        d="M150 56L173 45M156 76L176 72M146 34L162 20M30 112L12 122"
        stroke="#FDBA74"
        strokeWidth="2.8"
        strokeLinecap="round"
        opacity="0.78"
      />

      {/* Red scalloped discount burst badge ("UP TO 70% OFF") */}
      <g transform="translate(68, 4) rotate(8 42 40)">
        <path
          d="M42 4L52 10L64 8L70 19L81 24L80 36L86 47L78 57L77 69L65 73L58 82L46 79L34 83L26 74L14 71L12 59L4 50L9 38L7 26L18 20L24 9L36 10Z"
          fill="url(#fs-badge-red)"
          stroke="#FDE68A"
          strokeWidth="2"
        />
        <text
          x="45"
          y="29"
          textAnchor="middle"
          fill="#FEF3C7"
          fontSize="10"
          fontWeight="800"
          fontFamily="sans-serif"
          letterSpacing="0.5"
        >
          UP TO
        </text>
        <text
          x="45"
          y="51"
          textAnchor="middle"
          fill="#FFFFFF"
          fontSize="21"
          fontWeight="900"
          fontFamily="sans-serif"
        >
          70%
        </text>
        <text
          x="45"
          y="67"
          textAnchor="middle"
          fill="#FDE68A"
          fontSize="12"
          fontWeight="800"
          fontFamily="sans-serif"
          letterSpacing="0.8"
        >
          OFF
        </text>
      </g>

      {/* 3D Isometric Gift Box */}
      <g transform="translate(4, 10)">
        {/* Front-left face */}
        <polygon points="44,94 102,110 102,148 44,134" fill="url(#fs-box-front)" />
        {/* Front-right face */}
        <polygon points="102,110 156,94 156,134 102,148" fill="url(#fs-box-side)" />
        {/* Vertical crimson ribbon front-left */}
        <polygon points="67,100 81,104 81,143 67,139" fill="#DC2626" />
        {/* Vertical crimson ribbon front-right */}
        <polygon points="122,104 136,100 136,139 122,143" fill="#B91C1C" />
        {/* Lid overhang */}
        <polygon points="38,84 102,68 162,84 102,102" fill="url(#fs-lid-top)" />
        <polygon points="38,84 102,102 102,113 38,95" fill="#F5C996" />
        <polygon points="102,102 162,84 162,95 102,113" fill="#C48450" />
        {/* Lid ribbon cross */}
        <polygon points="64,77 80,73 137,91 121,96" fill="#EF4444" />
        <polygon points="66,92 80,96 80,107 66,103" fill="#DC2626" />
        <polygon points="122,96 136,92 136,103 122,107" fill="#B91C1C" />
        {/* Ribbon Bow loops */}
        <path
          d="M100 81C84 64 66 72 74 82C80 89 93 85 100 81Z"
          fill="#EF4444"
          stroke="#FCA5A5"
          strokeWidth="1.2"
        />
        <path
          d="M100 81C116 64 134 72 126 82C120 89 107 85 100 81Z"
          fill="#DC2626"
          stroke="#FCA5A5"
          strokeWidth="1.2"
        />
        <circle cx="100" cy="82" r="5" fill="#B91C1C" stroke="#FCA5A5" strokeWidth="1" />
      </g>
    </svg>
  );
}

const STATIC_CATEGORY_TABS = [
  { id: "all", label: "All", active: true },
  { id: "fitness", label: "Fitness", active: false },
  { id: "hobbies", label: "Hobbies", active: false },
  { id: "tech", label: "Tech", active: false },
] as const;

export function FlashSaleShowcase({
  profile,
  channels,
  isMobile,
  cardNodesRef,
  onHeaderClick,
  onChannelClick,
  onContactClick,
}: FlashSaleShowcaseProps) {
  const [activeSlide, setActiveSlide] = useState(0);
  const [isCarouselPaused, setIsCarouselPaused] = useState(false);
  const [headerAvatarError, setHeaderAvatarError] = useState(false);
  const [failedItemImages, setFailedItemImages] = useState<Record<string, boolean>>({});
  const touchStartXRef = useRef<number | null>(null);

  const storeCount = channels.length;
  const slides = [
    {
      id: "deals",
      headlineLead: `${storeCount > 0 ? storeCount : 10} Stores.`,
      headlineAccent: "Incredible Deals.",
      subtitle:
        profile.tagline && profile.tagline !== "Curated Stores · Lifestyle · Essentials"
          ? profile.tagline
          : "Clever finds, exciting deals & everyday favorites.",
      ctaLabel: "Explore Today's Deals",
      artwork: "gift" as const,
    },
    {
      id: "drops",
      headlineLead: "Flash Drops.",
      headlineAccent: "Limited Savings.",
      subtitle: "Handpicked trending gear & daily markdowns across top stores.",
      ctaLabel: "Shop Hottest Finds",
      artwork: "flash" as const,
    },
    {
      id: "verified",
      headlineLead: "Direct Links.",
      headlineAccent: "Verified Stores.",
      subtitle: "Fast U.S. shipping & secure checkout straight from official shops.",
      ctaLabel: "Browse All Stores",
      artwork: "verified" as const,
    },
  ];

  // Auto-advance promo carousel smoothly every 4 seconds
  useEffect(() => {
    if (isCarouselPaused) return;
    if (
      typeof window !== "undefined" &&
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    const timer = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % slides.length);
    }, 4000);

    return () => clearInterval(timer);
  }, [isCarouselPaused, slides.length]);

  const scrollToDeals = useCallback(() => {
    const el = document.getElementById("flash-sale-deals-grid");
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, []);

  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    touchStartXRef.current = e.touches[0]?.clientX ?? null;
    setIsCarouselPaused(true);
  };

  const handleTouchEnd = (e: React.TouchEvent<HTMLDivElement>) => {
    const startX = touchStartXRef.current;
    const endX = e.changedTouches[0]?.clientX ?? null;
    touchStartXRef.current = null;
    if (startX !== null && endX !== null) {
      const delta = endX - startX;
      if (delta <= -40) {
        setActiveSlide((prev) => (prev + 1) % slides.length);
      } else if (delta >= 40) {
        setActiveSlide((prev) => (prev - 1 + slides.length) % slides.length);
      }
    }
    setIsCarouselPaused(false);
  };

  const hasCustomShopAvatar =
    Boolean(profile.avatarUrl) &&
    profile.avatarUrl !== DEFAULT_AVATAR_URL &&
    !headerAvatarError;

  const { lead: brandLead, accent: brandAccent } = splitBrandName(profile.name);

  // Heading from Google Sheet Row 1 Col 2 (fallback to "Today's Hottest Deals!")
  const sectionTitle = profile.guideTitle?.trim() || "Today's Hottest Deals!";
  const titleHasLeadingEmoji = /^\p{Extended_Pictographic}/u.test(sectionTitle);

  return (
    <div
      data-shop-theme="flash-sale"
      className="relative min-h-[100dvh] w-full bg-[#090C16] text-white overflow-x-hidden pb-[max(2.25rem,env(safe-area-inset-bottom))]"
    >
      {/* Ambient midnight + warm top-corner aura backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[#090C16]"
      >
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_#1A1E38_0%,_#0D1020_48%,_#080A12_100%)]" />
        <div className="absolute -top-24 right-0 w-[340px] h-[340px] rounded-full bg-[#F97316]/14 blur-[110px]" />
        <div className="absolute top-1/3 -left-24 w-[320px] h-[320px] rounded-full bg-[#3B82F6]/10 blur-[115px]" />
        <div className="absolute bottom-0 right-1/4 w-[360px] h-[320px] rounded-full bg-[#EF4444]/10 blur-[120px]" />
      </div>

      <div className="relative z-10 w-full max-w-[580px] sm:max-w-[680px] mx-auto px-2.5 sm:px-4 pt-2.5 sm:pt-3.5 flex flex-col gap-3 sm:gap-4">
        {/* Top Bar: Static Menu Icon | Brand Logo + Name | Static Search Icon */}
        <header className="flex items-center justify-between gap-2 px-1 py-1">
          <span
            aria-hidden="true"
            className="inline-flex items-center justify-center w-9 h-9 rounded-lg text-white/90 shrink-0"
          >
            <Menu className="w-6 h-6" strokeWidth={2} />
          </span>

          <a
            href={profile.fullUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={onHeaderClick}
            className="inline-flex items-center gap-2 min-w-0 max-w-[76%] hover:opacity-90 transition-opacity focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FBBF24] rounded-lg px-1"
          >
            {hasCustomShopAvatar ? (
              <span className="w-7 h-7 sm:w-8 sm:h-8 rounded-lg border border-[#FBBF24]/70 bg-white/10 overflow-hidden shrink-0 shadow-[0_2px_10px_rgba(251,191,36,0.28)]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={profile.avatarUrl}
                  alt={`${profile.name} logo`}
                  referrerPolicy="no-referrer"
                  onError={() => setHeaderAvatarError(true)}
                  className="w-full h-full object-cover"
                />
              </span>
            ) : (
              <BrandShoppingBagIcon />
            )}
            <h1
              id="profile-heading"
              className="font-headline text-[17px] sm:text-[22px] leading-none font-extrabold tracking-[0.04em] uppercase truncate"
            >
              <span className="text-white">{brandLead}</span>
              {brandAccent && (
                <>
                  {" "}
                  <span className="text-[#FBBF24]">{brandAccent}</span>
                </>
              )}
            </h1>
          </a>

          <span
            aria-hidden="true"
            className="inline-flex items-center justify-center w-9 h-9 rounded-lg text-white/90 shrink-0"
          >
            <Search className="w-[22px] h-[22px]" strokeWidth={2.1} />
          </span>
        </header>

        <main className="flex flex-col gap-3 sm:gap-4">
          {/* Auto-Sliding Promo Hero Carousel */}
          <section
            aria-label="Featured promotions"
            onMouseEnter={() => setIsCarouselPaused(true)}
            onMouseLeave={() => setIsCarouselPaused(false)}
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
            className="relative overflow-hidden rounded-2xl border border-white/[0.12] bg-gradient-to-r from-[#12162A] via-[#191B34] to-[#3B1714] shadow-[0_14px_34px_-10px_rgba(0,0,0,0.75)]"
          >
            {/* Subtle glowing top edge sheen */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-amber-300/40 to-transparent z-20"
            />

            <div
              className="flex transition-transform duration-500 ease-out will-change-transform"
              style={{ transform: `translate3d(-${activeSlide * 100}%, 0, 0)` }}
            >
              {slides.map((slide) => (
                <div
                  key={slide.id}
                  className="w-full shrink-0 relative px-4 sm:px-6 pt-4 sm:pt-5 pb-7 sm:pb-8 flex items-center justify-between gap-2 sm:gap-4 min-h-[168px] sm:min-h-[205px]"
                >
                  {/* Warm orange ambient spotlight on the right */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -right-8 top-1/2 -translate-y-1/2 w-52 h-52 rounded-full bg-[#FF6B1A]/25 blur-[50px]"
                  />

                  <div className="relative z-10 flex-1 min-w-0 flex flex-col items-start text-left max-w-[64%]">
                    <h2 className="font-headline text-[19px] sm:text-[27px] leading-[1.12] font-extrabold italic tracking-tight">
                      <span className="text-white">{slide.headlineLead}</span>{" "}
                      <span className="text-[#FBBF24]">{slide.headlineAccent}</span>
                    </h2>
                    <p className="mt-1.5 sm:mt-2 font-body text-[11.5px] sm:text-[14px] leading-snug text-slate-200/90 line-clamp-2 max-w-[330px]">
                      {slide.subtitle}
                    </p>
                    <button
                      type="button"
                      onClick={scrollToDeals}
                      className="mt-3 sm:mt-4 inline-flex items-center gap-1.5 px-3.5 sm:px-5 py-2 sm:py-2.5 rounded-full bg-gradient-to-r from-[#FF7D1A] via-[#FF5A12] to-[#E63900] border border-[#FDBA74]/50 text-white text-[11.5px] sm:text-[14px] font-bold leading-none shadow-[0_6px_20px_-2px_rgba(249,115,22,0.65)] hover:brightness-110 active:scale-[0.97] transition-all cursor-pointer touch-manipulation"
                    >
                      <Flame
                        className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#FEF08A] fill-[#FDE047] shrink-0"
                        aria-hidden="true"
                      />
                      <span>{slide.ctaLabel}</span>
                      <ArrowRight
                        className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0"
                        strokeWidth={2.5}
                        aria-hidden="true"
                      />
                    </button>
                  </div>

                  <div className="relative z-10 w-[36%] sm:w-[35%] flex items-center justify-end shrink-0 -mr-1 sm:mr-0">
                    <HeroSlideArtwork variant={slide.artwork} />
                  </div>
                </div>
              ))}
            </div>

            {/* Carousel Pagination Dots */}
            <div
              role="tablist"
              aria-label="Carousel slides"
              className="absolute bottom-2.5 left-1/2 -translate-x-1/2 z-20 flex items-center gap-2"
            >
              {slides.map((slide, idx) => {
                const isActive = idx === activeSlide;
                return (
                  <button
                    key={slide.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    aria-label={`Slide ${idx + 1}`}
                    onClick={() => setActiveSlide(idx)}
                    className={`rounded-full transition-all duration-300 cursor-pointer ${
                      isActive
                        ? "w-2.5 h-2.5 bg-[#FBBF24] shadow-[0_0_8px_rgba(251,191,36,0.75)]"
                        : "w-2 h-2 bg-white/30 hover:bg-white/50"
                    }`}
                  />
                );
              })}
            </div>
          </section>

          {/* Trust Highlights Strip */}
          <section
            aria-label="Store highlights"
            className="grid grid-cols-3 divide-x divide-white/[0.10] rounded-xl bg-[#101424]/70 border border-white/[0.07] py-2.5 px-1"
          >
            <div className="flex items-center justify-center gap-1.5 sm:gap-2 px-1.5">
              <Truck
                className="w-5 h-5 sm:w-6 sm:h-6 text-[#FBBF24] shrink-0"
                strokeWidth={1.8}
                aria-hidden="true"
              />
              <span className="text-[10.5px] sm:text-[12.5px] leading-[1.2] font-medium text-slate-100 text-left">
                Fast U.S.
                <br />
                Shipping
              </span>
            </div>

            <div className="flex items-center justify-center gap-1.5 sm:gap-2 px-1.5">
              <ShieldCheck
                className="w-5 h-5 sm:w-6 sm:h-6 text-[#FBBF24] shrink-0"
                strokeWidth={1.8}
                aria-hidden="true"
              />
              <span className="text-[10.5px] sm:text-[12.5px] leading-[1.2] font-medium text-slate-100 text-left">
                Secure
                <br />
                Shopping
              </span>
            </div>

            <div className="flex items-center justify-center gap-1.5 sm:gap-2 px-1.5">
              <Gem
                className="w-5 h-5 sm:w-6 sm:h-6 text-[#FBBF24] shrink-0"
                strokeWidth={1.8}
                aria-hidden="true"
              />
              <span className="text-[10.5px] sm:text-[12.5px] leading-[1.2] font-medium text-slate-100 text-left">
                Unique
                <br />
                Finds
              </span>
            </div>
          </section>

          {/* Category Tab Buttons (All active; Fitness, Hobbies, Tech UI-only; Home removed) */}
          <nav
            aria-label="Store categories"
            className="flex items-center justify-center gap-1.5 sm:gap-2.5 overflow-x-auto no-scrollbar py-0.5"
          >
            {STATIC_CATEGORY_TABS.map((tab) => {
              const isAll = tab.active;
              return (
                <button
                  key={tab.id}
                  type="button"
                  aria-current={isAll ? "true" : undefined}
                  className={`inline-flex items-center justify-center gap-1.5 px-4 sm:px-5 py-1.5 sm:py-2 rounded-full text-[12px] sm:text-[13.5px] font-semibold whitespace-nowrap transition-all shrink-0 ${
                    isAll
                      ? "bg-gradient-to-r from-[#FF7A18] via-[#FF5A12] to-[#EA430A] border border-[#FDBA74]/55 text-white shadow-[0_4px_16px_-2px_rgba(249,115,22,0.6)] cursor-pointer"
                      : "bg-[#121626]/90 border border-white/20 text-white/88 hover:border-white/35 cursor-default"
                  }`}
                >
                  {tab.id === "fitness" && (
                    <Dumbbell className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-white/90" aria-hidden="true" />
                  )}
                  {tab.id === "hobbies" && (
                    <Gift className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-white/90" aria-hidden="true" />
                  )}
                  {tab.id === "tech" && (
                    <Smartphone className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-white/90" aria-hidden="true" />
                  )}
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </nav>

          {/* Section Heading (Row 1 Col 2 guideTitle) */}
          <section
            id="flash-sale-deals-grid"
            aria-labelledby="store-links-heading"
            className="flex flex-col gap-3 scroll-mt-4"
          >
            <div className="flex flex-col items-center justify-center pt-0.5 pb-1">
              <div className="inline-flex items-center gap-1.5 sm:gap-2">
                {!titleHasLeadingEmoji && (
                  <span
                    aria-hidden="true"
                    className="inline-flex items-center justify-center text-[#FF7A18] drop-shadow-[0_0_8px_rgba(255,122,24,0.65)]"
                  >
                    <Flame className="w-5 h-5 sm:w-6 sm:h-6 fill-[#F97316] text-[#FDE047]" />
                  </span>
                )}
                <h2
                  id="store-links-heading"
                  className="font-headline text-[18px] sm:text-[23px] leading-tight font-extrabold italic tracking-tight text-white text-center"
                >
                  {sectionTitle}
                </h2>
              </div>
              {/* Subtle fiery swoosh underline matching mockup */}
              <svg
                aria-hidden="true"
                viewBox="0 0 180 8"
                className="w-36 sm:w-44 h-2 mt-0.5 opacity-90"
                fill="none"
              >
                <path
                  d="M4 5.5C54 1.5 126 1.5 176 5.5"
                  stroke="url(#fs-swoosh)"
                  strokeWidth="2.6"
                  strokeLinecap="round"
                />
                <defs>
                  <linearGradient id="fs-swoosh" x1="4" y1="4" x2="176" y2="4" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stopColor="#F97316" stopOpacity="0.1" />
                    <stop offset="35%" stopColor="#F97316" />
                    <stop offset="65%" stopColor="#FBBF24" />
                    <stop offset="100%" stopColor="#F97316" stopOpacity="0.1" />
                  </linearGradient>
                </defs>
              </svg>
            </div>

            {/* 2-Column Store Deal Cards Grid */}
            <ul className="grid grid-cols-2 gap-2 sm:gap-3">
              {channels.map((channel, index) => {
                const categoryKey =
                  channel.category ??
                  resolveCategoryIconType(
                    undefined,
                    channel.icon,
                    `${channel.title} ${channel.subtitle}`,
                    channel.href,
                  );
                const catMeta = getCategoryIconMeta(categoryKey);
                const showItemImg =
                  Boolean(channel.imageUrl) && !failedItemImages[channel.id];
                const copy = parseCardDescAndPrice(
                  channel.subtitle,
                  channel.subtitleRich,
                );

                return (
                  <li
                    key={channel.id}
                    data-channel-id={channel.id}
                    ref={(el) => {
                      if (el) {
                        cardNodesRef.current.set(channel.id, el);
                      } else {
                        cardNodesRef.current.delete(channel.id);
                      }
                    }}
                    className="min-w-0"
                  >
                    <article className="group relative h-full overflow-hidden rounded-xl sm:rounded-2xl border border-white/[0.13] bg-gradient-to-br from-[#191E34]/95 via-[#131729]/95 to-[#0E1221]/95 hover:border-[#F97316]/65 hover:-translate-y-0.5 transition-all duration-200 ease-out shadow-[0_10px_26px_-10px_rgba(0,0,0,0.75),inset_0_1px_0_rgba(255,255,255,0.08)] p-1.5 sm:p-2.5 flex items-stretch gap-1.5 sm:gap-2.5 touch-manipulation">
                      {/* Left Thumbnail Image (Sheet Col 3, Row 2+) + Top-Left Category Badge (Sheet Col 4, Row 2+) */}
                      <div
                        className={`relative shrink-0 w-[44%] sm:w-[46%] min-h-[104px] sm:min-h-[132px] rounded-lg sm:rounded-xl overflow-hidden bg-gradient-to-br ${catMeta.fallbackBg} border border-white/[0.08]`}
                      >
                        {showItemImg ? (
                          // eslint-disable-next-line @next/next/no-img-element
                          <img
                            src={channel.imageUrl}
                            alt={channel.title}
                            loading="lazy"
                            referrerPolicy="no-referrer"
                            onError={() =>
                              setFailedItemImages((prev) => ({
                                ...prev,
                                [channel.id]: true,
                              }))
                            }
                            className="w-full h-full object-cover transition-transform duration-300 ease-out group-hover:scale-105"
                          />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center p-3">
                            <CategoryBadgeIcon
                              category={categoryKey}
                              className={`w-9 h-9 sm:w-11 sm:h-11 opacity-45 ${catMeta.fallbackAccent}`}
                            />
                          </div>
                        )}

                        {/* Category Icon Badge overlaid at top-left */}
                        <span
                          title={catMeta.label}
                          aria-hidden="true"
                          className={`absolute top-1 left-1 sm:top-1.5 sm:left-1.5 z-10 w-6 h-6 sm:w-7 sm:h-7 rounded-full border-[1.5px] border-white/85 shadow-[0_2px_8px_rgba(0,0,0,0.48)] flex items-center justify-center ${catMeta.badgeBg}`}
                        >
                          <CategoryBadgeIcon
                            category={categoryKey}
                            className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-white"
                          />
                        </span>
                      </div>

                      {/* Right Content Column: Title, Desc, Price (from Desc), Shop Now CTA */}
                      <div className="min-w-0 flex-1 flex flex-col justify-between py-0.5 text-left">
                        <div className="min-w-0">
                          <h3 className="font-headline text-[11.5px] sm:text-[15px] font-bold leading-[1.2] text-white truncate">
                            {channel.actionType === "contact" ? (
                              <a
                                href={buildContactMailHref({
                                  isMobile,
                                  email: channel.href.startsWith("mailto:")
                                    ? channel.href
                                    : CONTACT_EMAIL,
                                  shopName: profile.name,
                                })}
                                target={isMobile ? undefined : "_blank"}
                                rel={
                                  isMobile ? undefined : "noopener noreferrer"
                                }
                                onClick={() => onContactClick(channel, index + 1)}
                                className="block max-w-full truncate after:absolute after:inset-0 after:content-[''] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F97316] rounded-sm"
                              >
                                {channel.title}
                              </a>
                            ) : (
                              <a
                                href={channel.href}
                                target="_blank"
                                rel="noopener noreferrer"
                                onClick={() => onChannelClick(channel, index + 1)}
                                className="block max-w-full truncate after:absolute after:inset-0 after:content-[''] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F97316] rounded-sm"
                              >
                                {channel.title}
                              </a>
                            )}
                          </h3>

                          {copy.descText && (
                            <p
                              className={`mt-0.5 sm:mt-1 font-body text-[9.5px] sm:text-[11.5px] leading-[1.28] text-slate-300/85 break-words ${
                                copy.priceText ? "line-clamp-2" : "line-clamp-3"
                              }`}
                            >
                              {copy.descRich && copy.descRich.length > 0
                                ? renderRichSegments(copy.descRich)
                                : copy.descText}
                            </p>
                          )}
                        </div>

                        <div className="mt-1.5 sm:mt-2 flex flex-col gap-1 sm:gap-1.5">
                          {copy.priceText && (
                            <p className="font-headline text-[10.5px] sm:text-[13.5px] font-extrabold leading-tight text-[#FACC15] truncate">
                              {copy.priceRich && copy.priceRich.length > 0
                                ? renderRichSegments(copy.priceRich)
                                : copy.priceText}
                            </p>
                          )}

                          <span
                            aria-hidden="true"
                            className="copy-cta-primary pointer-events-none inline-flex items-center justify-center gap-0.5 sm:gap-1 w-full py-1 sm:py-1.5 px-1.5 sm:px-2.5 rounded-full bg-gradient-to-r from-[#FF7A18] via-[#FF5A12] to-[#E63E00] border border-[#FDBA74]/40 text-white text-[9.5px] sm:text-[12px] font-bold leading-none whitespace-nowrap shadow-[0_4px_12px_-2px_rgba(249,115,22,0.55)] group-hover:brightness-110 group-active:scale-[0.97] transition-all"
                          >
                            <span>
                              {channel.actionType === "contact"
                                ? "Contact"
                                : "Shop Now"}
                            </span>
                            <ArrowRight
                              className="w-2.5 h-2.5 sm:w-3.5 sm:h-3.5 shrink-0 transition-transform duration-150 group-hover:translate-x-0.5"
                              strokeWidth={2.6}
                            />
                          </span>
                        </div>
                      </div>
                    </article>
                  </li>
                );
              })}
            </ul>
          </section>
        </main>
      </div>
    </div>
  );
}
