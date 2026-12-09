'use client';

import React, { useEffect, useState } from 'react';
import QRCode from 'qrcode';
import { X, Copy, Check, Download } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { PROFILE } from '@/lib/mintify-data';

interface QrCodeModalProps {
  open: boolean;
  onClose: () => void;
  onNotify: (message: string) => void;
}

export function QrCodeModal({ open, onClose, onNotify }: QrCodeModalProps) {
  const [qrDataUrl, setQrDataUrl] = useState<string>('');
  const [copied, setCopied] = useState(false);

  const targetUrl =
    typeof window !== 'undefined' && window.location.hostname !== 'localhost'
      ? window.location.origin
      : PROFILE.fullUrl;

  useEffect(() => {
    if (!open) return;
    let active = true;
    QRCode.toDataURL(targetUrl, {
      width: 320,
      margin: 2,
      color: {
        dark: '#181D1A',
        light: '#FFFFFF',
      },
      errorCorrectionLevel: 'M',
    })
      .then((url) => {
        if (active) setQrDataUrl(url);
      })
      .catch(() => {
        if (active) setQrDataUrl('');
      });

    return () => {
      active = false;
    };
  }, [open, targetUrl]);

  useEffect(() => {
    if (!open) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [open, onClose]);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(targetUrl);
      setCopied(true);
      onNotify('Profile link copied to clipboard');
      setTimeout(() => setCopied(false), 1600);
    } catch {
      onNotify(`Share URL: ${targetUrl}`);
    }
  };

  const handleDownload = () => {
    if (!qrDataUrl) return;
    const link = document.createElement('a');
    link.href = qrDataUrl;
    link.download = 'mintify-store-qr.png';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    onNotify('QR code downloaded as PNG');
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="qr-modal-title"
          aria-describedby="qr-modal-desc"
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
            className="liquid-glass-card w-full max-w-sm rounded-xl bg-light-surface-container-lowest/95 dark:bg-dark-surface-container-low/95 border border-light-surface-container-lowest dark:border-dark-outline-variant p-6 text-light-on-surface dark:text-dark-on-surface"
          >
            <header className="flex items-start justify-between gap-3 mb-4">
              <div>
                <h2
                  id="qr-modal-title"
                  className="font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface"
                >
                  Profile QR Code
                </h2>
                <p
                  id="qr-modal-desc"
                  className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant mt-1"
                >
                  Scan to open {PROFILE.name}
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close dialog"
                className="w-10 h-10 rounded-full bg-light-surface-container dark:bg-dark-surface-container-high flex items-center justify-center text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-on-surface dark:hover:text-dark-on-surface transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary dark:focus-visible:ring-dark-primary cursor-pointer"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </header>

            <div className="flex flex-col items-center gap-3 py-2">
              <div className="p-4 rounded-lg bg-light-surface-container-lowest border border-light-outline-variant">
                {qrDataUrl ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={qrDataUrl}
                    alt={`Scannable QR code for ${PROFILE.name}`}
                    width={176}
                    height={176}
                    className="w-44 h-44 block rounded-sm"
                  />
                ) : (
                  <div className="w-44 h-44 flex items-center justify-center text-body-sm text-light-on-surface-variant">
                    Generating QR…
                  </div>
                )}
              </div>
              <span className="font-mono text-mono-sm text-light-on-surface-variant dark:text-dark-on-surface-variant text-center break-all">
                {PROFILE.domain}
              </span>
            </div>

            <footer className="flex items-center justify-between gap-2 mt-5">
              <button
                type="button"
                onClick={handleDownload}
                disabled={!qrDataUrl}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 min-h-[44px] rounded-full bg-light-surface-container dark:bg-dark-surface-container-high text-light-on-surface dark:text-dark-on-surface hover:bg-light-surface-container-high dark:hover:bg-dark-surface-container-highest transition-colors text-label-lg whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-50"
              >
                <Download className="w-4 h-4" aria-hidden="true" />
                <span>Save PNG</span>
              </button>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={onClose}
                  className="px-4 py-2.5 min-h-[44px] rounded-full bg-light-surface-container dark:bg-dark-surface-container-high text-light-on-surface dark:text-dark-on-surface hover:bg-light-surface-container-high dark:hover:bg-dark-surface-container-highest transition-colors text-label-lg whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Close
                </button>
                <button
                  type="button"
                  onClick={handleCopy}
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 min-h-[44px] rounded-full bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary hover:opacity-90 transition-opacity text-label-lg whitespace-nowrap shrink-0 cursor-pointer"
                >
                  {copied ? (
                    <Check className="w-4 h-4" aria-hidden="true" />
                  ) : (
                    <Copy className="w-4 h-4" aria-hidden="true" />
                  )}
                  <span>{copied ? 'Copied' : 'Copy Link'}</span>
                </button>
              </div>
            </footer>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
