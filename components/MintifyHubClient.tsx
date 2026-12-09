'use client';

import React, { useMemo, useRef, useState, useSyncExternalStore } from 'react';
import Image from 'next/image';
import { MotionConfig, motion } from 'motion/react';
import {
  ExternalLink,
  Copy,
  Check,
  Search,
  ArrowUpRight,
  Mail,
} from 'lucide-react';
import {
  PROFILE,
  SOCIAL_LINKS,
  PRIMARY_LINKS,
  CURATED_RESOURCES,
  PrimaryLinkItem,
  ResourceCategory,
} from '@/lib/mintify-data';
import {
  YouTubeBrandIcon,
  YouTubeCardBrandIcon,
  FacebookBrandIcon,
  TikTokBrandIcon,
  InstagramBrandIcon,
  WebsiteGlobeBrandIcon,
  ContactMailBrandIcon,
} from '@/components/BrandIcons';
import { LiquidGlassHeader } from '@/components/LiquidGlassHeader';
import { QrCodeModal } from '@/components/QrCodeModal';
import { ContactModal } from '@/components/ContactModal';
import { LinkDetailModal } from '@/components/LinkDetailModal';

const CATEGORIES: ResourceCategory[] = ['All', 'Affiliate', 'MMO', 'Dropship'];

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

export function MintifyHubClient() {
  const isDark = useSyncExternalStore(
    subscribeTheme,
    getThemeSnapshot,
    getThemeServerSnapshot
  );
  const [qrOpen, setQrOpen] = useState(false);
  const [contactOpen, setContactOpen] = useState(false);
  const [selectedLink, setSelectedLink] = useState<PrimaryLinkItem | null>(null);
  const [justShared, setJustShared] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [activeCategory, setActiveCategory] = useState<ResourceCategory>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [copiedCodeId, setCopiedCodeId] = useState<string | null>(null);
  const [bgError, setBgError] = useState(false);
  const [avatarError, setAvatarError] = useState(false);

  const resourcesRef = useRef<HTMLElement | null>(null);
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
      // Ignore storage failures in restricted contexts
    }
  };

  const handleShare = async () => {
    const shareUrl =
      typeof window !== 'undefined' && window.location.hostname !== 'localhost'
        ? window.location.href
        : PROFILE.fullUrl;

    if (typeof navigator !== 'undefined' && navigator.share) {
      try {
        await navigator.share({
          title: PROFILE.name,
          text: `${PROFILE.name} — ${PROFILE.tagline}`,
          url: shareUrl,
        });
        setJustShared(true);
        setTimeout(() => setJustShared(false), 1600);
        return;
      } catch {
        // Fall back to clipboard copy if share sheet dismissed or unsupported
      }
    }

    try {
      await navigator.clipboard.writeText(shareUrl);
      setJustShared(true);
      showToast('Profile link copied to clipboard');
      setTimeout(() => setJustShared(false), 1600);
    } catch {
      showToast(`Share URL: ${PROFILE.fullUrl}`);
    }
  };

  const handleCopyDomain = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.fullUrl);
      showToast(`Copied ${PROFILE.fullUrl}`);
    } catch {
      showToast(PROFILE.fullUrl);
    }
  };

  const handlePrimaryCardClick = (link: PrimaryLinkItem) => {
    if (link.actionType === 'contact') {
      setContactOpen(true);
      return;
    }
    setSelectedLink(link);
  };

  const handleCopyPromoCode = async (id: string, code: string) => {
    try {
      await navigator.clipboard.writeText(code);
      setCopiedCodeId(id);
      showToast(`Copied code ${code}`);
      setTimeout(() => setCopiedCodeId(null), 1600);
    } catch {
      showToast(`Promo code: ${code}`);
    }
  };

  const scrollToResources = () => {
    resourcesRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const filteredResources = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return CURATED_RESOURCES.filter((item) => {
      const matchesCategory =
        activeCategory === 'All' || item.category === activeCategory;
      const matchesSearch =
        !q ||
        item.title.toLowerCase().includes(q) ||
        item.summary.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q);
      return matchesCategory && matchesSearch;
    });
  }, [activeCategory, searchQuery]);

  const renderSocialIcon = (id: string) => {
    switch (id) {
      case 'youtube':
        return <YouTubeBrandIcon className="w-5 h-5" />;
      case 'facebook':
        return <FacebookBrandIcon className="w-5 h-5" />;
      case 'tiktok':
        return <TikTokBrandIcon className="w-5 h-5" />;
      case 'instagram':
        return <InstagramBrandIcon className="w-5 h-5" />;
      default:
        return null;
    }
  };

  const renderPrimaryCardIcon = (id: PrimaryLinkItem['id']) => {
    switch (id) {
      case 'website':
        return <WebsiteGlobeBrandIcon className="w-6 h-6" />;
      case 'tiktok':
        return <TikTokBrandIcon className="w-6 h-6" />;
      case 'youtube':
        return <YouTubeCardBrandIcon className="w-6 h-6" />;
      case 'facebook':
        return <FacebookBrandIcon className="w-6 h-6" />;
      case 'contact':
        return <ContactMailBrandIcon className="w-6 h-6" />;
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen w-full flex flex-col items-center px-5 py-4 sm:py-6 overflow-x-hidden">
        {/* Liquid Glass Ambient Wallpaper with CSS Gradient Fallback */}
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 bg-[radial-gradient(ellipse_at_top_left,_#9FFDD3_0%,_#E5F4EC_45%,_#F6FBF5_100%)] dark:bg-[radial-gradient(ellipse_at_top_left,_#063727_0%,_#101412_55%,_#0A0F0D_100%)]"
        />
        {!bgError && (
          <Image
            src={PROFILE.wallpaperUrl}
            alt=""
            fill
            priority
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

        {/* Main Centered Responsive Container */}
        <div className="relative z-10 w-full max-w-[480px] lg:max-w-[960px] flex-1 flex flex-col gap-6">
          <LiquidGlassHeader
            isDark={isDark}
            onToggleTheme={handleToggleTheme}
            onOpenQr={() => setQrOpen(true)}
            onShare={handleShare}
            onCopyDomain={handleCopyDomain}
            justShared={justShared}
          />

          <main className="flex-1 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* Left Column: Profile Identity, Social Row & Store Summary */}
            <section
              className="lg:col-span-5 flex flex-col gap-4 lg:sticky lg:top-6"
              aria-label="Profile header"
            >
              <motion.div
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                className="liquid-glass-card w-full p-4 rounded-lg bg-light-surface-container-lowest/75 dark:bg-dark-surface-container-low/70 border border-light-surface-container-lowest/85 dark:border-dark-outline-variant/60 flex items-center gap-4"
              >
                <div className="liquid-glass-pill shrink-0 w-20 h-20 rounded-full p-1 bg-light-surface-container-lowest/80 dark:bg-dark-surface-container/80 border border-light-surface-container-lowest/90 dark:border-dark-outline-variant/70 flex items-center justify-center overflow-hidden">
                  {!avatarError ? (
                    <Image
                      src={PROFILE.avatarUrl}
                      alt={PROFILE.name}
                      width={80}
                      height={80}
                      priority
                      referrerPolicy="no-referrer"
                      onError={() => setAvatarError(true)}
                      className="w-full h-full rounded-full object-cover"
                    />
                  ) : (
                    <span className="font-headline text-headline-md text-light-primary dark:text-dark-primary">
                      MS
                    </span>
                  )}
                </div>

                <div className="min-w-0 flex-1 flex flex-col items-start gap-1 text-left">
                  <a
                    href={PROFILE.fullUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center hover:opacity-85 transition-opacity duration-150 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary dark:focus-visible:ring-dark-primary rounded-sm"
                  >
                    <h1 className="font-headline text-display-md-mobile sm:text-display-md bg-gradient-to-r from-light-primary via-light-primary-container to-accent dark:from-dark-primary dark:via-accent dark:to-dark-secondary bg-clip-text text-transparent">
                      {PROFILE.name}
                    </h1>
                  </a>
                  <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant text-pretty">
                    {PROFILE.tagline}
                  </p>
                </div>
              </motion.div>

              {/* Colorful Social Icons Row */}
              <nav
                className="flex items-center justify-center gap-3 pt-1"
                aria-label="Social media links"
              >
                {SOCIAL_LINKS.map((social) => (
                  <a
                    key={social.id}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${social.label} (${social.handle})`}
                    title={`${social.label} — ${social.handle}`}
                    className="liquid-glass-pill inline-flex items-center justify-center w-11 h-11 rounded-full bg-light-surface-container-lowest/80 dark:bg-dark-surface-container-low/75 border border-light-surface-container-lowest/90 dark:border-dark-outline-variant/60 hover:scale-105 active:scale-95 transition-transform duration-150 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary dark:focus-visible:ring-dark-primary"
                  >
                    {renderSocialIcon(social.id)}
                  </a>
                ))}
              </nav>

              {/* Friendly Store Overview Card (visible cleanly on desktop & mobile without crowding) */}
              <div className="liquid-glass-card w-full p-4 rounded-lg bg-light-surface-container-lowest/70 dark:bg-dark-surface-container-low/65 border border-light-surface-container-lowest/85 dark:border-dark-outline-variant/60 flex flex-col gap-3">
                <p className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant leading-relaxed">
                  {PROFILE.bio}
                </p>
                <div className="flex items-center justify-between gap-3 pt-2 border-t border-light-outline-variant/40 dark:border-dark-outline-variant/40 text-label-sm">
                  <span className="text-light-on-surface-variant dark:text-dark-on-surface-variant">
                    Direct inquiries
                  </span>
                  <button
                    type="button"
                    onClick={() => setContactOpen(true)}
                    className="inline-flex items-center gap-1.5 font-medium text-light-primary dark:text-dark-primary hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary rounded-sm cursor-pointer"
                  >
                    <Mail className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{PROFILE.email}</span>
                  </button>
                </div>
              </div>
            </section>

            {/* Right Column: Primary Liquid Glass Link Buttons & Curated Picks */}
            <div className="lg:col-span-7 flex flex-col gap-6">
              <section className="flex flex-col gap-3" aria-label="Primary links">
                <h2 className="sr-only">Official Channels &amp; Storefront Links</h2>
                <div className="grid grid-cols-1 gap-3">
                  {PRIMARY_LINKS.map((link) => (
                    <button
                      key={link.id}
                      type="button"
                      onClick={() => handlePrimaryCardClick(link)}
                      className="liquid-glass-card group w-full p-4 rounded-lg bg-light-surface-container-lowest/70 dark:bg-dark-surface-container-low/65 border border-light-surface-container-lowest/85 dark:border-dark-outline-variant/60 hover:bg-light-surface-container-lowest/90 dark:hover:bg-dark-surface-container/85 active:scale-[0.985] transition-transform duration-150 ease-out flex items-center gap-3 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary dark:focus-visible:ring-dark-primary cursor-pointer"
                    >
                      <div className="shrink-0 w-11 h-11 rounded-md bg-light-surface-container-lowest/90 dark:bg-dark-surface-container-high/80 border border-light-outline-variant/40 dark:border-dark-outline-variant/40 flex items-center justify-center">
                        {renderPrimaryCardIcon(link.id)}
                      </div>
                      <div className="min-w-0 flex-1">
                        <h3 className="font-body text-title-md text-light-on-surface dark:text-dark-on-surface truncate">
                          {link.title}
                        </h3>
                        <p className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant truncate">
                          {link.subtitle}
                        </p>
                      </div>
                      <ExternalLink
                        className="w-4 h-4 text-light-on-surface-variant dark:text-dark-on-surface-variant opacity-50 group-hover:opacity-90 transition-opacity shrink-0"
                        aria-hidden="true"
                      />
                    </button>
                  ))}
                </div>
              </section>

              {/* Curated Picks, Deals & Playbooks Explorer */}
              <section
                ref={resourcesRef}
                id="curated-picks"
                aria-label="Curated products, deals and guides"
                className="liquid-glass-card w-full p-4 sm:p-5 rounded-lg bg-light-surface-container-lowest/70 dark:bg-dark-surface-container-low/65 border border-light-surface-container-lowest/85 dark:border-dark-outline-variant/60 flex flex-col gap-4"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div>
                    <h2 className="font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface">
                      Curated Picks &amp; Guides
                    </h2>
                    <p className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                      Filter verified deals, MMO playbooks, and dropship checklists
                    </p>
                  </div>

                  {/* Interactive Category Segmented Filter */}
                  <div
                    role="tablist"
                    aria-label="Filter resources by category"
                    className="inline-flex items-center gap-1 p-1 rounded-lg bg-light-surface-container/80 dark:bg-dark-surface-container-high/80 self-start sm:self-auto"
                  >
                    {CATEGORIES.map((category) => {
                      const active = activeCategory === category;
                      return (
                        <button
                          key={category}
                          role="tab"
                          type="button"
                          aria-selected={active}
                          onClick={() => setActiveCategory(category)}
                          className={`px-3 py-1.5 min-h-[36px] text-label-sm rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                            active
                              ? 'bg-light-surface-container-lowest dark:bg-dark-surface-container-low text-light-primary dark:text-dark-primary shadow-sm'
                              : 'text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-on-surface dark:hover:text-dark-on-surface'
                          }`}
                        >
                          {category}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Search input */}
                <div className="relative">
                  <Search
                    className="w-4 h-4 text-light-on-surface-variant dark:text-dark-on-surface-variant absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                    aria-hidden="true"
                  />
                  <input
                    type="search"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search curated deals, gear, or guides..."
                    aria-label="Search curated deals, gear, or guides"
                    className="w-full pl-10 pr-4 py-2.5 min-h-[44px] rounded-md bg-light-surface-container-lowest/80 dark:bg-dark-surface-container/80 border border-light-outline-variant/60 dark:border-dark-outline-variant/60 text-body-md text-light-on-surface dark:text-dark-on-surface placeholder:text-light-outline dark:placeholder:text-dark-outline focus:outline-none focus:ring-2 focus:ring-light-primary dark:focus:ring-dark-primary"
                  />
                </div>

                {/* Resource Cards */}
                {filteredResources.length > 0 ? (
                  <div className="flex flex-col divide-y divide-light-outline-variant/40 dark:divide-dark-outline-variant/40">
                    {filteredResources.map((resource) => (
                      <article
                        key={resource.id}
                        className="py-3.5 first:pt-1 last:pb-1 flex flex-col gap-2"
                      >
                        <div className="flex items-center gap-2 text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                          <span className="font-medium text-light-primary dark:text-dark-primary">
                            {resource.category}
                          </span>
                          <span aria-hidden="true">·</span>
                          <span>{resource.readOrTypeLabel}</span>
                          <span aria-hidden="true">·</span>
                          <span>{resource.updatedLabel}</span>
                        </div>

                        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                          <div className="min-w-0 flex-1">
                            <h3 className="font-body text-title-md text-light-on-surface dark:text-dark-on-surface">
                              {resource.title}
                            </h3>
                            <p className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant mt-1">
                              {resource.summary}
                            </p>
                          </div>

                          <div className="flex items-center gap-2 shrink-0">
                            {resource.promoCode && (
                              <button
                                type="button"
                                onClick={() =>
                                  handleCopyPromoCode(resource.id, resource.promoCode!)
                                }
                                aria-label={`Copy promo code ${resource.promoCode}`}
                                className="inline-flex items-center gap-1.5 px-3 py-2 min-h-[40px] rounded-full bg-light-surface-container dark:bg-dark-surface-container-high text-light-on-surface dark:text-dark-on-surface hover:bg-light-surface-container-high dark:hover:bg-dark-surface-container-highest transition-colors font-mono text-mono-sm whitespace-nowrap shrink-0 cursor-pointer"
                              >
                                {copiedCodeId === resource.id ? (
                                  <Check className="w-3.5 h-3.5 text-accent" aria-hidden="true" />
                                ) : (
                                  <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                                )}
                                <span>{resource.promoCode}</span>
                              </button>
                            )}

                            <a
                              href={resource.href}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 px-3.5 py-2 min-h-[40px] rounded-full bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary hover:opacity-90 transition-opacity text-label-sm whitespace-nowrap shrink-0"
                            >
                              <span>{resource.actionLabel}</span>
                              <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                            </a>
                          </div>
                        </div>
                      </article>
                    ))}
                  </div>
                ) : (
                  <div className="py-6 text-center flex flex-col items-center gap-2">
                    <p className="text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                      No curated picks matched &ldquo;{searchQuery}&rdquo;.
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setActiveCategory('All');
                        setSearchQuery('');
                      }}
                      className="px-4 py-2 min-h-[40px] rounded-full bg-light-surface-container dark:bg-dark-surface-container-high text-label-sm text-light-primary dark:text-dark-primary cursor-pointer"
                    >
                      Reset Filters
                    </button>
                  </div>
                )}
              </section>
            </div>
          </main>

          {/* Quiet SEO & User-Friendly Footer */}
          <footer className="pt-2 pb-4 flex flex-col sm:flex-row items-center justify-between gap-2 text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
            <p>
              &copy; {new Date().getFullYear()} {PROFILE.name} &middot; {PROFILE.tagline}
            </p>
            <div className="flex items-center gap-4">
              <button
                type="button"
                onClick={() => setQrOpen(true)}
                className="hover:text-light-primary dark:hover:text-dark-primary transition-colors cursor-pointer"
              >
                QR Code
              </button>
              <button
                type="button"
                onClick={() => setContactOpen(true)}
                className="hover:text-light-primary dark:hover:text-dark-primary transition-colors cursor-pointer"
              >
                Contact
              </button>
              <a
                href={PROFILE.fullUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-light-primary dark:hover:text-dark-primary transition-colors"
              >
                {PROFILE.domain}
              </a>
            </div>
          </footer>
        </div>

        {/* Accessible Live Toast Notification */}
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 left-1/2 -translate-x-1/2 z-50 pointer-events-none"
        >
          {toastMessage && (
            <div className="liquid-glass-pill px-4 py-2.5 rounded-full bg-light-on-surface text-light-surface dark:bg-dark-surface-container-highest dark:text-dark-on-surface text-label-sm shadow-lg whitespace-nowrap">
              {toastMessage}
            </div>
          )}
        </div>

        {/* Interactive Modals */}
        <QrCodeModal
          open={qrOpen}
          onClose={() => setQrOpen(false)}
          onNotify={showToast}
        />
        <ContactModal
          open={contactOpen}
          onClose={() => setContactOpen(false)}
          onNotify={showToast}
        />
        <LinkDetailModal
          item={selectedLink}
          onClose={() => setSelectedLink(null)}
          onNotify={showToast}
          onBrowseResources={scrollToResources}
        />
      </div>
    </MotionConfig>
  );
}
