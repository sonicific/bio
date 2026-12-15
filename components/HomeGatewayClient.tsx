"use client";

import { useIsMobile } from "@/hooks/use-mobile";
import {
  CONTACT_EMAIL,
  DEFAULT_WALLPAPER_URL,
  PROFILE,
  buildContactMailHref,
} from "@/lib/mintify-data";
import {
  AlertTriangle,
  ArrowRight,
  Compass,
  Link2,
  Mail,
  Moon,
  Search,
  Sun,
} from "lucide-react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useState, useSyncExternalStore } from "react";

const VALID_SHEET_TAB_ID_REGEX = /^[a-zA-Z0-9._\-\s]{1,80}$/;

function subscribeTheme(callback: () => void) {
  const observer = new MutationObserver(callback);
  observer.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["class"],
  });
  return () => observer.disconnect();
}

function getThemeSnapshot() {
  return document.documentElement.classList.contains("dark");
}

function getThemeServerSnapshot() {
  return false;
}

function normalizeSheetTabInput(raw: string): string {
  const trimmed = raw.trim();
  // Support pasting a full Google Sheets URL containing `#gid=123456` or `?gid=123456`
  const gidMatch = trimmed.match(/[?#&]gid=([0-9]{1,20})/i);
  if (gidMatch?.[1]) {
    return gidMatch[1];
  }
  return trimmed
    .replace(/^https?:\/\//i, "")
    .replace(/^www\./i, "")
    .replace(/^\/+/, "")
    .replace(/\/.*$/, "")
    .trim();
}

function BrandAppIcon({
  idPrefix,
  className = "w-14 h-14",
}: {
  idPrefix: string;
  className?: string;
}) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 512 512"
      aria-hidden="true"
      className={className}
    >
      <defs>
        <linearGradient id={`${idPrefix}-bg`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#0B3B2B" />
          <stop offset="0.55" stopColor="#072319" />
          <stop offset="1" stopColor="#04120D" />
        </linearGradient>
        <radialGradient id={`${idPrefix}-glow`} cx="30%" cy="20%" r="85%">
          <stop offset="0" stopColor="#34D399" stopOpacity="0.55" />
          <stop offset="0.55" stopColor="#10B981" stopOpacity="0.14" />
          <stop offset="1" stopColor="#10B981" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`${idPrefix}-leaf`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#D5FFEF" />
          <stop offset="0.45" stopColor="#4ADE9F" />
          <stop offset="1" stopColor="#059669" />
        </linearGradient>
      </defs>
      <rect width="512" height="512" rx="120" fill={`url(#${idPrefix}-bg)`} />
      <rect width="512" height="512" rx="120" fill={`url(#${idPrefix}-glow)`} />
      <rect
        x="2"
        y="2"
        width="508"
        height="508"
        rx="118"
        fill="none"
        stroke="#FFFFFF"
        strokeOpacity="0.16"
        strokeWidth="4"
      />
      <path
        d="M256 96 C360 160 408 260 360 356 C320 430 256 452 256 452 C256 452 192 430 152 356 C104 260 152 160 256 96 Z"
        fill={`url(#${idPrefix}-leaf)`}
      />
      <path
        d="M256 452 V208 M256 300 L330 232 M256 344 L182 276"
        fill="none"
        stroke="#042F23"
        strokeOpacity="0.5"
        strokeWidth="13"
        strokeLinecap="round"
      />
      <ellipse
        cx="196"
        cy="170"
        rx="86"
        ry="52"
        fill="#FFFFFF"
        fillOpacity="0.18"
        transform="rotate(-28 196 170)"
      />
    </svg>
  );
}

const PREVIEW_PLACEHOLDER_CARDS = [
  { num: 1, title: "Creator Storefront", desc: "Official store link preview" },
  { num: 2, title: "Featured Collection", desc: "Curated deals & official links" },
  { num: 3, title: "Partner Brand Page", desc: "Verified shopping destination" },
] as const;

export function HomeGatewayClient() {
  const router = useRouter();
  const isMobile = useIsMobile();
  const isDark = useSyncExternalStore(
    subscribeTheme,
    getThemeSnapshot,
    getThemeServerSnapshot,
  );
  const contactHref = buildContactMailHref({
    isMobile,
    email: CONTACT_EMAIL,
    shopName: PROFILE.name,
  });

  const [tabIdInput, setTabIdInput] = useState("");
  const [inputError, setInputError] = useState<string | null>(null);
  const [checking, setChecking] = useState(false);
  const [bgLoaded, setBgLoaded] = useState(false);
  const [bgError, setBgError] = useState(false);

  const handleToggleTheme = () => {
    const nextDark = !isDark;
    document.documentElement.classList.toggle("dark", nextDark);
    try {
      localStorage.setItem("yourlink-theme", nextDark ? "dark" : "light");
    } catch {
      // Ignore storage errors in restricted contexts
    }
  };

  const handleLookupSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setInputError(null);

    const cleaned = normalizeSheetTabInput(tabIdInput);
    if (!cleaned) {
      setInputError("Please enter a Sheet Tab ID (e.g. 0 or 1847291042).");
      return;
    }

    if (!VALID_SHEET_TAB_ID_REGEX.test(cleaned)) {
      setInputError(
        "Invalid Sheet Tab ID format. Use only numbers, letters, dots (.), hyphens (-), or underscores (_).",
      );
      return;
    }

    setChecking(true);
    try {
      const res = await fetch(
        `/api/shop?id=${encodeURIComponent(cleaned)}&strict=1`,
        { cache: "no-store" },
      );

      if (!res.ok) {
        const body = (await res.json().catch(() => ({}))) as {
          error?: string;
        };
        if (res.status === 404) {
          setInputError(
            `Sheet Tab ID "${cleaned}" was not found. Please check the ID and try again.`,
          );
        } else if (res.status === 429) {
          setInputError("Too many checks. Please wait a moment and try again.");
        } else {
          setInputError(
            body.error ||
              `Invalid Sheet Tab ID "${cleaned}". Please check and try again.`,
          );
        }
        setChecking(false);
        return;
      }

      router.push(`/${encodeURIComponent(cleaned)}`);
    } catch {
      setInputError(
        "Unable to verify this Sheet Tab ID right now. Please try again.",
      );
      setChecking(false);
    }
  };

  return (
    <div className="relative min-h-[100dvh] w-full flex flex-col items-center justify-center px-4 sm:px-6 py-8 pb-[max(2.5rem,env(safe-area-inset-bottom))] overflow-x-hidden">
      {/* Viewport-Fixed Background Stack with instant fallback color beneath wallpaper */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[#E5F4EC] dark:bg-[#070D0B]"
      >
        <div className="absolute inset-0 bg-[#E5F4EC] dark:bg-[#070D0B]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,_#9FFDD3_0%,_#E5F4EC_45%,_#F6FBF5_100%)] dark:bg-[radial-gradient(ellipse_at_top_left,_#0A3B2C_0%,_#091411_48%,_#050A08_100%)]" />

        {!bgError && (
          <Image
            src={DEFAULT_WALLPAPER_URL}
            alt=""
            fill
            loading="lazy"
            fetchPriority="low"
            unoptimized
            sizes="100vw"
            referrerPolicy="no-referrer"
            onLoad={() => setBgLoaded(true)}
            onError={() => setBgError(true)}
            aria-hidden="true"
            className={`select-none object-cover transition-opacity duration-500 ease-out dark:saturate-125 ${
              bgLoaded ? "opacity-80 dark:opacity-30" : "opacity-0"
            }`}
          />
        )}

        <div className="hidden dark:block absolute -top-24 -left-24 w-[420px] h-[420px] rounded-full bg-[#10B981]/20 blur-[110px]" />
        <div className="hidden dark:block absolute top-1/3 -right-28 w-[380px] h-[380px] rounded-full bg-[#0EA5E9]/14 blur-[120px]" />
        <div className="hidden dark:block absolute -bottom-28 left-1/4 w-[400px] h-[400px] rounded-full bg-[#047857]/22 blur-[120px]" />

        <div className="absolute inset-0 bg-light-surface/40 dark:bg-[#070D0B]/62" />
      </div>

      {/* Softly Blurred Non-Interactive Store Layout Silhouette behind the Overlay */}
      <div
        aria-hidden="true"
        className="pointer-events-none select-none fixed inset-0 z-[1] flex items-center justify-center px-4 sm:px-5 overflow-hidden"
      >
        <div className="w-full max-w-[460px] flex flex-col gap-3.5 opacity-35 dark:opacity-25 blur-[5px] scale-[0.98]">
          <div className="liquid-glass-card p-4 rounded-lg bg-light-surface-container-lowest/70 dark:bg-[#111B17]/70 border border-light-surface-container-lowest/80 dark:border-white/[0.1] flex items-center gap-4">
            <div className="w-16 h-16 rounded-full bg-light-secondary-container/80 dark:bg-dark-secondary-container/80 shrink-0" />
            <div className="flex-1 flex flex-col gap-2">
              <div className="h-5 w-36 rounded-full bg-light-primary/25 dark:bg-dark-primary/25" />
              <div className="h-3.5 w-52 rounded-full bg-light-outline-variant/60 dark:bg-white/15" />
            </div>
          </div>

          {PREVIEW_PLACEHOLDER_CARDS.map((item) => (
            <div
              key={item.num}
              className="liquid-glass-card p-3.5 rounded-lg bg-light-surface-container-lowest/70 dark:bg-[#111B17]/70 border border-light-surface-container-lowest/80 dark:border-white/[0.1] flex items-center gap-3"
            >
              <div className="w-10 h-10 rounded-md bg-[#10B981]/15 border border-[#10B981]/30 flex items-center justify-center text-light-primary dark:text-dark-primary font-bold text-sm shrink-0">
                {item.num}
              </div>
              <div className="min-w-0 flex-1">
                <div className="text-title-md text-light-on-surface/80 dark:text-white/75 truncate">
                  {item.title}
                </div>
                <div className="text-body-sm text-light-on-surface-variant/70 dark:text-white/50 truncate">
                  {item.desc}
                </div>
              </div>
              <div className="h-8 w-20 rounded-full bg-light-surface-container dark:bg-white/10 shrink-0" />
            </div>
          ))}
        </div>
      </div>

      {/* Frosted Overlay Backdrop Scrim */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-[2] bg-light-surface/35 dark:bg-[#050A08]/45 backdrop-blur-[2px]"
      />

      {/* Foreground Crisp Liquid Glass Gateway Shell */}
      <main className="relative z-10 w-full max-w-[460px] flex flex-col gap-5">
        {/* Compact Calm Top Bar */}
        <header className="flex items-center justify-between gap-2 px-0.5">
          <div className="liquid-glass-pill inline-flex items-center gap-2 pl-2 pr-3 h-9 rounded-full bg-light-surface-container-lowest/60 dark:bg-[#111B17]/60 border border-light-surface-container-lowest/75 dark:border-white/[0.10] min-w-0">
            <BrandAppIcon
              idPrefix="header-logo"
              className="w-5 h-5 rounded-md shrink-0 shadow-xs"
            />
            <span className="font-headline text-[12px] font-semibold tracking-tight text-light-on-surface/80 dark:text-[#D5E6DE] truncate">
              {PROFILE.name}
            </span>
          </div>

          <div className="flex items-center gap-1.5 shrink-0">
            <a
              href={contactHref}
              target={isMobile ? undefined : "_blank"}
              rel={isMobile ? undefined : "noopener noreferrer"}
              title={isMobile ? `Email ${CONTACT_EMAIL}` : "Open Gmail"}
              aria-label={`Contact via email (${CONTACT_EMAIL})`}
              className="liquid-glass-pill inline-flex items-center gap-1.5 px-3 h-9 rounded-full bg-light-surface-container-lowest/45 dark:bg-[#111B17]/45 border border-light-surface-container-lowest/60 dark:border-white/[0.08] text-label-sm text-light-on-surface-variant/50 dark:text-[#A4B9AE]/55 hover:text-light-on-surface/85 dark:hover:text-[#F2F8F5]/85 hover:bg-light-surface-container-lowest/75 dark:hover:bg-[#182621]/75 active:scale-95 transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary dark:focus-visible:ring-dark-primary touch-manipulation whitespace-nowrap"
            >
              <Mail className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>Contact</span>
            </a>

            <button
              type="button"
              onClick={handleToggleTheme}
              aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
              aria-pressed={isDark}
              className="liquid-glass-pill inline-flex items-center justify-center w-9 h-9 rounded-full bg-light-surface-container-lowest/45 dark:bg-[#111B17]/45 border border-light-surface-container-lowest/60 dark:border-white/[0.08] text-light-on-surface-variant/50 dark:text-[#A4B9AE]/55 hover:text-light-on-surface/85 dark:hover:text-[#F2F8F5]/85 hover:bg-light-surface-container-lowest/75 dark:hover:bg-[#182621]/75 active:scale-95 transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary dark:focus-visible:ring-dark-primary touch-manipulation cursor-pointer"
            >
              {isDark ? (
                <Sun className="w-4 h-4" aria-hidden="true" />
              ) : (
                <Moon className="w-4 h-4" aria-hidden="true" />
              )}
            </button>
          </div>
        </header>

        {/* Main Spacious Liquid Glass Gateway Card */}
        <section
          aria-labelledby="home-gateway-heading"
          className="liquid-glass-card w-full p-6 sm:p-8 rounded-3xl bg-light-surface-container-lowest/90 dark:bg-[#0E1815]/88 border border-light-surface-container-lowest dark:border-white/[0.14] flex flex-col gap-7 shadow-xl"
        >
          {/* Centered Hero Identity + App Icon */}
          <div className="flex flex-col items-center text-center gap-3.5 pt-1">
            <div className="relative flex items-center justify-center">
              <div
                aria-hidden="true"
                className="absolute inset-0 scale-125 rounded-full bg-[#10B981]/25 dark:bg-[#34D399]/22 blur-xl pointer-events-none"
              />
              <div className="relative p-1 rounded-[20px] bg-white/80 dark:bg-white/[0.08] border border-white dark:border-white/[0.16] shadow-md">
                <BrandAppIcon
                  idPrefix="hero-logo"
                  className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl block"
                />
              </div>
            </div>

            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-light-surface-container/85 dark:bg-white/[0.06] border border-light-outline-variant/45 dark:border-white/[0.10] text-light-on-surface-variant dark:text-[#A8BEB3] text-[11px] font-medium">
              <Compass
                className="w-3.5 h-3.5 text-[#059669] dark:text-[#34D399] shrink-0"
                aria-hidden="true"
              />
              <span>Link Hub Gateway</span>
            </div>

            <div className="flex flex-col gap-1.5 max-w-[340px]">
              <h1
                id="home-gateway-heading"
                className="font-headline text-[24px] leading-[30px] sm:text-[26px] sm:leading-[32px] font-bold tracking-[-0.3px] text-light-on-surface dark:text-[#F2F8F5]"
              >
                Looking for a store?
              </h1>
              <p className="font-body text-body-md text-light-on-surface-variant dark:text-[#9FB6AA] leading-relaxed text-pretty">
                Enter a store&apos;s{" "}
                <span className="font-medium text-light-on-surface dark:text-[#E5F2EC]">
                  Sheet Tab ID
                </span>{" "}
                below to open its verified link hub.
              </p>
            </div>
          </div>

          {/* Primary CTA: Clean Spacious Lookup Form */}
          <form
            onSubmit={handleLookupSubmit}
            className="flex flex-col gap-2.5"
            noValidate
          >
            <div className="flex items-center justify-between px-0.5">
              <label
                htmlFor="sheet-tab-id-input"
                className="text-label-sm font-semibold text-light-on-surface dark:text-[#D9E8E0]"
              >
                Sheet Tab ID
              </label>
              <span className="font-mono text-[11px] text-light-on-surface-variant/75 dark:text-[#86A094]">
                gid or slug
              </span>
            </div>

            <div className="flex items-center gap-2.5">
              <div className="relative flex-1 min-w-0">
                <Search
                  className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-light-outline dark:text-dark-outline"
                  aria-hidden="true"
                />
                <input
                  id="sheet-tab-id-input"
                  type="text"
                  autoCapitalize="none"
                  autoCorrect="off"
                  spellCheck={false}
                  value={tabIdInput}
                  onChange={(e) => {
                    setTabIdInput(e.target.value);
                    if (inputError) setInputError(null);
                  }}
                  placeholder="e.g. 0 or 1847291042"
                  className="w-full pl-10 pr-3.5 py-3 min-h-[48px] rounded-2xl bg-light-surface-container-low/90 dark:bg-[#15221E] border border-light-outline-variant/70 dark:border-white/[0.13] text-body-md text-light-on-surface dark:text-[#F2F8F5] placeholder:text-light-outline/80 dark:placeholder:text-[#7A9287] focus:outline-none focus:border-[#10B981]/70 focus:ring-4 focus:ring-[#10B981]/15 transition-all"
                />
              </div>

              <button
                type="submit"
                disabled={checking}
                className="shrink-0 inline-flex items-center justify-center gap-1.5 px-5 min-h-[48px] rounded-2xl bg-light-primary dark:bg-[#10B981] text-light-on-primary dark:text-[#042419] font-semibold hover:opacity-92 active:scale-[0.98] shadow-sm transition-all text-label-lg whitespace-nowrap touch-manipulation cursor-pointer disabled:opacity-60"
              >
                <span>{checking ? "Opening…" : "Open"}</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            {inputError && (
              <div
                role="alert"
                className="mt-0.5 flex items-start gap-2 rounded-xl bg-light-error/10 dark:bg-dark-error/12 border border-light-error/25 dark:border-dark-error/25 px-3.5 py-2.5 text-body-sm text-light-error dark:text-dark-error"
              >
                <AlertTriangle
                  className="w-4 h-4 shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <span>{inputError}</span>
              </div>
            )}
          </form>

          {/* Subtle Airy Footer Hint (no nested box clutter) */}
          <div className="pt-5 border-t border-light-outline-variant/30 dark:border-white/[0.08] flex items-center justify-center gap-2 text-center">
            <Link2
              className="w-3.5 h-3.5 text-[#059669] dark:text-[#34D399] shrink-0"
              aria-hidden="true"
            />
            <p className="text-[12px] leading-5 text-light-on-surface-variant/85 dark:text-[#8FA89C]">
              From social media? Tap the creator&apos;s bio link{" "}
              <code className="font-mono text-[11px] px-1.5 py-0.5 rounded-md bg-light-surface-container dark:bg-white/[0.07] text-light-primary dark:text-[#6EE7B7]">
                /id
              </code>
            </p>
          </div>
        </section>
      </main>
    </div>
  );
}
