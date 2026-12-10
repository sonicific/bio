'use client';

import React, { useRef, useState, useSyncExternalStore } from 'react';
import Image from 'next/image';
import { MotionConfig, motion } from 'motion/react';
import { Copy, Check } from 'lucide-react';
import { ChannelLinkItem, ShopData } from '@/lib/mintify-data';
import {
  ChannelBrandIcon,
  getChannelIconBoxClasses,
} from '@/components/BrandIcons';
import { LiquidGlassHeader } from '@/components/LiquidGlassHeader';
import { ShoppingGuideCard } from '@/components/ShoppingGuideCard';
import { QrCodeModal } from '@/components/QrCodeModal';
import { ContactModal } from '@/components/ContactModal';

function subscribeTheme(callback: () => void) {
  const observer = new MutationObserver(callback);
  observer.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ['class'],
  });
  return () => observer.disconnect();
}

function getThemeSnapshot() {
  return document.documentElement.classList.contains('dark');
}

function getThemeServerSnapshot() {
  return false;
}

interface MintifyHubClientProps {
  shopData: ShopData;
}

export function MintifyHubClient({ shopData }: MintifyHubClientProps) {
  const { profile, channels } = shopData;

  const isDark = useSyncExternalStore(
    subscribeTheme,
    getThemeSnapshot,
    getThemeServerSnapshot
  );
  const [qrOpen, setQrOpen] = useState(false);
  const [contactOpen, setContactOpen] = useState(false);
  const [justShared, setJustShared] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [bgError, setBgError] = useState(false);
  const [avatarError, setAvatarError] = useState(false);

  const toastTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const copyTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    toastTimerRef.current = setTimeout(() => {
      setToastMessage(null);
    }, 2400);
  };

  const handleToggleTheme = () => {
    const nextDark = !isDark;
    document.documentElement.classList.toggle('dark', nextDark);
    try {
      localStorage.setItem('yourlink-theme', nextDark ? 'dark' : 'light');
    } catch {
      // Ignore storage errors in restricted contexts
    }
  };

  const handleShare = async () => {
    const shareUrl =
      typeof window !== 'undefined' && window.location.hostname !== 'localhost'
        ? window.location.href
        : profile.fullUrl;

    if (typeof navigator !== 'undefined' && navigator.share) {
      try {
        await navigator.share({
          title: profile.name,
          text: `${profile.name} — ${profile.tagline}`,
          url: shareUrl,
        });
        setJustShared(true);
        setTimeout(() => setJustShared(false), 1600);
        return;
      } catch {
        // Fallback to clipboard when native share sheet is dismissed
      }
    }

    try {
      await navigator.clipboard.writeText(shareUrl);
      setJustShared(true);
      showToast('Profile link copied to clipboard');
      setTimeout(() => setJustShared(false), 1600);
    } catch {
      showToast(`Share URL: ${profile.fullUrl}`);
    }
  };

  const handleCopyDomain = async () => {
    try {
      await navigator.clipboard.writeText(profile.fullUrl);
      showToast(`Copied ${profile.fullUrl}`);
    } catch {
      showToast(profile.fullUrl);
    }
  };

  const handleCopyChannelUrl = async (channel: ChannelLinkItem) => {
    const textToCopy = channel.href.startsWith('mailto:')
      ? channel.href.slice(7)
      : channel.href;
    const label = channel.displayDomain || channel.title;
    try {
      await navigator.clipboard.writeText(textToCopy);
      setCopiedId(channel.id);
      showToast(`Copied ${label} — paste in Chrome or Safari`);
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
      copyTimerRef.current = setTimeout(() => setCopiedId(null), 1800);
    } catch {
      showToast(textToCopy);
    }
  };

  const initials = profile.name
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() || '')
    .join('');

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-[100dvh] w-full flex flex-col items-center px-4 sm:px-5 pt-4 pb-[max(2rem,env(safe-area-inset-bottom))] overflow-x-hidden">
        {/* Strictly Viewport-Fixed Liquid Glass Ambient Background Stack */}
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[#EFF7F1] dark:bg-[#070D0B]"
        >
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,_#9FFDD3_0%,_#E5F4EC_45%,_#F6FBF5_100%)] dark:bg-[radial-gradient(ellipse_at_top_left,_#0A3B2C_0%,_#091411_48%,_#050A08_100%)]" />

          {!bgError && (
            <Image
              src={profile.wallpaperUrl}
              alt=""
              fill
              priority
              unoptimized
              sizes="100vw"
              referrerPolicy="no-referrer"
              onError={() => setBgError(true)}
              aria-hidden="true"
              className="select-none object-cover opacity-85 dark:opacity-35 dark:saturate-125"
            />
          )}

          {/* Soft Obsidian-Emerald Aurora Pools for rich Dark Mode glass refraction */}
          <div className="hidden dark:block absolute -top-24 -left-24 w-[420px] h-[420px] rounded-full bg-[#10B981]/20 blur-[110px]" />
          <div className="hidden dark:block absolute top-1/3 -right-28 w-[380px] h-[380px] rounded-full bg-[#0EA5E9]/14 blur-[120px]" />
          <div className="hidden dark:block absolute -bottom-28 left-1/4 w-[400px] h-[400px] rounded-full bg-[#047857]/22 blur-[120px]" />

          <div className="absolute inset-0 bg-light-surface/30 dark:bg-[#070D0B]/58" />
        </div>

        {/* Mobile-First Centered Liquid Glass Shell */}
        <div className="relative z-10 w-full max-w-[460px] flex-1 flex flex-col gap-4 sm:gap-5">
          <LiquidGlassHeader
            domain={profile.domain}
            isDark={isDark}
            onToggleTheme={handleToggleTheme}
            onOpenQr={() => setQrOpen(true)}
            onShare={handleShare}
            onCopyDomain={handleCopyDomain}
            justShared={justShared}
          />

          <main className="flex-1 flex flex-col gap-4">
            {/* Profile Identity Card */}
            <section aria-labelledby="profile-heading">
              <motion.div
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
                className="liquid-glass-card w-full p-4 rounded-lg bg-light-surface-container-lowest/75 dark:bg-[#111B17]/70 border border-light-surface-container-lowest/85 dark:border-white/[0.11] flex items-center gap-4"
              >
                <div className="liquid-glass-pill shrink-0 w-[72px] h-[72px] sm:w-20 sm:h-20 rounded-full p-[3px] bg-white/95 dark:bg-white/90 border border-white dark:border-white/95 flex items-center justify-center overflow-hidden">
                  {!avatarError ? (
                    <Image
                      src={profile.avatarUrl}
                      alt={`${profile.name} official logo`}
                      width={80}
                      height={80}
                      priority
                      unoptimized
                      referrerPolicy="no-referrer"
                      onError={() => setAvatarError(true)}
                      className="w-full h-full rounded-full object-cover"
                    />
                  ) : (
                    <span className="font-headline text-headline-md text-light-primary dark:text-dark-primary">
                      {initials || 'MS'}
                    </span>
                  )}
                </div>

                <div className="min-w-0 flex-1 flex flex-col items-start gap-1 text-left">
                  <a
                    href={profile.fullUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center max-w-full hover:opacity-85 transition-opacity duration-150 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary dark:focus-visible:ring-dark-primary rounded-sm"
                  >
                    <h1
                      id="profile-heading"
                      className="font-headline text-display-md-mobile sm:text-display-md text-shadow-shop bg-gradient-to-r from-light-primary via-light-primary-container to-accent dark:from-[#ECFFF7] dark:via-[#86E6BF] dark:to-[#34D399] bg-clip-text text-transparent truncate"
                    >
                      {profile.name}
                    </h1>
                  </a>
                  <p className="font-body text-body-md text-light-on-surface-variant dark:text-[#A8BEB3] text-pretty">
                    {profile.tagline}
                  </p>
                </div>
              </motion.div>
            </section>

            {/* Chrome / Safari Shopping Experience Guide Card */}
            <ShoppingGuideCard />

            {/* Store Web Links Stack from Sheet */}
            <section aria-labelledby="store-links-heading">
              <h2 id="store-links-heading" className="sr-only">
                {profile.name} Official Store Links
              </h2>
              <ul className="flex flex-col gap-3">
                {channels.map((channel) => {
                  const isCopied = copiedId === channel.id;

                  return (
                    <li key={channel.id}>
                      <article className="liquid-glass-card group w-full rounded-lg bg-light-surface-container-lowest/75 dark:bg-[#111B17]/68 border border-light-surface-container-lowest/85 dark:border-white/[0.11] hover:bg-light-surface-container-lowest/92 dark:hover:bg-[#172620]/84 dark:hover:border-white/[0.18] transition-all duration-150 ease-out flex items-start gap-2 pr-2.5">
                        {channel.actionType === 'contact' ? (
                          <button
                            type="button"
                            onClick={() => setContactOpen(true)}
                            className="flex-1 min-w-0 px-3.5 py-3.5 min-h-[76px] flex items-center gap-3.5 text-left active:scale-[0.99] transition-transform duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-light-primary dark:focus-visible:ring-dark-primary rounded-l-lg touch-manipulation cursor-pointer"
                          >
                            <div
                              className={`shrink-0 w-12 h-12 rounded-md border flex items-center justify-center transition-colors duration-150 ${getChannelIconBoxClasses(
                                channel.icon
                              )}`}
                            >
                              <ChannelBrandIcon icon={channel.icon} variant="card" />
                            </div>
                            <div className="min-w-0 flex-1">
                              <h3 className="font-body text-title-md text-shadow-title text-light-on-surface dark:text-[#F2F8F5] truncate">
                                {channel.title}
                              </h3>
                              <p className="font-body text-body-sm text-light-on-surface-variant dark:text-[#9EB5AA] truncate">
                                {channel.subtitle}
                              </p>
                            </div>
                          </button>
                        ) : (
                          <a
                            href={channel.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex-1 min-w-0 px-3.5 py-3.5 min-h-[76px] flex items-center gap-3.5 text-left active:scale-[0.99] transition-transform duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-light-primary dark:focus-visible:ring-dark-primary rounded-l-lg touch-manipulation"
                          >
                            <div
                              className={`shrink-0 w-12 h-12 rounded-md border flex items-center justify-center transition-colors duration-150 ${getChannelIconBoxClasses(
                                channel.icon
                              )}`}
                            >
                              <ChannelBrandIcon icon={channel.icon} variant="card" />
                            </div>
                            <div className="min-w-0 flex-1">
                              <h3 className="font-body text-title-md text-shadow-title text-light-on-surface dark:text-[#F2F8F5] truncate">
                                {channel.title}
                              </h3>
                              {channel.displayDomain && (
                                <p className="font-mono text-[11px] leading-4 text-light-primary/85 dark:text-[#7BD8B1]/90 truncate mt-0.5">
                                  {channel.displayDomain}
                                </p>
                              )}
                              <p className="font-body text-body-sm text-light-on-surface-variant dark:text-[#9EB5AA] truncate mt-0.5">
                                {channel.subtitle}
                              </p>
                            </div>
                          </a>
                        )}

                        {/* Top-Aligned Quick Copy Store Link Button */}
                        <button
                          type="button"
                          onClick={() => handleCopyChannelUrl(channel)}
                          aria-label={`Copy link for ${channel.title}`}
                          title={`Copy ${channel.displayDomain || channel.href}`}
                          className={`self-start mt-3 shrink-0 inline-flex items-center justify-center gap-1.5 px-2.5 min-h-[34px] rounded-full border text-label-sm transition-all duration-150 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary dark:focus-visible:ring-dark-primary touch-manipulation cursor-pointer whitespace-nowrap ${
                            isCopied
                              ? 'bg-[#10B981]/15 dark:bg-[#10B981]/20 border-[#10B981]/45 text-light-primary dark:text-[#7BD8B1]'
                              : 'bg-light-surface-container/75 dark:bg-white/[0.06] border-light-outline-variant/45 dark:border-white/[0.10] text-light-on-surface-variant dark:text-[#B4C7BE] hover:bg-light-surface-container dark:hover:bg-white/[0.12] hover:text-light-on-surface dark:hover:text-[#F2F8F5]'
                          }`}
                        >
                          {isCopied ? (
                            <>
                              <Check className="w-3.5 h-3.5 text-accent" aria-hidden="true" />
                              <span>Copied</span>
                            </>
                          ) : (
                            <>
                              <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                              <span>Copy</span>
                            </>
                          )}
                        </button>
                      </article>
                    </li>
                  );
                })}
              </ul>
            </section>
          </main>
        </div>

        {/* Accessible Live Toast Notification */}
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 left-1/2 -translate-x-1/2 z-50 pointer-events-none px-4"
        >
          {toastMessage && (
            <div className="liquid-glass-pill px-4 py-2.5 rounded-full bg-light-on-surface text-light-surface dark:bg-[#172620] dark:text-[#F2F8F5] dark:border dark:border-white/15 text-label-sm shadow-lg whitespace-nowrap">
              {toastMessage}
            </div>
          )}
        </div>

        {/* Mobile-First Bottom Sheet Modals */}
        <QrCodeModal
          open={qrOpen}
          shopName={profile.name}
          shopDomain={profile.domain}
          shopUrl={profile.fullUrl}
          onClose={() => setQrOpen(false)}
          onNotify={showToast}
        />
        <ContactModal
          open={contactOpen}
          shopName={profile.name}
          shopEmail={profile.email}
          onClose={() => setContactOpen(false)}
          onNotify={showToast}
        />
      </div>
    </MotionConfig>
  );
}
