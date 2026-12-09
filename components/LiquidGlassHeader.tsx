'use client';

import React from 'react';
import { QrCode, Moon, Sun, Share2, Check } from 'lucide-react';

interface LiquidGlassHeaderProps {
  domain: string;
  isDark: boolean;
  onToggleTheme: () => void;
  onOpenQr: () => void;
  onShare: () => void;
  onCopyDomain: () => void;
  justShared: boolean;
}

export function LiquidGlassHeader({
  domain,
  isDark,
  onToggleTheme,
  onOpenQr,
  onShare,
  onCopyDomain,
  justShared,
}: LiquidGlassHeaderProps) {
  const subtleActionBtnClass =
    'liquid-glass-pill inline-flex items-center justify-center w-9 h-9 rounded-full bg-light-surface-container-lowest/60 dark:bg-[#111B17]/65 border border-light-surface-container-lowest/75 dark:border-white/[0.11] text-light-on-surface-variant/70 dark:text-[#A4B9AE] hover:text-light-on-surface dark:hover:text-[#F2F8F5] hover:bg-light-surface-container-lowest/85 dark:hover:bg-[#182621]/85 active:scale-95 transition-all duration-150 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary dark:focus-visible:ring-dark-primary touch-manipulation cursor-pointer';

  return (
    <header className="flex items-center justify-between gap-2.5">
      <button
        type="button"
        onClick={onCopyDomain}
        aria-label={`Copy ${domain} URL`}
        title="Tap to copy store URL"
        className="liquid-glass-pill inline-flex items-center px-3 py-1.5 min-h-[36px] max-w-[62%] rounded-full bg-light-surface-container-lowest/60 dark:bg-[#111B17]/65 border border-light-surface-container-lowest/75 dark:border-white/[0.11] hover:bg-light-surface-container-lowest/85 dark:hover:bg-[#182621]/85 active:scale-95 transition-all duration-150 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary dark:focus-visible:ring-dark-primary touch-manipulation cursor-pointer"
      >
        <span className="font-mono text-[11px] leading-4 text-light-on-surface-variant/85 dark:text-[#B4C7BE] truncate">
          {domain}
        </span>
      </button>

      <div className="flex items-center gap-1.5 shrink-0">
        <button
          id="qr-trigger-btn"
          type="button"
          onClick={onOpenQr}
          aria-label="Show profile QR Code"
          className={subtleActionBtnClass}
        >
          <QrCode className="w-4 h-4" aria-hidden="true" />
        </button>

        <button
          id="theme-toggle-btn"
          type="button"
          onClick={onToggleTheme}
          aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
          aria-pressed={isDark}
          className={subtleActionBtnClass}
        >
          {isDark ? (
            <Sun className="w-4 h-4" aria-hidden="true" />
          ) : (
            <Moon className="w-4 h-4" aria-hidden="true" />
          )}
        </button>

        <button
          id="share-btn"
          type="button"
          onClick={onShare}
          aria-label="Share or copy profile link"
          className={subtleActionBtnClass}
        >
          {justShared ? (
            <Check className="w-4 h-4 text-accent" aria-hidden="true" />
          ) : (
            <Share2 className="w-4 h-4" aria-hidden="true" />
          )}
        </button>
      </div>
    </header>
  );
}
