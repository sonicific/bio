'use client';

import React from 'react';
import { QrCode, Moon, Sun, Share2, Check } from 'lucide-react';
import { PROFILE } from '@/lib/mintify-data';

interface LiquidGlassHeaderProps {
  isDark: boolean;
  onToggleTheme: () => void;
  onOpenQr: () => void;
  onShare: () => void;
  onCopyDomain: () => void;
  justShared: boolean;
}

export function LiquidGlassHeader({
  isDark,
  onToggleTheme,
  onOpenQr,
  onShare,
  onCopyDomain,
  justShared,
}: LiquidGlassHeaderProps) {
  return (
    <header className="flex items-center justify-between gap-4">
      <button
        type="button"
        onClick={onCopyDomain}
        aria-label={`Copy ${PROFILE.domain} URL`}
        title="Click to copy store URL"
        className="liquid-glass-pill inline-flex items-center gap-2 px-3.5 py-2 min-h-[44px] rounded-full bg-light-surface-container-lowest/75 dark:bg-dark-surface-container-low/70 border border-light-surface-container-lowest/80 dark:border-dark-outline-variant/60 hover:bg-light-surface-container-lowest/95 dark:hover:bg-dark-surface-container/90 active:scale-95 transition-transform duration-150 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary dark:focus-visible:ring-dark-primary whitespace-nowrap shrink-0 cursor-pointer"
      >
        <span className="w-2 h-2 rounded-full bg-accent shrink-0" aria-hidden="true" />
        <span className="font-mono text-mono-sm text-light-on-surface dark:text-dark-on-surface">
          {PROFILE.domain}
        </span>
      </button>

      <div className="flex items-center gap-2 shrink-0">
        <button
          id="qr-trigger-btn"
          type="button"
          onClick={onOpenQr}
          aria-label="Show profile QR Code"
          className="liquid-glass-pill inline-flex items-center justify-center w-11 h-11 rounded-full bg-light-surface-container-lowest/80 dark:bg-dark-surface-container-low/75 border border-light-surface-container-lowest/90 dark:border-dark-outline-variant/60 text-light-primary dark:text-dark-primary hover:bg-light-surface-container-lowest/95 dark:hover:bg-dark-surface-container/90 active:scale-95 transition-transform duration-150 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary dark:focus-visible:ring-dark-primary cursor-pointer"
        >
          <QrCode className="w-5 h-5" aria-hidden="true" />
        </button>

        <button
          id="theme-toggle-btn"
          type="button"
          onClick={onToggleTheme}
          aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
          aria-pressed={isDark}
          className="liquid-glass-pill inline-flex items-center justify-center w-11 h-11 rounded-full bg-light-surface-container-lowest/80 dark:bg-dark-surface-container-low/75 border border-light-surface-container-lowest/90 dark:border-dark-outline-variant/60 text-light-on-surface dark:text-dark-on-surface hover:bg-light-surface-container-lowest/95 dark:hover:bg-dark-surface-container/90 active:scale-95 transition-transform duration-150 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary dark:focus-visible:ring-dark-primary cursor-pointer"
        >
          {isDark ? (
            <Sun className="w-5 h-5" aria-hidden="true" />
          ) : (
            <Moon className="w-5 h-5" aria-hidden="true" />
          )}
        </button>

        <button
          id="share-btn"
          type="button"
          onClick={onShare}
          aria-label="Share or copy profile link"
          className="liquid-glass-pill inline-flex items-center justify-center w-11 h-11 rounded-full bg-light-surface-container-lowest/80 dark:bg-dark-surface-container-low/75 border border-light-surface-container-lowest/90 dark:border-dark-outline-variant/60 text-light-on-surface dark:text-dark-on-surface hover:bg-light-surface-container-lowest/95 dark:hover:bg-dark-surface-container/90 active:scale-95 transition-transform duration-150 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary dark:focus-visible:ring-dark-primary cursor-pointer"
        >
          {justShared ? (
            <Check className="w-5 h-5 text-accent" aria-hidden="true" />
          ) : (
            <Share2 className="w-5 h-5" aria-hidden="true" />
          )}
        </button>
      </div>
    </header>
  );
}
