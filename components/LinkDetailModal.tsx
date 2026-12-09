'use client';

import React, { useEffect, useState } from 'react';
import { X, ExternalLink, Copy, Check, CheckCircle2 } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { PrimaryLinkItem } from '@/lib/mintify-data';

interface LinkDetailModalProps {
  item: PrimaryLinkItem | null;
  onClose: () => void;
  onNotify: (message: string) => void;
  onBrowseResources?: () => void;
}

export function LinkDetailModal({
  item,
  onClose,
  onNotify,
  onBrowseResources,
}: LinkDetailModalProps) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!item) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [item, onClose]);

  const handleCopyUrl = async () => {
    if (!item) return;
    try {
      await navigator.clipboard.writeText(item.href);
      setCopied(true);
      onNotify(`Copied ${item.title} link`);
      setTimeout(() => setCopied(false), 1600);
    } catch {
      onNotify(item.href);
    }
  };

  return (
    <AnimatePresence>
      {item && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="link-detail-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.16, ease: 'easeOut' }}
          onClick={(e) => {
            if (e.target === e.currentTarget) onClose();
          }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-light-on-surface/50 dark:bg-black/65 backdrop-blur-sm"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 8 }}
            transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
            className="liquid-glass-card w-full max-w-md rounded-xl bg-light-surface-container-lowest/95 dark:bg-dark-surface-container-low/95 border border-light-surface-container-lowest dark:border-dark-outline-variant p-6 text-light-on-surface dark:text-dark-on-surface"
          >
            <header className="flex items-start justify-between gap-3 mb-4">
              <div>
                <h2
                  id="link-detail-title"
                  className="font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface"
                >
                  {item.title}
                </h2>
                <p className="font-mono text-mono-sm text-light-primary dark:text-dark-primary mt-1">
                  {item.channelHandle || item.href}
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close channel preview"
                className="w-10 h-10 rounded-full bg-light-surface-container dark:bg-dark-surface-container-high flex items-center justify-center text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-on-surface dark:hover:text-dark-on-surface transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary dark:focus-visible:ring-dark-primary cursor-pointer"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </header>

            <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant mb-4">
              {item.subtitle}
            </p>

            {item.highlights && item.highlights.length > 0 && (
              <ul className="flex flex-col gap-2.5 mb-5 p-4 rounded-lg bg-light-surface-container-low dark:bg-dark-surface-container border border-light-outline-variant/40 dark:border-dark-outline-variant/40">
                {item.highlights.map((highlight) => (
                  <li key={highlight} className="flex items-start gap-2.5 text-body-sm text-light-on-surface dark:text-dark-on-surface">
                    <CheckCircle2
                      className="w-4 h-4 text-accent shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <span>{highlight}</span>
                  </li>
                ))}
              </ul>
            )}

            <footer className="flex flex-wrap items-center justify-between gap-2">
              <button
                type="button"
                onClick={handleCopyUrl}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 min-h-[44px] rounded-full bg-light-surface-container dark:bg-dark-surface-container-high text-light-on-surface dark:text-dark-on-surface hover:bg-light-surface-container-high dark:hover:bg-dark-surface-container-highest transition-colors text-label-lg whitespace-nowrap shrink-0 cursor-pointer"
              >
                {copied ? (
                  <Check className="w-4 h-4 text-accent" aria-hidden="true" />
                ) : (
                  <Copy className="w-4 h-4" aria-hidden="true" />
                )}
                <span>{copied ? 'Copied' : 'Copy Link'}</span>
              </button>

              <div className="flex items-center gap-2">
                {item.actionType === 'storefront' && onBrowseResources && (
                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      onBrowseResources();
                    }}
                    className="px-4 py-2.5 min-h-[44px] rounded-full bg-light-secondary-container dark:bg-dark-secondary-container text-light-on-secondary-container dark:text-dark-on-secondary-container hover:opacity-90 transition-opacity text-label-lg whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    Browse Guides
                  </button>
                )}

                <a
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-5 py-2.5 min-h-[44px] rounded-full bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary hover:opacity-90 transition-opacity text-label-lg whitespace-nowrap shrink-0"
                >
                  <span>{item.ctaLabel}</span>
                  <ExternalLink className="w-4 h-4" aria-hidden="true" />
                </a>
              </div>
            </footer>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
