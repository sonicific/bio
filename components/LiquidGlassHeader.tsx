'use client';

import React from 'react';
import { QrCode, Moon, Sun, Share2, Check } from 'lucide-react';
import {
  THEME_TEMPLATES,
  type ThemeTemplateConfig,
} from '@/lib/theme-templates';

interface LiquidGlassHeaderProps {
  domain: string;
  isDark: boolean;
  showThemeToggle?: boolean;
  onToggleTheme: () => void;
  onOpenQr: () => void;
  onShare: () => void;
  onCopyDomain: () => void;
  justShared: boolean;
  themeConfig?: ThemeTemplateConfig;
}

export function LiquidGlassHeader({
  domain,
  isDark,
  showThemeToggle = true,
  onToggleTheme,
  onOpenQr,
  onShare,
  onCopyDomain,
  justShared,
  themeConfig = THEME_TEMPLATES.default,
}: LiquidGlassHeaderProps) {
  const subtleActionBtnClass = `liquid-glass-pill inline-flex items-center justify-center w-9 h-9 rounded-full border active:scale-95 transition-all duration-150 ease-out focus-visible:outline-none focus-visible:ring-2 touch-manipulation cursor-pointer ${themeConfig.header.actionBtn}`;

  return (
    <header className="flex items-center justify-between gap-2.5">
      <button
        type="button"
        onClick={onCopyDomain}
        aria-label={`Copy ${domain} URL`}
        title="Tap to copy store URL"
        className={`liquid-glass-pill inline-flex items-center px-3 py-1.5 min-h-[36px] max-w-[62%] rounded-full border active:scale-95 transition-all duration-150 ease-out focus-visible:outline-none focus-visible:ring-2 touch-manipulation cursor-pointer ${themeConfig.header.domainPill}`}
      >
        <span
          className={`font-mono text-[11px] leading-4 truncate ${themeConfig.header.domainText}`}
        >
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

        {showThemeToggle && (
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
        )}

        <button
          id="share-btn"
          type="button"
          onClick={onShare}
          aria-label="Share or copy profile link"
          className={subtleActionBtnClass}
        >
          {justShared ? (
            <Check
              className={`w-4 h-4 ${themeConfig.header.sharedCheckIcon}`}
              aria-hidden="true"
            />
          ) : (
            <Share2 className="w-4 h-4" aria-hidden="true" />
          )}
        </button>
      </div>
    </header>
  );
}
