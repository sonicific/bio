'use client';

import React, { useEffect, useState } from 'react';
import { X, Send, Copy, Check, Mail, CheckCircle2 } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ANALYTICS_EVENTS,
  type ShopAnalyticsContext,
  copyTextToClipboard,
  trackShopEvent,
} from '@/lib/analytics';

interface ContactModalProps {
  open: boolean;
  shopName: string;
  shopEmail: string;
  shopContext: ShopAnalyticsContext;
  onClose: () => void;
  onNotify: (message: string) => void;
}

const TOPICS = [
  'Brand Partnership',
  'Affiliate Collaboration',
  'Dropship Supply',
  'General Inquiry',
] as const;

export function ContactModal({
  open,
  shopName,
  shopEmail,
  shopContext,
  onClose,
  onNotify,
}: ContactModalProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState<(typeof TOPICS)[number]>('Brand Partnership');
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [referenceId, setReferenceId] = useState<string | null>(null);
  const [copiedEmail, setCopiedEmail] = useState(false);

  useEffect(() => {
    if (!open) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [open, onClose]);

  const handleResetAndClose = () => {
    setErrorMsg(null);
    onClose();
  };

  const handleCopyEmail = async () => {
    const copyRes = await copyTextToClipboard(shopEmail);
    if (copyRes.ok) {
      trackShopEvent(ANALYTICS_EVENTS.CONTACT_EMAIL_COPIED, shopContext, {
        copy_method: copyRes.method,
      });
      setCopiedEmail(true);
      onNotify(`Copied ${shopEmail}`);
      setTimeout(() => setCopiedEmail(false), 1600);
    } else {
      onNotify(shopEmail);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setSubmitting(true);

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name,
          email,
          topic,
          message,
          shopDomain: shopContext.shop_domain,
          shopTab: shopContext.shop_tab,
        }),
      });
      const data = await res.json();

      if (!res.ok) {
        trackShopEvent(ANALYTICS_EVENTS.CONTACT_FAILED, shopContext, {
          topic,
          reason: 'validation_error',
          status: res.status,
        });
        setErrorMsg(data.error || 'Please check your details and try again.');
        setSubmitting(false);
        return;
      }

      trackShopEvent(ANALYTICS_EVENTS.CONTACT_SUBMITTED, shopContext, {
        topic,
        reference_id: data.referenceId,
        message_length: message.length,
      });
      setReferenceId(data.referenceId || 'MS-INQUIRY');
      onNotify('Inquiry sent — we will reply shortly');
      setName('');
      setEmail('');
      setMessage('');
    } catch {
      trackShopEvent(ANALYTICS_EVENTS.CONTACT_FAILED, shopContext, {
        topic,
        reason: 'network_error',
      });
      setErrorMsg(`Network error. Please email ${shopEmail} directly.`);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="contact-modal-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.16, ease: 'easeOut' }}
          onClick={(e) => {
            if (e.target === e.currentTarget) handleResetAndClose();
          }}
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center sm:p-4 bg-light-on-surface/50 dark:bg-black/65 backdrop-blur-sm"
        >
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 24 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="liquid-glass-card w-full sm:max-w-md max-h-[90dvh] overflow-y-auto rounded-t-3xl sm:rounded-xl bg-light-surface-container-lowest/95 dark:bg-[#0F1916]/94 border-t sm:border border-light-surface-container-lowest dark:border-white/[0.12] px-5 pt-3 pb-[max(1.5rem,env(safe-area-inset-bottom))] sm:p-6 text-light-on-surface dark:text-[#F2F8F5]"
          >
            {/* Mobile Bottom Sheet Grab Handle */}
            <div
              aria-hidden="true"
              className="sm:hidden w-10 h-1 rounded-full bg-light-outline-variant/80 dark:bg-dark-outline-variant mx-auto mb-4"
            />

            <header className="flex items-start justify-between gap-3 mb-4">
              <div>
                <h2
                  id="contact-modal-title"
                  className="font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface"
                >
                  Contact {shopName}
                </h2>
                <p className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant mt-0.5">
                  Partnerships &amp; brand inquiries
                </p>
              </div>
              <button
                type="button"
                onClick={handleResetAndClose}
                aria-label="Close contact dialog"
                className="w-11 h-11 rounded-full bg-light-surface-container dark:bg-dark-surface-container-high flex items-center justify-center text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-on-surface dark:hover:text-dark-on-surface transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary dark:focus-visible:ring-dark-primary touch-manipulation cursor-pointer"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </header>

            {referenceId ? (
              <div className="py-4 flex flex-col items-center text-center gap-3">
                <div className="w-12 h-12 rounded-full bg-light-secondary-container dark:bg-dark-secondary-container flex items-center justify-center text-light-primary dark:text-dark-primary">
                  <CheckCircle2 className="w-6 h-6" aria-hidden="true" />
                </div>
                <h3 className="font-headline text-title-md text-light-on-surface dark:text-dark-on-surface">
                  Inquiry Received
                </h3>
                <p className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant max-w-xs">
                  Thank you for reaching out. Reference{' '}
                  <span className="font-mono text-mono-sm text-light-on-surface dark:text-dark-on-surface">
                    {referenceId}
                  </span>{' '}
                  is logged.
                </p>
                <div className="grid grid-cols-2 gap-2.5 w-full mt-2">
                  <button
                    type="button"
                    onClick={() => setReferenceId(null)}
                    className="px-4 py-3 min-h-[48px] rounded-full bg-light-surface-container dark:bg-dark-surface-container-high text-light-on-surface dark:text-dark-on-surface text-label-lg touch-manipulation cursor-pointer"
                  >
                    Send Another
                  </button>
                  <button
                    type="button"
                    onClick={handleResetAndClose}
                    className="px-5 py-3 min-h-[48px] rounded-full bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary text-label-lg touch-manipulation cursor-pointer"
                  >
                    Done
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-3" noValidate>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant mb-1"
                    >
                      Your Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Alex Rivera"
                      className="w-full px-3.5 py-2.5 min-h-[44px] rounded-md bg-light-surface-container-low dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant text-body-md text-light-on-surface dark:text-dark-on-surface placeholder:text-light-outline dark:placeholder:text-dark-outline focus:outline-none focus:ring-2 focus:ring-light-primary dark:focus:ring-dark-primary"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant mb-1"
                    >
                      Email Address
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@brand.com"
                      className="w-full px-3.5 py-2.5 min-h-[44px] rounded-md bg-light-surface-container-low dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant text-body-md text-light-on-surface dark:text-dark-on-surface placeholder:text-light-outline dark:placeholder:text-dark-outline focus:outline-none focus:ring-2 focus:ring-light-primary dark:focus:ring-dark-primary"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-topic"
                    className="block text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant mb-1"
                  >
                    Inquiry Topic
                  </label>
                  <select
                    id="contact-topic"
                    value={topic}
                    onChange={(e) => setTopic(e.target.value as (typeof TOPICS)[number])}
                    className="w-full px-3.5 py-2.5 min-h-[44px] rounded-md bg-light-surface-container-low dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant text-body-md text-light-on-surface dark:text-dark-on-surface focus:outline-none focus:ring-2 focus:ring-light-primary dark:focus:ring-dark-primary"
                  >
                    {TOPICS.map((t) => (
                      <option key={t} value={t}>
                        {t}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant mb-1"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    rows={3}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Share your product link or collaboration details..."
                    className="w-full px-3.5 py-2.5 rounded-md bg-light-surface-container-low dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant text-body-md text-light-on-surface dark:text-dark-on-surface placeholder:text-light-outline dark:placeholder:text-dark-outline focus:outline-none focus:ring-2 focus:ring-light-primary dark:focus:ring-dark-primary resize-none"
                  />
                </div>

                {errorMsg && (
                  <p
                    role="alert"
                    className="text-body-sm text-light-error dark:text-dark-error bg-light-error/10 dark:bg-dark-error/10 px-3 py-2 rounded-sm"
                  >
                    {errorMsg}
                  </p>
                )}

                <div className="flex flex-col gap-2.5 pt-2">
                  <button
                    type="submit"
                    disabled={submitting}
                    className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 min-h-[48px] rounded-full bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary hover:opacity-90 active:scale-[0.985] transition-transform text-label-lg whitespace-nowrap touch-manipulation cursor-pointer disabled:opacity-60"
                  >
                    <Send className="w-4 h-4" aria-hidden="true" />
                    <span>{submitting ? 'Sending…' : 'Send Inquiry'}</span>
                  </button>

                  <div className="flex items-center justify-between gap-2">
                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2.5 min-h-[44px] rounded-full bg-light-surface-container dark:bg-dark-surface-container-high text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-on-surface dark:hover:text-dark-on-surface text-label-sm truncate touch-manipulation cursor-pointer"
                    >
                      {copiedEmail ? (
                        <Check className="w-4 h-4 text-accent shrink-0" aria-hidden="true" />
                      ) : (
                        <Copy className="w-4 h-4 shrink-0" aria-hidden="true" />
                      )}
                      <span className="truncate">
                        {copiedEmail ? 'Email Copied' : shopEmail}
                      </span>
                    </button>
                    <a
                      href={`mailto:${shopEmail}`}
                      aria-label="Open default email app"
                      className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-light-surface-container dark:bg-dark-surface-container-high text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-on-surface dark:hover:text-dark-on-surface shrink-0 touch-manipulation"
                    >
                      <Mail className="w-4 h-4" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </form>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
