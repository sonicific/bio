'use client';

import React, { useRef, useState, useSyncExternalStore } from 'react';
import Image from 'next/image';
import { MotionConfig, motion } from 'motion/react';
import { ExternalLink } from 'lucide-react';
import { ChannelLinkItem, ShopData } from '@/lib/mintify-data';
import {
  ChannelBrandIcon,
  getChannelIconBoxClasses,
  getSocialPillBorderClasses,
} from '@/components/BrandIcons';
import { LiquidGlassHeader } from '@/components/LiquidGlassHeader';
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
  const { profile, socials, channels } = shopData;

  const isDark = useSyncExternalStore(
    subscribeTheme,
    getThemeSnapshot,
    getThemeServerSnapshot
  );
  const [qrOpen, setQrOpen] = useState(false);
  const [contactOpen, setContactOpen] = useState(false);
  const [justShared, setJustShared] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [bgError, setBgError] = useState(false);
  const [avatarError, setAvatarError] = useState(false);

  const toastTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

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

  const renderChannelCardContent = (channel: ChannelLinkItem) => (
    <>
      <div
        className={`shrink-0 w-12 h-12 rounded-md border flex items-center justify-center transition-colors duration-150 ${getChannelIconBoxClasses(
          channel.icon
        )}`}
      >
        <ChannelBrandIcon icon={channel.icon} variant="card" />
      </div>
      <div className="min-w-0 flex-1 text-left">
        <h2 className="font-body text-title-md text-light-on-surface dark:text-dark-on-surface truncate">
          {channel.title}
        </h2>
        <p className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant truncate">
          {channel.subtitle}
        </p>
      </div>
      <ExternalLink
        className="w-4 h-4 text-light-on-surface-variant dark:text-dark-on-surface-variant opacity-45 group-hover:opacity-85 transition-opacity shrink-0"
        aria-hidden="true"
      />
    </>
  );

  const initials = profile.name
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() || '')
    .join('');

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-[100dvh] w-full flex flex-col items-center px-4 sm:px-5 pt-4 pb-[max(1.5rem,env(safe-area-inset-bottom))] overflow-x-hidden">
        {/* Liquid Glass Ambient Wallpaper with CSS Gradient Fallback */}
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 bg-[radial-gradient(ellipse_at_top_left,_#9FFDD3_0%,_#E5F4EC_45%,_#F6FBF5_100%)] dark:bg-[radial-gradient(ellipse_at_top_left,_#063727_0%,_#101412_55%,_#0A0F0D_100%)]"
        />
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
            className="pointer-events-none select-none fixed inset-0 w-full h-full object-cover opacity-85 dark:opacity-25"
          />
        )}
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 bg-light-surface/30 dark:bg-dark-surface/75"
        />

        {/* Mobile-First Centered Liquid Glass Shell */}
        <div className="relative z-10 w-full max-w-[460px] flex-1 flex flex-col gap-5 sm:gap-6">
          <LiquidGlassHeader
            domain={profile.domain}
            isDark={isDark}
            onToggleTheme={handleToggleTheme}
            onOpenQr={() => setQrOpen(true)}
            onShare={handleShare}
            onCopyDomain={handleCopyDomain}
            justShared={justShared}
          />

          <main className="flex-1 flex flex-col gap-5">
            {/* Profile Identity & Colorful Social Row */}
            <section className="flex flex-col gap-4" aria-label="Profile header">
              <motion.div
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
                className="liquid-glass-card w-full p-4 rounded-lg bg-light-surface-container-lowest/75 dark:bg-dark-surface-container-low/70 border border-light-surface-container-lowest/85 dark:border-dark-outline-variant/60 flex items-center gap-4"
              >
                <div className="shrink-0 w-[76px] h-[76px] sm:w-20 sm:h-20 rounded-full p-[2px] bg-gradient-to-tr from-white/95 via-[#9FFDD3]/80 to-white/90 dark:from-[#7BD8B1]/55 dark:via-white/35 dark:to-[#10B981]/45 shadow-[0_4px_14px_-2px_rgba(0,93,66,0.14)] dark:shadow-[0_6px_18px_-4px_rgba(0,0,0,0.5)]">
                  <div className="w-full h-full rounded-full overflow-hidden bg-light-surface-container-lowest dark:bg-dark-surface-container flex items-center justify-center ring-1 ring-white/80 dark:ring-white/15">
                    {!avatarError ? (
                      <Image
                        src={profile.avatarUrl}
                        alt={profile.name}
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
                </div>

                <div className="min-w-0 flex-1 flex flex-col items-start gap-1 text-left">
                  <a
                    href={profile.fullUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center max-w-full hover:opacity-85 transition-opacity duration-150 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary dark:focus-visible:ring-dark-primary rounded-sm"
                  >
                    <h1 className="font-headline text-display-md-mobile sm:text-display-md bg-gradient-to-r from-light-primary via-light-primary-container to-accent dark:from-dark-primary dark:via-accent dark:to-dark-secondary bg-clip-text text-transparent truncate">
                      {profile.name}
                    </h1>
                  </a>
                  <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant text-pretty">
                    {profile.tagline}
                  </p>
                </div>
              </motion.div>

              {socials.length > 0 && (
                <nav
                  className="flex items-center justify-center flex-wrap gap-3 pt-0.5"
                  aria-label="Social media links"
                >
                  {socials.map((social) => (
                    <a
                      key={social.id}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${social.label} (${social.handle})`}
                      title={social.label}
                      className={`liquid-glass-pill inline-flex items-center justify-center w-12 h-12 sm:w-11 sm:h-11 rounded-full bg-light-surface-container-lowest/80 dark:bg-dark-surface-container-low/75 border hover:scale-105 active:scale-95 transition-transform duration-150 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary dark:focus-visible:ring-dark-primary touch-manipulation ${getSocialPillBorderClasses(
                        social.icon
                      )}`}
                    >
                      <ChannelBrandIcon icon={social.icon} variant="social" />
                    </a>
                  ))}
                </nav>
              )}
            </section>

            {/* Primary Channel Link Stack */}
            <section className="flex flex-col gap-3" aria-label="Channel links">
              {channels.map((channel) => {
                const cardClassName =
                  'liquid-glass-card group w-full px-4 py-3.5 min-h-[72px] rounded-lg bg-light-surface-container-lowest/75 dark:bg-dark-surface-container-low/65 border border-light-surface-container-lowest/85 dark:border-dark-outline-variant/60 hover:bg-light-surface-container-lowest/92 dark:hover:bg-dark-surface-container/85 active:scale-[0.985] transition-transform duration-150 ease-out flex items-center gap-3.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary dark:focus-visible:ring-dark-primary touch-manipulation';

                if (channel.actionType === 'contact') {
                  return (
                    <button
                      key={channel.id}
                      type="button"
                      onClick={() => setContactOpen(true)}
                      className={`${cardClassName} cursor-pointer`}
                    >
                      {renderChannelCardContent(channel)}
                    </button>
                  );
                }

                return (
                  <a
                    key={channel.id}
                    href={channel.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={cardClassName}
                  >
                    {renderChannelCardContent(channel)}
                  </a>
                );
              })}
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
            <div className="liquid-glass-pill px-4 py-2.5 rounded-full bg-light-on-surface text-light-surface dark:bg-dark-surface-container-highest dark:text-dark-on-surface text-label-sm shadow-lg whitespace-nowrap">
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
