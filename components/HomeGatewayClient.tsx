"use client";

import { DEFAULT_WALLPAPER_URL, PROFILE } from "@/lib/mintify-data";
import {
  AlertTriangle,
  ArrowRight,
  Info,
  Link2,
  Mail,
  Moon,
  Search,
  ShieldAlert,
  Sun,
} from "lucide-react";
import dynamic from "next/dynamic";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";

const ContactModal = dynamic(
  () => import("@/components/ContactModal").then((m) => m.ContactModal),
  { ssr: false },
);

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

const PREVIEW_PLACEHOLDER_CARDS = [
  { num: 1, title: "Creator Storefront", desc: "Official store link preview" },
  { num: 2, title: "Featured Collection", desc: "Curated deals & official links" },
  { num: 3, title: "Partner Brand Page", desc: "Verified shopping destination" },
] as const;

export function HomeGatewayClient() {
  const router = useRouter();
  const isDark = useSyncExternalStore(
    subscribeTheme,
    getThemeSnapshot,
    getThemeServerSnapshot,
  );

  const [tabIdInput, setTabIdInput] = useState("");
  const [inputError, setInputError] = useState<string | null>(null);
  const [checking, setChecking] = useState(false);
  const [contactOpen, setContactOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [bgLoaded, setBgLoaded] = useState(false);
  const [bgError, setBgError] = useState(false);

  const toastTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    };
  }, []);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    toastTimerRef.current = setTimeout(() => setToastMessage(null), 2400);
  };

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

  const homeShopCtx = {
    shop_id: "home-gateway",
    shop_tab: "home",
    shop_name: PROFILE.name,
    shop_domain: PROFILE.domain,
    shop_url: PROFILE.fullUrl,
    shop_source: "fallback" as const,
    shop_link_count: 0,
  };

  return (
    <div className="relative min-h-[100dvh] w-full flex flex-col items-center justify-center px-4 sm:px-5 py-6 pb-[max(2rem,env(safe-area-inset-bottom))] overflow-x-hidden">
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
        <div className="w-full max-w-[460px] flex flex-col gap-3.5 opacity-40 dark:opacity-30 blur-[4px] scale-[0.98]">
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

      {/* Foreground Crisp Liquid Glass Overlay Card */}
      <main className="relative z-10 w-full max-w-[460px] flex flex-col gap-4">
        {/* Compact Top Bar */}
        <header className="flex items-center justify-between gap-2">
          <div className="liquid-glass-pill inline-flex items-center gap-2 px-3 py-1.5 min-h-[36px] rounded-full bg-light-surface-container-lowest/80 dark:bg-[#111B17]/80 border border-light-surface-container-lowest/90 dark:border-white/[0.12]">
            <span
              aria-hidden="true"
              className="w-2 h-2 rounded-full bg-amber-500 dark:bg-amber-400 shrink-0"
            />
            <span className="font-mono text-[11px] font-medium leading-4 text-light-on-surface-variant dark:text-[#C4D6CD]">
              {PROFILE.name} · Gateway
            </span>
          </div>

          <button
            type="button"
            onClick={handleToggleTheme}
            aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
            aria-pressed={isDark}
            className="liquid-glass-pill inline-flex items-center justify-center w-9 h-9 rounded-full bg-light-surface-container-lowest/80 dark:bg-[#111B17]/80 border border-light-surface-container-lowest/90 dark:border-white/[0.12] text-light-on-surface-variant dark:text-[#A4B9AE] hover:text-light-on-surface dark:hover:text-[#F2F8F5] active:scale-95 transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary dark:focus-visible:ring-dark-primary touch-manipulation cursor-pointer"
          >
            {isDark ? (
              <Sun className="w-4 h-4" aria-hidden="true" />
            ) : (
              <Moon className="w-4 h-4" aria-hidden="true" />
            )}
          </button>
        </header>

        {/* Main Unambiguous Notice + CTA Card */}
        <section
          aria-labelledby="home-gateway-heading"
          className="liquid-glass-card w-full p-5 sm:p-6 rounded-2xl bg-light-surface-container-lowest/92 dark:bg-[#0E1815]/90 border border-light-surface-container-lowest dark:border-white/[0.14] flex flex-col gap-4 shadow-xl"
        >
          {/* Clear Notice Pill */}
          <div className="inline-flex items-center gap-2 self-start px-3 py-1 rounded-full bg-amber-500/12 dark:bg-amber-400/15 border border-amber-500/30 dark:border-amber-400/30 text-amber-800 dark:text-amber-200 text-label-sm">
            <ShieldAlert className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            <span>No Store Selected · Directory Home</span>
          </div>

          <div className="flex flex-col gap-1.5">
            <h1
              id="home-gateway-heading"
              className="font-headline text-[24px] leading-[30px] sm:text-[26px] sm:leading-[32px] font-bold tracking-[-0.3px] text-light-on-surface dark:text-[#F2F8F5]"
            >
              Looking for a specific store?
            </h1>
            <p className="font-body text-body-md text-light-on-surface-variant dark:text-[#A8BEB3] leading-relaxed text-pretty">
              This root home page is a{" "}
              <strong className="font-semibold text-light-on-surface dark:text-[#E7F3ED]">
                link hub gateway — not an active shop
              </strong>
              . No products are sold directly here. Open the creator&apos;s
              direct bio link or enter a valid{" "}
              <strong className="font-semibold text-light-on-surface dark:text-[#E7F3ED]">
                Sheet Tab ID
              </strong>{" "}
              below.
            </p>
          </div>

          {/* Primary CTA: Sheet Tab ID Lookup with live validation */}
          <form
            onSubmit={handleLookupSubmit}
            className="flex flex-col gap-2.5 pt-1"
            noValidate
          >
            <label
              htmlFor="sheet-tab-id-input"
              className="text-label-sm text-light-on-surface dark:text-[#D9E8E0]"
            >
              Open a store by Sheet Tab ID (gid)
            </label>
            <div className="flex items-center gap-2">
              <div className="relative flex-1 min-w-0">
                <Search
                  className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-light-outline dark:text-dark-outline"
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
                  placeholder="Enter Sheet Tab ID (e.g. 0 or 1847291042)"
                  className="w-full pl-9 pr-3 py-2.5 min-h-[44px] rounded-xl bg-light-surface-container-low dark:bg-[#16231F] border border-light-outline-variant/80 dark:border-white/[0.14] text-body-md text-light-on-surface dark:text-[#F2F8F5] placeholder:text-light-outline dark:placeholder:text-[#7E968B] focus:outline-none focus:ring-2 focus:ring-light-primary dark:focus:ring-dark-primary"
                />
              </div>

              <button
                type="submit"
                disabled={checking}
                className="shrink-0 inline-flex items-center justify-center gap-1.5 px-4 min-h-[44px] rounded-xl bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary hover:opacity-92 active:scale-[0.98] transition-all text-label-lg whitespace-nowrap touch-manipulation cursor-pointer disabled:opacity-60"
              >
                <span>{checking ? "Checking…" : "Open"}</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            {inputError && (
              <div
                role="alert"
                className="flex items-start gap-2 rounded-lg bg-light-error/10 dark:bg-dark-error/12 border border-light-error/25 dark:border-dark-error/25 px-3 py-2 text-body-sm text-light-error dark:text-dark-error"
              >
                <AlertTriangle
                  className="w-4 h-4 shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <span>{inputError}</span>
              </div>
            )}
          </form>

          {/* Clear Guidance Box */}
          <div className="rounded-xl bg-light-surface-container-low/90 dark:bg-white/[0.04] border border-light-outline-variant/45 dark:border-white/[0.08] p-3.5 flex flex-col gap-2.5">
            <div className="flex items-start gap-2.5">
              <Link2
                className="w-4 h-4 text-light-primary dark:text-dark-primary shrink-0 mt-0.5"
                aria-hidden="true"
              />
              <p className="text-body-sm text-light-on-surface-variant dark:text-[#A4B9AE] text-pretty">
                <span className="font-semibold text-light-on-surface dark:text-[#E5F2EC]">
                  Came from TikTok, Instagram, or YouTube?
                </span>{" "}
                Return to the creator&apos;s profile and tap their full bio link
                (format:{" "}
                <code className="font-mono text-[11px] px-1.5 py-0.5 rounded bg-light-surface-container dark:bg-white/[0.08] text-light-primary dark:text-dark-primary">
                  /sheet-tab-id
                </code>
                ).
              </p>
            </div>

            <div className="flex items-start gap-2.5">
              <Info
                className="w-4 h-4 text-light-primary dark:text-dark-primary shrink-0 mt-0.5"
                aria-hidden="true"
              />
              <p className="text-body-sm text-light-on-surface-variant dark:text-[#A4B9AE] text-pretty">
                Each individual store page is loaded from its dedicated Sheet
                Tab ID and displays verified links for that store only.
              </p>
            </div>
          </div>

          {/* Secondary CTA */}
          <div className="flex items-center justify-between gap-2 pt-1 border-t border-light-outline-variant/35 dark:border-white/[0.08]">
            <span className="text-label-sm text-light-on-surface-variant dark:text-[#8FA89C]">
              Need help or partnership info?
            </span>
            <button
              type="button"
              onClick={() => setContactOpen(true)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 min-h-[36px] rounded-full bg-light-surface-container/80 dark:bg-white/[0.07] border border-light-outline-variant/50 dark:border-white/[0.12] text-label-sm text-light-on-surface dark:text-[#E5F2EC] hover:bg-light-surface-container dark:hover:bg-white/[0.12] transition-colors touch-manipulation cursor-pointer"
            >
              <Mail className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Contact Us</span>
            </button>
          </div>
        </section>
      </main>

      {/* Accessible Live Toast */}
      <div
        role="status"
        aria-live="polite"
        className="fixed bottom-5 left-1/2 -translate-x-1/2 z-50 pointer-events-none px-4"
      >
        {toastMessage && (
          <div
            key={toastMessage}
            className="animate-toast-in liquid-glass-pill px-4 py-2.5 rounded-full bg-light-on-surface text-light-surface dark:bg-[#172620] dark:text-[#F2F8F5] dark:border dark:border-white/15 text-label-sm shadow-lg whitespace-nowrap"
          >
            {toastMessage}
          </div>
        )}
      </div>

      {/* Lazy-Loaded Contact Modal */}
      {contactOpen && (
        <ContactModal
          open={contactOpen}
          shopName={PROFILE.name}
          shopEmail={PROFILE.email}
          shopContext={homeShopCtx}
          onClose={() => setContactOpen(false)}
          onNotify={showToast}
        />
      )}
    </div>
  );
}
